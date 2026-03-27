const ruleEngine = require('./ruleEngine');
const stateService = require('./stateService');
const auditService = require('./auditService');
const idempotencyService = require('./idempotencyService');
const externalService = require('../external/mockService');
const config = require('../config/workflowConfig.json');

const MAX_RETRIES = 3;

exports.process = async (data) => {

  const existing = idempotencyService.check(data.idempotencyKey);
  if (existing) return existing;

  let state = stateService.createState(data);

  try {
    stateService.updateState(state, "VALIDATION");

    stateService.updateState(state, "RULE_CHECK");

    const ruleResult = ruleEngine.evaluate(data, config.rules);

    auditService.log(state.id, ruleResult);

    if (!ruleResult.passed) {
      stateService.updateState(state, "REJECTED");

      const response = buildResponse(state);
      idempotencyService.save(data.idempotencyKey, response);
      return response;
    }

    stateService.updateState(state, "EXTERNAL_CALL");

    let success = false;
    let attempts = 0;

    while (!success && attempts < MAX_RETRIES) {
      try {
        await externalService.callExternalAPI();
        success = true;
      } catch (err) {
        attempts++;
        auditService.log(state.id, {
          error: err.message,
          attempt: attempts
        });
      }
    }

    if (!success) {
      stateService.updateState(state, "MANUAL_REVIEW");
    } else {
      stateService.updateState(state, "APPROVED");
    }

    const response = buildResponse(state);
    idempotencyService.save(data.idempotencyKey, response);

    return response;

  } catch (err) {
    stateService.updateState(state, "FAILED");
    throw err;
  }
};

function buildResponse(state) {
  return {
    requestId: state.id,
    status: state.status,
    history: state.history
  };
}
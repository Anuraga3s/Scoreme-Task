const workflowEngine = require('../services/workflowEngine');

exports.processRequest = async (req, res) => {
  try {
    const result = await workflowEngine.process(req.body);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
const Joi = require('joi');

const schema = Joi.object({
  idempotencyKey: Joi.string().required(),
  creditScore: Joi.number().required(),
  income: Joi.number().required()
});

exports.validate = (data) => {
  return schema.validate(data);
};
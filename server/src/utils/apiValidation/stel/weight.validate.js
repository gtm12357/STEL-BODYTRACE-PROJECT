const Joi = require('joi');

/*
JOI Validation script is for JSON Weight Object Below
** NOTE ** Optional keys are marked. Ranges are broad plausibility limits, not clinical thresholds

  "data": {
    "weight": {
      "value": 161.2,
      "unit": "lbs"
    }
  }
*/

function validateWeight(measurementData) {
    const weightSchema = Joi.object({
        "weight": Joi.object({
            "value": Joi.number()
            .strict()
            .min(0)
            .max(1000)
            .required(),

            "unit": Joi.valid("lbs")
            .required(),
        }).required()
    });
    const { error, value } = weightSchema.validate(measurementData)

    if (error != undefined) {
        return error.details[0].message
    };
};


module.exports = validateWeight;
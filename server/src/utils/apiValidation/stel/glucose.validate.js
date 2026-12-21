const Joi = require('joi');

/*
JOI Validation script is for JSON Glucose Object Below
** NOTE ** Optional keys are marked. Ranges are broad plausibility limits, not clinical thresholds

  "data": {
    "glucose": {
        "value": 111,
        "unit": "mg/dL"
    }
  }
}
*/

function validateGlucose(measurementData) {
    const glucoseSchema = Joi.object({
        "glucose": Joi.object({
            "value": Joi.number()
            .strict()
            .min(0)
            .max(1000)
            .required(),

            "unit": Joi.valid("mg/dL")
            .required(),
        }).required()
    });
    const { error, value } = glucoseSchema.validate(measurementData)

    if (error != undefined) {
        return error.details[0].message
    };
};

module.exports = validateGlucose;
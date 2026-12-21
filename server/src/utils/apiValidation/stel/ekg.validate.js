const Joi = require('joi');

/*
JOI Validation script is for JSON EKG Object Below
** NOTE ** Optional keys are marked. Ranges are broad plausibility limits, not clinical thresholds

"data": {
    "irregularPulse": {
      "value": true|false,
      "unit": null
    }
  }
*/

function validateEKG(measurementData) {
    const EKGSchema = Joi.object({
        "irregularPulse": Joi.object({
            "value": Joi.boolean()
            .strict()
            .required(),
            "unit": Joi.valid(null)
            .required(),
        }).required()

    })
    const { error, value } = EKGSchema.validate(measurementData)

    if (error != undefined) {
        return error.details[0].message
    }
}

module.exports = validateEKG;
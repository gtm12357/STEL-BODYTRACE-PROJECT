const Joi = require('joi');

/*
JOI Validation script is for JSON Pulse Oximetry Object Below
** NOTE ** Optional keys are marked. Ranges are broad plausibility limits, not clinical thresholds

 "data": {
    "spo2": {
      "value": 96,
      "unit": "%"
    },
    "heartRate": {
        "value": 87,
        "unit": "bpm"
    }
  }
*/

function validateSpO2(measurementData) {
    const SpO2Schema = Joi.object({
        "spo2": Joi.object({
            "value": Joi.number()
                .strict()
                .min(0)
                .max(100)
                .required(),

            "unit": Joi.string()
                .valid("%")
                .required()
        }).required(),

        "heartRate": Joi.object({
            "value": Joi.number()
                .strict()
                .min(0)
                .max(300)
                .required(),

            "unit": Joi.string()
                .strict()
                .valid("bpm")
                .required()
        }).required(),
    })
    const { error, value } = SpO2Schema.validate(measurementData)

    if (error != undefined) {
        return error.details[0].message
    }
}

module.exports = validateSpO2;
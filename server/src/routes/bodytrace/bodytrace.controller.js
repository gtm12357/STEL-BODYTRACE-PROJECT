const {
    receiveBodytraceMeasurements,
    getAllBodytraceMeasurements,
} = require('../../models/bodytrace.model');

const generalBodytraceSchemaValidation = require('../../utils/apiValidation/bodytrace/bodytracePostValidation');
const { getAllBodytraceBloodPressures } = require('../../models/bodytrace/bodytrace.model.bp');
const { getAllBodytraceWeights } = require('../../models/bodytrace/bodytrace.model.weight');

function httpReceiveBodytraceMeasurements(req, res) {
    const measurement = req.body;

    // Validation is not implemented yet, so every payload is currently rejected with 501
    const validationResult = generalBodytraceSchemaValidation(measurement);

    if (validationResult != undefined) {
        return res.status(501).json({
            "result": validationResult,
        });
    } else {
        receiveBodytraceMeasurements(measurement);
        return res.status(201).json(measurement);
    };
}

function httpGetAllBodytraceMeasurements(req, res) {
    return res.status(200).json(getAllBodytraceMeasurements());
};

function httpGetAllBodytraceBloodPressures(req, res) {
    return res.status(200).json(getAllBodytraceBloodPressures());
};

function httpGetAllBodytraceWeights(req, res) {
    return res.status(200).json(getAllBodytraceWeights());
};


module.exports = {
    httpReceiveBodytraceMeasurements,
    httpGetAllBodytraceMeasurements,
    httpGetAllBodytraceBloodPressures,
    httpGetAllBodytraceWeights,
};
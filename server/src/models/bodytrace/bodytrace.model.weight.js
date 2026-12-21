const { flattenJSON } = require('../../utils/utils');

let latestMeasurement = 0;

const bodytraceWeights = new Map();

function addBodytraceWeights(data) {
    latestMeasurement += 1;

    bodytraceWeights.set(latestMeasurement,
        Object.assign(flattenJSON(data),
            {
                measurementNumber: latestMeasurement,
            }
        ));
}

function getAllBodytraceWeights() {
    return Array.from(bodytraceWeights.values());
}

module.exports = {
    getAllBodytraceWeights,
    addBodytraceWeights,
};

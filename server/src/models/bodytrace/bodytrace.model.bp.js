const { flattenJSON } = require('../../utils/utils');

let latestMeasurement = 0;

const bodytraceBloodPressures = new Map();

function addBodytraceBloodPressures(data) {
    latestMeasurement += 1;

    bodytraceBloodPressures.set(latestMeasurement,
        Object.assign(flattenJSON(data),
            {
                measurementNumber: latestMeasurement,
            }
        ));
}

function getAllBodytraceBloodPressures() {
    return Array.from(bodytraceBloodPressures.values());
}

module.exports = {
    getAllBodytraceBloodPressures,
    addBodytraceBloodPressures,
};

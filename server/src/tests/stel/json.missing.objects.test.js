const generalStelSchemaValidation = require('../../utils/apiValidation/stel/stelPostValidation');

const buildPayload = (type, data) => ({
    "id": "35263822-7b2e-4683-8720-d31ffb12149b",
    "meta": {
        "schemaVersion": "stel-v2.0"
    },
    "hubId": "ABCDE12345",
    "transmissionTime": "2021-11-29T16:18:10+00:00",
    "device": {
        "mac": "AB:CD:EF:12:34:5E",
        "make": null,
        "model": null
    },
    "measure": {
        "type": type,
        "time": "2021-11-29T16:18:10+00:00",
        "data": data
    }
});

describe('Test Validation Script -- missing objects', () => {
    test.each(['meta', 'device', 'measure'])('General Data %s object missing', (key) => {
        const payload = buildPayload("pillcap", {});
        delete payload[key];
        expect(generalStelSchemaValidation(payload)).toStrictEqual(`"${key}" is required`);
    });

    test.each([
        ["bloodpressure", "heartRate"],
        ["ekg", "irregularPulse"],
        ["glucose", "glucose"],
        ["inr", "pt"],
        ["pulseox", "spo2"],
        ["spirometry", "fev1"],
        ["temperature", "temperature"],
        ["weight", "weight"],
    ])('%s with empty data -- It should respond with %s is required', (type, key) => {
        expect(generalStelSchemaValidation(buildPayload(type, {}))).toStrictEqual(`"${key}" is required`);
    });

    test('wearable with empty data -- It should respond with undefined, all keys are optional', () => {
        expect(generalStelSchemaValidation(buildPayload("wearable", {}))).toStrictEqual(undefined);
    });
});

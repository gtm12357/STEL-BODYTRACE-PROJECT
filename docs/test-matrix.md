# Validation test matrix

Each fixture is a synthetic payload defined in the named test file. "Valid" means the validator returns `undefined`; otherwise the exact Joi message is asserted.

## General payload

`server/src/tests/stel/json.general.test.js` (21 tests)

| Fixture | Expected result |
| --- | --- |
| `generalDataCorrect` | Valid |
| `generalDataIdIncorrectLength` | `"id" length must be 36 characters long` |
| `generalDataIdNotString` | `"id" must be a string` |
| `generalDataIdMissing` | `"id" is required` |
| `generalDataSchemaMissing` | `"meta.schemaVersion" is required` |
| `generalDataSchemaNotString` | `"meta.schemaVersion" must be a string` |
| `generalDataHubIdMissing` | `"hubId" is required` |
| `generalDataHubIdNotString` | `"hubId" must be a string` |
| `generalDataHubIdNotAlphaNumeric` | `"hubId" must only contain alpha-numeric characters` |
| `generalDataTransmissionTimeMissing` | `"transmissionTime" is required` |
| `generalDataTransmissionTimeNotDate` | `"transmissionTime" must be a valid date` |
| `generalDataDeviceMacMissing` | `"device.mac" is required` |
| `generalDataMacNotValid` | `"device.mac" with value "AB:CD:EF:12:34:E" fails to match the required pattern: /^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/` |
| `generalDataMakeMissing` | `"device.make" is required` |
| `generalDataMakeNotValid` | `"device.make" must be one of [string, number, null]` |
| `generalDataModelMissing` | `"device.model" is required` |
| `generalDataModelNotValid` | `"device.model" must be one of [string, number, null]` |
| `generalDataMeasureTypeMissing` | `"measure.type" is required` |
| `generalDataMeasureTypeNotValid` | `"measure.type" must be one of [bloodpressure, ekg, glucose, inr, pillcap, pulseox, spirometry, temperature, wearable, weight]` |
| `generalDataMeasureTimeMissing` | `"measure.time" is required` |
| `generalDataMeasureTimeNotValid` | `"measure.time" must be a valid date` |

## Blood pressure

`server/src/tests/stel/json.bp.validation.test.js` (16 tests)

| Fixture | Expected result |
| --- | --- |
| `measurementDataBP` | Valid |
| `measurementDataBPHeartRateNoValue` | `"heartRate.value" is required` |
| `measurementDataBPHeartRateHigh` | `"heartRate.value" must be less than or equal to 300` |
| `measurementDataBPHeartRateLow` | `"heartRate.value" must be greater than or equal to 0` |
| `measurementDataBPHeartRateUnitsMissing` | `"heartRate.unit" is required` |
| `measurementDataBPHeartRateUnitsIncorrect` | `"heartRate.unit" must be [bpm]` |
| `measurementDataSystolicMissing` | `"systolic.value" is required` |
| `measurementDataBPSystolicLow` | `"systolic.value" must be greater than or equal to 40` |
| `measurementDataBPSystolicHigh` | `"systolic.value" must be less than or equal to 300` |
| `measurementDataDiastolicMissing` | `"diastolic.value" is required` |
| `measurementDataBPDiastolicLow` | `"diastolic.value" must be greater than or equal to 0` |
| `measurementDataBPDiastolicHigh` | `"diastolic.value" must be less than or equal to 200` |
| `measurementDataBPIrregularPulseOptional` | Valid |
| `measurementDataBPIrregularPulseValueInvalid` | `"irregularPulse.value" must be a boolean` |
| `measurementDataBPIrregularPulseUnitInvalid` | `"irregularPulse.unit" must be [null]` |
| `measurementDataBPIrregularPulseUnitMissing` | Valid |

## EKG

`server/src/tests/stel/json.ekg.validation.test.js` (5 tests)

| Fixture | Expected result |
| --- | --- |
| `measurementDataEKGCorrect` | Valid |
| `measurementDataEKGIrregularPulseValueMissing` | `"irregularPulse.value" is required` |
| `measurementDataEKGIrregularPulseValueBoolean` | `"irregularPulse.value" must be a boolean` |
| `measurementDataEKGIrregularPulseUnitMissing` | `"irregularPulse.unit" is required` |
| `measurementDataEKGIrregularPulseUnitIncorrect` | `"irregularPulse.unit" must be [null]` |

## Glucose

`server/src/tests/stel/json.glucose.validation.test.js` (7 tests)

| Fixture | Expected result |
| --- | --- |
| `measurementDataGlucoseCorrect` | Valid |
| `measurementDataGlucoseValueMissing` | `"glucose.value" is required` |
| `measurementDataGlucoseValueInvalid` | `"glucose.value" must be a number` |
| `measurementDataGlucoseValueLow` | `"glucose.value" must be greater than or equal to 0` |
| `measurementDataGlucoseValueHigh` | `"glucose.value" must be less than or equal to 1000` |
| `measurementDataGlucoseUnitMissing` | `"glucose.unit" is required` |
| `measurementDataGlucoseUnitInvalid` | `"glucose.unit" must be [mg/dL]` |

## INR

`server/src/tests/stel/json.inr.validation.test.js` (21 tests)

| Fixture | Expected result |
| --- | --- |
| `measurementDataINR` | Valid |
| `measurementDataINRMissing` | `"unit" missing required peer "value"` |
| `measurementDataINRHigh` | `"inr.value" must be less than or equal to 100` |
| `measurementDataINRLow` | `"inr.value" must be greater than or equal to 0` |
| `measurementDataINRInvalid` | `"inr.value" must be a number` |
| `measurementDataINRUnitsMissing` | `"value" missing required peer "unit"` |
| `measurementDataINRUnitsIncorrect` | `"inr.unit" must be [null]` |
| `measurementDataPtValueMissing` | `"pt.value" is required` |
| `measurementDataPtValueLow` | `"pt.value" must be greater than or equal to 0` |
| `measurementDataPtValueHigh` | `"pt.value" must be less than or equal to 100` |
| `measurementDataPtValueInvalid` | `"pt.value" must be a number` |
| `measurementDataPtUnitMissing` | `"pt.unit" is required` |
| `measurementDataPtUnitInvalid` | `"pt.unit" must be [secs]` |
| `measurementDataControlValueMissing` | `"unit" missing required peer "value"` |
| `measurementDataControlValueInvalid` | `"control.value" must be one of [high, low]` |
| `measurementDataControlUnitMissing` | `"value" missing required peer "unit"` |
| `measurementDataControlUnitInvalid` | `"control.unit" must be [null]` |
| `measurementDataStatusValueMissing` | `"unit" missing required peer "value"` |
| `measurementDataStatusValueInvalid` | `"status.value" must be one of [pass, fail]` |
| `measurementDataStatusUnitMissing` | `"value" missing required peer "unit"` |
| `measurementDataStatusUnitInvalid` | `"status.unit" must be [null]` |

## Pill cap

`server/src/tests/stel/json.pillcap.validation.test.js` (4 tests)

| Fixture | Expected result |
| --- | --- |
| `measurementDataPillCapCorrect` | Valid |
| `measurementDataPillCapDataMissing` | `"measure.data" is required` |
| `measurementDataPillCapDataInvalid` | `"measure.data" must be of type object` |
| `measurementDataPillCapDataObjectMissing` | `"measure.data" is required` |

## Pulse oximetry

`server/src/tests/stel/json.pulseox.validation.test.js` (12 tests)

| Fixture | Expected result |
| --- | --- |
| `measurementDataSpO2Correct` | Valid |
| `measurementDataSpO2HeartRateMissing` | `"heartRate.value" is required` |
| `measurementDataSpO2HeartRateHigh` | `"heartRate.value" must be less than or equal to 300` |
| `measurementDataSpO2HeartRateLow` | `"heartRate.value" must be greater than or equal to 0` |
| `measurementDataSpO2HeartRateUnitsMissing` | `"heartRate.unit" is required` |
| `measurementDataSpO2HeartRateUnitsIncorrect` | `"heartRate.unit" must be [bpm]` |
| `measurementDataSpO2High` | `"spo2.value" must be less than or equal to 100` |
| `measurementDataSpO2Low` | `"spo2.value" must be greater than or equal to 0` |
| `measurementDataSpO2ValueMissing` | `"spo2.value" is required` |
| `measurementDataSpO2ValueIncorrect` | `"spo2.value" must be a number` |
| `measurementDataSpO2UnitsMissing` | `"spo2.unit" is required` |
| `measurementDataSpO2UnitsIncorrect` | `"spo2.unit" must be [%]` |

## Spirometry

`server/src/tests/stel/json.spirometry.validation.test.js` (31 tests)

| Fixture | Expected result |
| --- | --- |
| `measurementDataFvcCorrect` | Valid |
| `measurementDataFvcMissing` | `"unit" missing required peer "value"` |
| `measurementDataFvcHigh` | `"fvc.value" must be less than or equal to 10` |
| `measurementDataFvcLow` | `"fvc.value" must be greater than or equal to 0` |
| `measurementDataFvcInvalid` | `"fvc.value" must be a number` |
| `measurementDataFvcUnitsMissing` | `"value" missing required peer "unit"` |
| `measurementDataFvcUnitsIncorrect` | `"fvc.unit" must be [liters]` |
| `measurementDataFev1ValueMissing` | `"fev1.value" is required` |
| `measurementDataFev1ValueLow` | `"fev1.value" must be greater than or equal to 0` |
| `measurementDataFev1ValueHigh` | `"fev1.value" must be less than or equal to 10` |
| `measurementDataFev1ValueInvalid` | `"fev1.value" must be a number` |
| `measurementDataFev1UnitMissing` | `"fev1.unit" is required` |
| `measurementDataFev1UnitInvalid` | `"fev1.unit" must be [liters]` |
| `measurementDataPefValueMissing` | `"pef.value" is required` |
| `measurementDataPefHigh` | `"pef.value" must be less than or equal to 2000` |
| `measurementDataPefLow` | `"pef.value" must be greater than or equal to 0` |
| `measurementDataPefValueInvalid` | `"pef.value" must be a number` |
| `measurementDataPefUnitMissing` | `"pef.unit" is required` |
| `measurementDataPefUnitInvalid` | `"pef.unit" must be [L/min]` |
| `measurementDataFev6ValueMissing` | `"fev6.value" is required` |
| `measurementDataFev6High` | `"fev6.value" must be less than or equal to 200` |
| `measurementDataFev6Low` | `"fev6.value" must be greater than or equal to 0` |
| `measurementDataFev6ValueInvalid` | `"fev6.value" must be a number` |
| `measurementDataFev6UnitMissing` | `"fev6.unit" is required` |
| `measurementDataFev6UnitInvalid` | `"fev6.unit" must be [liters]` |
| `measurementDataFev1fev6Missing` | `"unit" missing required peer "value"` |
| `measurementDataFev1fev6High` | `"fev1fev6.value" must be less than or equal to 10` |
| `measurementDataFev1fev6Low` | `"fev1fev6.value" must be greater than or equal to 0` |
| `measurementDataFev1fev6Invalid` | `"fev1fev6.value" must be a number` |
| `measurementDataFev1fev6UnitsMissing` | `"value" missing required peer "unit"` |
| `measurementDataFev1fev6UnitsIncorrect` | `"fev1fev6.unit" must be [null]` |

## Temperature

`server/src/tests/stel/json.temperature.validation.test.js` (7 tests)

| Fixture | Expected result |
| --- | --- |
| `measurementDataTemperatureCorrect` | Valid |
| `measurementDataTemperatureValueMissing` | `"temperature.value" is required` |
| `measurementDataTemperatureValueInvalid` | `"temperature.value" must be a number` |
| `measurementDataTemperatureValueLow` | `"temperature.value" must be greater than or equal to 20` |
| `measurementDataTemperatureValueHigh` | `"temperature.value" must be less than or equal to 50` |
| `measurementDataTemperatureUnitMissing` | `"temperature.unit" is required` |
| `measurementDataTemperatureUnitInvalid` | `"temperature.unit" must be [celsius]` |

## Wearable

`server/src/tests/stel/json.wearable.validation.test.js` (12 tests)

| Fixture | Expected result |
| --- | --- |
| `measurementDataWearableCorrect` | Valid |
| `measurementDataWearableHeartRateValueMissing` | `"unit" missing required peer "value"` |
| `measurementDataWearableHeartRateValueInvalid` | `"heartRate.value" must be a number` |
| `measurementDataWearableHeartRateValueLow` | `"heartRate.value" must be greater than or equal to 0` |
| `measurementDataWearableHeartRateValueHigh` | `"heartRate.value" must be less than or equal to 300` |
| `measurementDataWearableHeartRateUnitMissing` | `"value" missing required peer "unit"` |
| `measurementDataWearableHeartRateUnitInvalid` | `"heartRate.unit" must be [bpm]` |
| `measurementDataWearableStepsValueMissing` | `"unit" missing required peer "value"` |
| `measurementDataWearableStepsValueInvalid` | `"steps.value" must be a number` |
| `measurementDataWearableStepsValueLow` | `"steps.value" must be greater than or equal to 0` |
| `measurementDataWearableStepsUnitMissing` | `"value" missing required peer "unit"` |
| `measurementDataWearableStepsUnitInvalid` | `"steps.unit" must be [null]` |

## Weight

`server/src/tests/stel/json.weight.validation.test.js` (7 tests)

| Fixture | Expected result |
| --- | --- |
| `measurementDataWeightCorrect` | Valid |
| `measurementDataWeightValueMissing` | `"weight.value" is required` |
| `measurementDataWeightValueInvalid` | `"weight.value" must be a number` |
| `measurementDataWeightValueLow` | `"weight.value" must be greater than or equal to 0` |
| `measurementDataWeightValueHigh` | `"weight.value" must be less than or equal to 1000` |
| `measurementDataWeightUnitMissing` | `"weight.unit" is required` |
| `measurementDataWeightUnitInvalid` | `"weight.unit" must be [lbs]` |

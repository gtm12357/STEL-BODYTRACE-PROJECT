/*
The BodyTrace integration is scaffolded only. This has the same contract as the Stel
validator (returns undefined when valid, otherwise a message), but until a schema is
implemented it rejects every payload.
*/
function generalBodytraceSchemaValidation(data) {
    return "BodyTrace payload validation is not yet implemented";
}

module.exports = generalBodytraceSchemaValidation;

const crypto = require('crypto');

/*
Checks an Authorization header against STEL_WEBHOOK_TOKEN.
Fails closed: if the variable is unset, no request is authorized.
*/
function isAuthorizedStelRequest(header) {
    const token = process.env.STEL_WEBHOOK_TOKEN;

    if (!token || !header) {
        return false;
    }

    const expected = Buffer.from(`Bearer ${token}`);
    const received = Buffer.from(header);

    // timingSafeEqual throws when the lengths differ
    return received.length === expected.length && crypto.timingSafeEqual(received, expected);
}

module.exports = { isAuthorizedStelRequest };

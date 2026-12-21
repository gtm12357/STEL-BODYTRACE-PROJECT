const request = require('supertest');
const app = require('../../app');

const pillCapPayload = {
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
        "type": "pillcap",
        "time": "2021-11-29T16:18:10+00:00",
        "data": {}
    }
};

const postWithAuthorization = (header) => {
    const post = request(app).post('/stel');
    return (header ? post.set('Authorization', header) : post).send(pillCapPayload);
};

describe('Test POST /stel authorization', () => {
    const token = process.env.STEL_WEBHOOK_TOKEN;

    afterEach(() => {
        process.env.STEL_WEBHOOK_TOKEN = token;
    });

    test('Correct token -- It should respond with 201', async () => {
        await postWithAuthorization(`Bearer ${token}`).expect(201);
    });

    test.each([
        ['Missing header', undefined],
        ['Wrong token', 'Bearer wrong'],
        ['Wrong token of the same length', `Bearer ${'x'.repeat(token.length)}`],
        ['Token without the Bearer scheme', token],
    ])('%s -- It should respond with 401', async (name, header) => {
        const response = await postWithAuthorization(header).expect(401);
        expect(response.body).toStrictEqual({ "result": "Unauthorized" });
    });

    test.each([
        ['the previous token', `Bearer ${token}`],
        ['an empty token', 'Bearer '],
        ['the string "undefined"', 'Bearer undefined'],
    ])('STEL_WEBHOOK_TOKEN unset, request sends %s -- It should respond with 401', async (name, header) => {
        delete process.env.STEL_WEBHOOK_TOKEN;
        const response = await postWithAuthorization(header).expect(401);
        expect(response.body).toStrictEqual({ "result": "Unauthorized" });
    });
});

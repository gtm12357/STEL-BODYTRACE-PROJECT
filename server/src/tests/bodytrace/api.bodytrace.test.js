const request = require('supertest');
const app = require('../../app');

describe('Test /bodytrace scaffold', () => {
    test('POST /bodytrace -- It should respond with 501 and store nothing', async () => {
        const response = await request(app)
            .post('/bodytrace')
            .send({ "measure": { "type": "weight" } })
            .expect('Content-Type', /json/)
            .expect(501);

        expect(response.body).toStrictEqual({
            "result": "BodyTrace payload validation is not yet implemented"
        });

        const stored = await request(app).get('/bodytrace');
        expect(stored.body).toStrictEqual([]);
    });

    test.each(['/bodytrace', '/bodytrace/bp', '/bodytrace/weight'])('GET %s -- It should respond with 200 and an array', async (path) => {
        const response = await request(app)
            .get(path)
            .expect('Content-Type', /json/)
            .expect(200);

        expect(response.body).toStrictEqual([]);
    });
});

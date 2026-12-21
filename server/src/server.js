const path = require('path');
// Must run before app.js is required, because app.js reads the environment on load
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const http = require('http');

const app = require('./app');

const PORT = process.env.PORT || 8000;

const server = http.createServer(app);

function startServer() {
    if (!process.env.STEL_WEBHOOK_TOKEN) {
        console.warn('WARNING: STEL_WEBHOOK_TOKEN is not set; every POST /stel request will be rejected with 401');
    }

    server.listen(PORT, () => {
        console.log("listening on port", PORT, '...')
    });
}

startServer();
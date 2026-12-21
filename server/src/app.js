const path = require('path');
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const stelRouter = require('./routes/stel/stel.router');
const bodytraceRouter = require('./routes/bodytrace/bodytrace.router');

const app = express();

app.use(cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
}));
app.use(morgan('combined'));

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')))

app.use('/stel', stelRouter);
app.use('/bodytrace', bodytraceRouter);

// Serves the built React client, or the placeholder status page before a client build
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
})

module.exports = app;
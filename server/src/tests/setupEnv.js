// Runs before each test file so that no test depends on a local .env file
process.env.STEL_WEBHOOK_TOKEN = process.env.STEL_WEBHOOK_TOKEN || 'test-only-token';

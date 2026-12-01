process.env.NODE_ENV = 'test';
process.env.DB_HOST = 'localhost';
process.env.DB_USER = 'root';
process.env.DB_PASSWORD = 'qwerty123';
process.env.DB_NAME = 'bullying_detection_test_db';
process.env.JWT_SECRET = 'test_jwt_secret_123';
process.env.GOWA_API_URL = 'http://localhost:9999/api';
process.env.GOWA_API_KEY = 'test_key';
process.env.WEBHOOK_SECRET = 'test_webhook_secret';
process.env.RETRY_ATTEMPTS = '3';
process.env.WHATSAPP_CENTRAL_NUMBER = '6280000000000';

const db = require('../config/db');
global.testDb = db;

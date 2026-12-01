const axios = require('axios');

const API_URL = process.env.GOWA_API_URL || 'http://localhost:8080';
const API_KEY = process.env.GOWA_API_KEY;
const DEVICE_ID = process.env.GOWA_DEVICE_ID || 'admin';

async function sendMessage(phoneNumber, message) {
  const response = await axios.post(
    `${API_URL}/send/message`,
    { phone: phoneNumber, message },
    {
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        'X-Device-Id': DEVICE_ID,
        'Content-Type': 'application/json'
      },
      timeout: 10000
    }
  );
  return response.data;
}

async function getStatus() {
  const response = await axios.get(`${API_URL}/devices/${DEVICE_ID}/status`, {
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      'X-Device-Id': DEVICE_ID
    },
    timeout: 10000
  });
  return response.data;
}

module.exports = { sendMessage, getStatus };


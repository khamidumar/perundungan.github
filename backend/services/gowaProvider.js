const axios = require('axios');

const API_URL = process.env.GOWA_API_URL;
const API_KEY = process.env.GOWA_API_KEY;

async function sendMessage(phoneNumber, message) {
  const response = await axios.post(
    `${API_URL}/send-message`,
    { phone: phoneNumber, message },
    {
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        'Content-Type': 'application/json'
      },
      timeout: 10000
    }
  );
  return response.data;
}

async function getStatus() {
  const response = await axios.get(`${API_URL}/status`, {
    headers: { Authorization: `Bearer ${API_KEY}` },
    timeout: 10000
  });
  return response.data;
}

module.exports = { sendMessage, getStatus };

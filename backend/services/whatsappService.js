const provider = require('./gowaProvider');

async function sendMessage(phoneNumber, message) {
  return provider.sendMessage(phoneNumber, message);
}

async function getStatus() {
  return provider.getStatus();
}

module.exports = {
  sendMessage,
  getStatus
};

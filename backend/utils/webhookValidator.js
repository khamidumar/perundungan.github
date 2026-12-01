const crypto = require('crypto');

const REPLAY_WINDOW_MS = 5 * 60 * 1000;
const seenEvents = new Map();

function verifySignature(rawBody, signature, secret) {
  if (!signature || !secret) return false;
  const expected = 'sha256=' + crypto
    .createHmac('sha256', secret)
    .update(rawBody)
    .digest('hex');

  try {
    return crypto.timingSafeEqual(
      Buffer.from(signature),
      Buffer.from(expected)
    );
  } catch (error) {
    return false;
  }
}

function isReplay(eventId, timestamp) {
  if (!eventId) return false;
  const now = Date.now();
  if (seenEvents.has(eventId)) return true;

  if (timestamp) {
    const eventTime = new Date(timestamp).getTime();
    if (Number.isFinite(eventTime) && Math.abs(now - eventTime) > REPLAY_WINDOW_MS) {
      return true;
    }
  }

  seenEvents.set(eventId, now);
  // cleanup old
  for (const [key, value] of seenEvents.entries()) {
    if (now - value > REPLAY_WINDOW_MS) seenEvents.delete(key);
  }
  return false;
}

function validatePayload(payload) {
  if (!payload || typeof payload !== 'object') return false;
  if (!payload.event && !payload.type) return false;
  return true;
}

module.exports = {
  verifySignature,
  isReplay,
  validatePayload
};

const { expect } = require('chai');
const request = require('supertest');
const crypto = require('crypto');
const app = require('../server');

describe('Webhook GOWA', () => {
  const secret = process.env.WEBHOOK_SECRET;

  function sign(body) {
    return 'sha256=' + crypto.createHmac('sha256', secret).update(JSON.stringify(body)).digest('hex');
  }

  it('menolak signature tidak valid', async () => {
    const payload = { event: 'message_status', event_id: 'evt1', status: 'delivered' };
    const res = await request(app)
      .post('/api/webhooks/whatsapp')
      .set('X-Hub-Signature-256', 'sha256=invalid')
      .send(payload);
    expect(res.status).to.equal(401);
  });

  it('menolak payload rusak', async () => {
    const payload = { foo: 'bar' };
    const res = await request(app)
      .post('/api/webhooks/whatsapp')
      .set('X-Hub-Signature-256', sign(payload))
      .send(payload);
    expect(res.status).to.equal(400);
  });

  it('menerima event valid', async () => {
    const payload = { event: 'message_status', event_id: 'evt2', message_id: 'msg1', status: 'delivered' };
    const res = await request(app)
      .post('/api/webhooks/whatsapp')
      .set('X-Hub-Signature-256', sign(payload))
      .send(payload);
    expect(res.status).to.equal(200);
  });

  it('idempoten untuk event duplikat', async () => {
    const payload = { event: 'message_status', event_id: 'evt3', message_id: 'msg2', status: 'read' };
    await request(app)
      .post('/api/webhooks/whatsapp')
      .set('X-Hub-Signature-256', sign(payload))
      .send(payload);
    const res2 = await request(app)
      .post('/api/webhooks/whatsapp')
      .set('X-Hub-Signature-256', sign(payload))
      .send(payload);
    expect(res2.status).to.equal(200);
  });
});

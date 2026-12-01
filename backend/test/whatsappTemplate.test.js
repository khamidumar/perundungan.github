const { expect } = require('chai');
const template = require('../services/whatsappTemplate');

describe('Template WhatsApp', () => {
  it('tidak memuat data siswa atau token', () => {
    const msg = template.build(123);
    expect(msg).to.include('NTF-123');
    expect(msg).to.not.include('skor');
    expect(msg).to.not.include('token');
    expect(msg).to.not.match(/siswa/i);
  });
});

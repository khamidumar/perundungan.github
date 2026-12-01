function build(notificationId) {
  const code = `NTF-${notificationId}`;
  return [
    'Notifikasi Sistem Deteksi Dini Perundungan',
    'Terdapat notifikasi baru yang memerlukan perhatian Anda.',
    `Kode referensi: ${code}`,
    'Silakan buka dashboard untuk melihat informasi lebih lanjut.',
    'Untuk mengonfirmasi penerimaan notifikasi, balas dengan format:',
    `KONFIRMASI ${code}`
  ].join('\n');
}

module.exports = { build };

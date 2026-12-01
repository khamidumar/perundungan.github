# Panduan Operasional

## Admin Sistem
- Login dengan peran `system_admin`.
- Akses `/admin/whatsapp` untuk memantau status koneksi (Connected/Disconnected/Requires Re-login).
- Lakukan QR/pairing ulang melalui panel GOWA (hanya Admin Sistem).
- Pantau antrean di `/admin/whatsapp/antrean`.
- Setujui/tolak/tunda pengiriman ulang di `/admin/whatsapp/persetujuan/:id`.
- Semua keputusan tercatat di `audit_logs`.

## Guru BK / Wali Kelas
- Login dengan peran `teacher_bk` atau `teacher_wali`.
- Akses `/guru/dashboard` untuk pemantauan notifikasi.
- Konfirmasi penerimaan notifikasi via dashboard atau balasan WhatsApp: `KONFIRMASI [KODE_REFERENSI]`.
- Tindak lanjut kasus melalui dashboard (Sedang Ditangani / Selesai).

## Pemulihan Sesi WhatsApp
- Jika status `Requires Re-login`, Admin Sistem melakukan pairing ulang.
- Setelah koneksi pulih, worker memeriksa antrean dan melanjutkan pengiriman.
- Guru tetap dapat mengonfirmasi via dashboard saat WhatsApp terganggu.

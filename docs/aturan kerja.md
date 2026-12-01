# Aturan Kerja Repo Ini

Dua aturan di bawah berlaku untuk **semua** pekerjaan di repo ini, tanpa kecuali.

---

## 1. Semua laporan dalam Bahasa Indonesia

Setiap keluaran yang dibaca manusia ditulis dalam Bahasa Indonesia:

- Jawaban dan penjelasan di chat.
- Ringkasan progres saat sedang mengerjakan sesuatu.
- Laporan hasil, temuan review, dan analisis error.
- Pesan commit, deskripsi PR, dan isi dokumentasi.
- Komentar kode baru (kecuali file yang komentar lamanya sudah Bahasa Inggris —
  ikuti gaya file tersebut supaya konsisten).

Istilah teknis yang sudah lazim (`commit`, `migration`, `endpoint`, `state`,
nama fungsi, nama tabel) **tidak** diterjemahkan paksa. Tulis kalimatnya dalam
Bahasa Indonesia, biarkan istilahnya apa adanya.

Yang tetap Bahasa Inggris: perintah shell, nama file, potongan kode, dan
keluaran mentah dari tool.

---

## 2. Catat setiap perubahan di riwayat pengerjaan

File riwayat: [`riwayat-pengerjaan.md`](riwayat-pengerjaan.md)

**Kapan mencatat:** setiap kali selesai satu unit pekerjaan yang mengubah isi
repo — menambah/mengubah/menghapus file, migration, dependency, atau konfigurasi.
Catat setelah pekerjaan selesai dan terverifikasi, bukan saat masih setengah jalan.

**Tidak perlu dicatat:** sesi yang isinya hanya membaca kode, menjawab
pertanyaan, atau menjalankan perintah read-only tanpa mengubah apa pun.

**Cara mencatat:** tambahkan entri baru **di bagian paling atas** daftar entri
(yang terbaru di atas), memakai format yang sudah dicontohkan di file tersebut.
Jangan menulis ulang atau merapikan entri lama — riwayat bersifat append-only.

Tujuannya: di akhir pekerjaan, dokumentasi rilis dan changelog bisa disusun
langsung dari file ini tanpa harus menelusuri ulang git log.

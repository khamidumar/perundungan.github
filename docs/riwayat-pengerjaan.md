# Riwayat Pengerjaan

Catatan kronologis setiap perubahan pada repo ini. Entri terbaru selalu di atas.
Sumber utama untuk menyusun dokumentasi rilis dan changelog di akhir pekerjaan.

Aturan pengisian ada di [`aturan kerja.md`](aturan kerja.md).

## Format entri

```markdown
## YYYY-MM-DD — Judul singkat perubahan

**Ruang lingkup:** server | client | docs | infra (boleh lebih dari satu)

**Alasan:** kenapa perubahan ini dikerjakan — masalah atau permintaan yang mendasarinya.
```

## 2026-12-01 — Penambahan Halaman Pengerjaan Asesmen di Frontend Siswa

**Ruang lingkup:** client

**Alasan:** Menambahkan view `AssessmentWorking.vue` dan route `/siswa/asesmen/pengerjaan` agar siswa dapat mengerjakan soal dan mengirim jawaban melalui antarmuka web, serta menghubungkan Login dengan backend API.

## 2026-12-01 — Pembaruan Dokumentasi project.md (Penegasan Strategi Antarmuka Mobile-First Siswa vs Responsive Admin/Guru)

**Ruang lingkup:** docs

**Alasan:** Menyesuaikan dan memperjelas spesifikasi antarmuka di `project.md` agar membedakan secara tegas antara fokus *mobile-first* untuk siswa dan *responsive/desktop* untuk guru/admin.

**Ruang lingkup:** server | client | docs

**Alasan:** Menambahkan mock server GOWA untuk uji integrasi E2E, endpoint analitik tren dan ekspor CSV, penyempurnaan UI dashboard siswa ramah anak, serta panduan operasional pengguna.

## 2026-12-01 — Implementasi Rate Limiting & Pengujian Otomatis

**Ruang lingkup:** server | docs

**Alasan:** Menambahkan rate limiting pada endpoint login dan webhook sesuai hasil audit keamanan, serta menjalankan test suite otomatis (17 tes lulus).

**Ruang lingkup:** server | client | docs

**Alasan:** Mengimplementasikan integrasi WhatsApp GOWA v1.3.0: environment, migrasi database, service backend (recipient resolver, queue, worker, provider), webhook, konfirmasi dua jalur, persetujuan admin, health monitor, tampilan dashboard Admin Sistem dan notifikasi guru, audit keamanan (hapus secret fallback), serta verifikasi syntax dan build frontend.

## 2026-12-01 — Instalasi dan Konfigurasi Agent Skills & Web Dev Tools

**Ruang lingkup:** infra | client | docs

**Alasan:** Memasang tools dan agent skills (design-taste-frontend, web-design-guidelines, image-to-code, antislop, playwright-cli, dan referensi DESIGN.md) untuk mendukung pengembangan frontend berkualitas tinggi dan verifikasi browser secara otomatis oleh OpenCode.

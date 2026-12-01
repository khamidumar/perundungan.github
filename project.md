PROJECT DEVELOPMENT WORKFLOW FRAMEWORK
Dokumentasi proyek versi terbaru --- alur dari perencanaan hingga
penyelesaian.

Nama Proyek       Sistem Informasi Deteksi Dini,   Versi         1.3.0
                  Pencegahan, dan Penanganan
                  Perundungan Berbasis Web
                  Psikometri Lintas Jenjang
Disusun Oleh      Tim Pengembang Umar              Tanggal       1 Desember 2026
Status            [x] Perencanaan                  Platform      Vue.js,
                  [ ] Pengembangan                                 Express.js, MySQL,
                  [ ] Selesai                                      GOWA (WhatsApp)

================================================================================
A. Gambaran Umum Proyek (Project Overview)
================================================================================

Nama proyek
  Sistem Informasi Deteksi Dini, Pencegahan, dan Penanganan Perundungan
  (Bullying) Berbasis Web Psikometri Lintas Jenjang.

Deskripsi singkat
  Aplikasi web responsif (Vue.js, Express.js, MySQL) untuk asesmen rutin
  mingguan berbasis kuesioner psikometri guna memetakan kecenderungan
  siswa (Netral, Korban, atau Pelaku), mengukur tingkat keparahan, dan
  memberikan eskalasi bantuan secara terarah. Aplikasi menyediakan
  dashboard siswa yang ramah anak sebagai pusat asesmen, dukungan, dan
  edukasi, serta dashboard pemantauan untuk Guru BK dan Wali Kelas.

Latar belakang
  Sebagian siswa mungkin tidak menyadari bahwa dirinya mengalami atau
  melakukan perundungan karena perilaku tersebut dianggap candaan atau
  bagian dari pergaulan. Sistem asesmen berkala diperlukan untuk membantu
  sekolah mengenali indikasi sejak dini dengan tetap menjaga kerahasiaan
  data siswa.

Permasalahan utama
  Rendahnya kesadaran siswa, kesulitan Guru BK dan Wali Kelas mendeteksi
  indikasi sejak dini, belum tersedianya instrumen lintas jenjang, serta
  risiko kerahasiaan data jika pencatatan dilakukan secara manual.

Tujuan proyek
  - Menyediakan skrining rutin yang nyaman dan sesuai kelompok usia.
  - Memetakan hasil asesmen ke kategori Netral, Korban, atau Pelaku
    beserta tingkat keparahan.
  - Menyediakan eskalasi berjenjang dari saran mandiri hingga tindak
    lanjut sekolah.
  - Mengirim notifikasi WhatsApp secara tepat sasaran kepada Guru BK dan
    Wali Kelas yang bertanggung jawab atas kelas siswa.
  - Menjaga notifikasi tetap andal melalui satu nomor WhatsApp pusat, antrean
    persisten, retry bertahap, persetujuan Admin Sistem untuk pengiriman
    ulang, dan pemantauan koneksi WhatsApp.
  - Menjaga kerahasiaan data melalui pembatasan hak akses, perlindungan
    data, dan pemisahan ketat antara tampilan siswa dan tampilan guru.
  - Menyediakan ruang dukungan dua arah antara siswa dan Guru BK/Wali
    Kelas tanpa membocorkan hasil asesmen mentah kepada siswa.

Target pengguna
  - Siswa jenjang SD, SMP, dan SMA/SMK sebagai responden (memiliki
    dashboard siswa sendiri).
  - Guru BK dan Wali Kelas sebagai penerima peringatan serta petugas
    tindak lanjut sesuai sekolah, kelas, dan penugasan masing-masing
    (memiliki dashboard pemantauan).
  - Administrator sekolah sebagai pengelola data master.
  - Admin Sistem (pengelola aplikasi) dengan hak akses khusus sebagai
    satu-satunya pengelola akun WhatsApp pusat (GOWA), antrean notifikasi, dan
    persetujuan pengiriman ulang.
  - Orang Tua/Wali dapat dilibatkan sesuai prosedur sekolah, tetapi
    bukan penerima WhatsApp pada rancangan ini.

Hasil akhir yang diharapkan
  Aplikasi web yang menjalankan asesmen, menyimpan hasil secara aman,
  menyediakan dashboard siswa sebagai pusat asesmen, dukungan, dan
  edukasi, menyediakan dashboard pemantauan untuk Guru BK dan Wali
  Kelas, serta mengirim notifikasi WhatsApp kepada Guru BK dan Wali
  Kelas yang bersangkutan.

================================================================================
B. Analisis Kebutuhan (Requirement Analysis)
================================================================================

Kebutuhan utama
  Sistem skrining psikometri berbasis web yang mudah diakses, menghitung
  hasil di sisi server, menjaga kerahasiaan data, dan mengirim peringatan
  kepada petugas sekolah yang tepat.

Fitur

  1. Autentikasi dan Hak Akses (JWT & RBAC)
     - Pendaftaran awal siswa menggunakan data identitas, sekolah,
       kelas, dan NIS.
     - Login berikutnya menggunakan NIS dan tanggal lahir sesuai
       rancangan autentikasi.
     - Guru BK, Wali Kelas, dan Administrator memiliki hak akses sesuai
       peran dan cakupan tugas.
     - Admin Sistem memiliki hak khusus untuk mengelola akun WhatsApp
       pusat (GOWA). Admin Sekolah, Guru BK, Wali Kelas, dan Siswa
       tidak memiliki akses pengelolaan tersebut.
     - Siswa hanya memiliki akses ke dashboard siswa dan tidak dapat
       mengakses fitur guru/admin.

  2. Bank Soal Psikometri 3 Arah
     - Pemetaan kategori Netral, Korban, dan Pelaku.
     - Format soal dapat berupa pilihan tunggal, pilihan jamak,
       skala 1--6, dan skenario/frekuensi.
     - Soal disesuaikan dengan kelompok jenjang SD, SMP, dan SMA/SMK.

  3. Mesin Hitung Skor dan Eskalasi 3 Tingkat
     - Ringan: menampilkan saran mandiri dan penguatan positif (hanya
       terlihat oleh guru di dashboard, tidak ditampilkan langsung ke
       siswa).
     - Tinggi: membuat peringatan dini untuk Guru BK dan Wali Kelas
       yang bertanggung jawab atas kelas siswa.
     - Sangat Parah: membuat peringatan prioritas segera kepada kedua
       petugas tersebut dan mengaktifkan prosedur penanganan segera
       sesuai kebijakan sekolah.
     - Hasil asesmen merupakan sinyal skrining, bukan diagnosis atau
       keputusan otomatis tentang siswa.

  4. Dashboard Pemantauan Guru BK dan Wali Kelas
     - Dashboard digunakan Guru BK dan Wali Kelas untuk melihat
       pemberitahuan sesuai kewenangan, memeriksa informasi melalui
       akses terautentikasi, dan memperbarui status tindak lanjut.
     - Guru dapat mengirim pesan dukungan ke siswa melalui Pojok
       Dukungan.

  5. Notifikasi WhatsApp dan Konfirmasi Dua Arah
     - WhatsApp dikirim melalui GOWA (Go WhatsApp Web Multi-Device),
       layanan Go yang terpisah dari backend utama, menggunakan satu
       nomor WhatsApp pusat milik pengelola aplikasi.
     - Notifikasi disimpan ke antrean persisten MySQL dan diproses oleh
       Notification Worker dengan prioritas (Sangat Parah lebih dahulu),
       retry bertahap, dan rekonsiliasi status.
     - Setelah batas retry otomatis tercapai, pengiriman ulang
       memerlukan persetujuan Admin Sistem.
     - Guru dapat mengonfirmasi penerimaan melalui dashboard atau
       membalas pesan WhatsApp dengan format KONFIRMASI [KODE_REFERENSI].
     - Status dan balasan diterima melalui webhook GOWA (diverifikasi
       HMAC-SHA256) dan disinkronkan ke database serta dashboard.
     - Konfirmasi penerimaan tidak otomatis berarti kasus telah
       ditangani atau selesai.
     - Gangguan WhatsApp tidak menghentikan asesmen, perhitungan skor,
       eskalasi, maupun dashboard.

  6. Dashboard Siswa (Pusat Asesmen, Dukungan, dan Edukasi)
     - Halaman utama setelah siswa login.
     - Terdiri dari 4 menu utama:
       a) Beranda & Status Asesmen
       b) Pojok Dukungan (komunikasi dua arah dengan Guru BK/Wali Kelas)
       c) Riwayat Pengerjaan (hanya tanggal dan status, tanpa nilai)
       d) Edukasi & Bantuan (artikel dan materi anti-perundungan)
     - Siswa TIDAK dapat melihat skor, kategori, label, atau tingkat
       keparahan hasil asesmen mereka.

  7. Halaman Selesai Universal & Netral
     - Setelah siswa menyelesaikan asesmen, semua siswa (terlepas dari
       hasil Ringan/Tinggi/Sangat Parah) melihat halaman yang sama.
     - Halaman berisi pesan penguatan positif yang netral dan tidak
       membocorkan hasil asesmen.
     - Contoh: "Terima kasih sudah berbagi hari ini, [Nama]! Jawabanmu
       sudah kami terima dengan aman. Kamu hebat sudah meluangkan waktu
       untuk mengisi."

  8. Pojok Dukungan (Komunikasi Dua Arah)
     - Siswa dan Guru BK/Wali Kelas yang bertanggung jawab atas siswa
       tersebut dapat saling mengirim pesan teks.
     - DILARANG mengirim pesan yang berisi skor, kategori, label, atau
       tingkat keparahan.
     - Validasi isi pesan dilakukan di sisi backend.
     - Setiap pengiriman pesan dicatat dengan metadata lengkap.

  9. Edukasi & Bantuan
     - Menu berisi artikel, materi, dan informasi tentang perundungan,
       cara melaporkan, dan nomor kontak darurat sekolah/konselor.
     - Konten awal bersifat statis dan dapat diperluas oleh admin.

  10. Manajemen WhatsApp Pusat (Dashboard Admin Sistem)
     - Memantau status koneksi WhatsApp pusat dan sesi GOWA.
     - Melakukan QR login/pairing ulang, logout, dan pemulihan koneksi
       (hanya Admin Sistem).
     - Memantau antrean, kegagalan pengiriman, dan permintaan
       persetujuan pengiriman ulang.
     - Menyetujui, menolak, atau menunda pengiriman ulang; setiap
       keputusan dicatat di audit log.

Fitur tambahan
  - Mode cadangan offline untuk menyimpan jawaban sementara dan
    menyinkronkannya saat koneksi pulih, dengan perlindungan data yang
    sesuai.
  - Antarmuka adaptif dan ramah anak untuk masing-masing kelompok
    jenjang.
  - Sistem mencegah pengisian asesmen ganda dalam satu periode.
  - Sistem mendukung resume asesmen jika terputus di tengah pengerjaan.

Pengguna
  - Siswa SD, SMP, dan SMA/SMK.
  - Guru BK.
  - Wali Kelas.
  - Administrator sekolah.
  - Admin Sistem (pengelola aplikasi dan akun WhatsApp pusat).
  - Orang Tua/Wali dapat dilibatkan sesuai prosedur, tetapi tidak
    menerima notifikasi WhatsApp dalam rancangan ini.

Ruang lingkup
  Termasuk: aplikasi web responsif, asesmen lintas jenjang, dashboard
  siswa, dashboard guru, penyimpanan aman, pemetaan penugasan guru,
  integrasi WhatsApp melalui GOWA dengan satu nomor pusat, antrean
  persisten MySQL, retry bertahap, persetujuan Admin Sistem untuk
  pengiriman ulang, pemantauan dan pemulihan koneksi, dashboard Admin
  Sistem, konfirmasi dua arah, Pojok Dukungan dua arah, Edukasi &
  Bantuan, dan pencatatan riwayat notifikasi.

  Tidak termasuk: TK/PAUD, aplikasi native Android, diagnosis klinis,
  keputusan otomatis yang menggantikan penilaian manusia, pengiriman
  data sensitif siswa melalui WhatsApp, pengiriman pesan ke seluruh
  guru atau grup sekolah, pengiriman notifikasi kepada orang tua/wali,
  pengelolaan akun WhatsApp pusat oleh peran selain Admin Sistem, dan
  tampilan hasil asesmen mentah kepada siswa.

Teknologi
  - Frontend: Vue.js.
  - Backend: Node.js dan Express.js.
  - Database: MySQL.
  - Notifikasi: GOWA (Go WhatsApp Web Multi-Device) sebagai layanan Go
    terpisah dengan REST API dan webhook, menggunakan satu nomor
    WhatsApp pusat. Menggantikan rancangan sebelumnya yang memakai
    WhatsApp Business Platform (Cloud API) Meta.
  - Antrean: antrean persisten MySQL dengan Notification Worker.
  - Abstraksi: whatsappService (antarmuka) dan gowaProvider
    (implementasi GOWA) agar logika bisnis tidak bergantung langsung
    pada GOWA.
  - Tools: Visual Studio Code, Git, browser, dan server lokal/cloud.

Kebutuhan lain
  - Satu nomor WhatsApp pusat yang dimiliki dan dikelola pengelola aplikasi
    (bukan nomor pribadi Guru BK, bukan nomor Wali Kelas, bukan nomor
    masing-masing sekolah).
  - Server untuk layanan GOWA, kredensial REST API GOWA, dan secret webhook
    (HMAC-SHA256) yang disimpan pada environment variable/secret manager.
  - Admin Sistem dengan hak akses khusus untuk memantau koneksi, melakukan QR
    login/pairing, dan memutuskan pengiriman ulang.
  - Nomor WhatsApp guru yang dikelola secara sah serta persetujuan
    penerima untuk menerima pesan.
  - Laptop/PC pengembang, server, perangkat siswa/guru, dan dokumen
    spesifikasi.

Risiko Integrasi GOWA

  GOWA menggunakan pendekatan WhatsApp Web (multi-device) yang tidak resmi,
  berbeda dari WhatsApp Business Platform (Cloud API) Meta. Risiko berikut
  wajib dicantumkan dan diuji sebelum digunakan di lingkungan produksi:
  - Perubahan protokol atau kompatibilitas WhatsApp.
  - Sesi dapat terputus dan memerlukan login ulang (QR/pairing).
  - Pembatasan atau pemblokiran akun/nomor pengirim.
  - Status pengiriman dapat tidak pasti sehingga memerlukan rekonsiliasi.

  Mitigasi: abstraksi whatsappService/gowaProvider, antrean persisten MySQL,
  retry terkontrol, persetujuan Admin Sistem untuk pengiriman ulang,
  pemantauan koneksi, dan dashboard sebagai kanal cadangan sehingga guru tetap
  dapat memeriksa dan mengonfirmasi notifikasi saat WhatsApp terganggu.

================================================================================
C. Alur Kerja Sistem (System Workflow)
================================================================================

No.  Tahap / Proses              Penanggung Jawab   Input                    Output                   Status / Kondisi
1    Persiapan data dan jadwal   Admin / Guru BK    Data sekolah, kelas,     Data master tersimpan    Sistem siap
                                                   penugasan guru, jadwal
                                                   asesmen
2    Akses dan autentikasi       Siswa              Data pendaftaran atau    Akun tervalidasi dan     Siswa masuk ke
                                                   NIS dan tanggal lahir    sesi aktif               Dashboard Siswa
3    Akses Menu Asesmen          Siswa              Klik tombol "Mulai       Sistem memeriksa jadwal  Tombol aktif hanya
                                                   Asesmen" di dashboard    dan status asesmen       jika asesmen
                                                                                                      tersedia/belum diisi
4    Cek Kelayakan Asesmen       Sistem             Periode asesmen,         Status kelayakan:        Jika tidak layak,
                                                   riwayat pengisian,       Belum Dibuka /           sistem menampilkan
                                                   jadwal                   Tersedia / Sedang        pesan yang sesuai
                                                                            Berjalan / Sudah
                                                                            Selesai
5    Halaman Instruksi           Siswa              Tampilan petunjuk        Siswa setuju dan         Siswa membaca
                                                   pengerjaan, estimasi     menekan "Mulai           petunjuk sebelum
                                                   waktu, tombol "Mulai     Mengerjakan"             mulai
6    Pengambilan soal adaptif    Sistem             UUID dan jenjang         Paket soal sesuai        Asesmen dimulai
                                                                            jenjang
7    Pengisian jawaban           Siswa              Jawaban kuesioner        Jawaban diterima API     Menunggu
                                                                                                      pemrosesan/sinkronisasi
                                                                                                      atau disimpan
                                                                                                      sementara saat
                                                                                                      offline
8    Halaman Selesai             Sistem             Status submit            Halaman Selesai          Teks universal dan
    (Universal & Netral)                                                universal & netral         netral ditampilkan
                                                                                                      untuk semua siswa
9    Pemrosesan skor             Sistem             Jawaban siswa            Kategori dan tingkat     Hasil dihitung di
                                                                            keparahan                server
10   Penyimpanan dan eskalasi    Sistem             Hasil asesmen            Riwayat tersimpan dan    Sesuai tingkat
                                                                            tindakan ditentukan
11   Penentuan penerima dan      Sistem             Sekolah, kelas siswa,    Guru BK dan Wali Kelas   Tidak melakukan
     pengiriman WhatsApp                            dan penugasan guru       yang bersangkutan        broadcast
                                                    aktif
12   Konfirmasi dan tindak       Guru BK / Wali     Pesan WhatsApp atau      Konfirmasi dan status    Tersinkron di
     lanjut                      Kelas              dashboard                penanganan               dashboard

Status Asesmen (Kelayakan Pengisian)

  Status              Keterangan                                          Tindakan Sistem
  Belum Dibuka        Periode asesmen belum dimulai                       Tombol "Mulai Asesmen" dinonaktifkan,
                                                                            tampil pesan "Asesmen akan dibuka pada
                                                                            [tanggal]"
  Tersedia            Periode asesmen sudah dibuka dan siswa              Tombol "Mulai Asesmen" aktif
                      belum mengisi
  Sedang Berjalan     Siswa sudah mulai mengisi tetapi belum              Tombol berubah menjadi "Lanjutkan
                      selesai (terputus/keluar)                           Asesmen", sistem memuat soal dari
                                                                            posisi terakhir
  Sudah Selesai       Siswa sudah menyelesaikan asesmen pada              Tombol dinonaktifkan, tampil pesan
                      periode ini                                         "Asesmen minggu ini sudah selesai.
                                                                            Terima kasih!"

Aturan Pengisian Asesmen

  1. Satu siswa hanya dapat mengisi asesmen SATU KALI per periode
     (mingguan).
  2. Jika siswa keluar di tengah pengerjaan (tutup browser, koneksi
     terputus, atau keluar sendiri), sistem menyimpan progres secara
     lokal dan di server.
  3. Saat siswa login kembali, sistem akan melanjutkan dari soal
     terakhir yang belum dijawab, BUKAN memulai dari awal.
  4. Setelah siswa menekan tombol "Selesai" atau semua soal terisi,
     asesmen dikunci dan tidak dapat diisi ulang pada periode yang
     sama.

Aturan Penentuan Penerima Notifikasi WhatsApp

  Aturan yang sama berlaku untuk semua jenjang:

  Jenjang         Penerima
  SD              Guru BK dan Wali Kelas yang bertanggung jawab atas
                  kelas siswa
  SMP             Guru BK dan Wali Kelas yang bertanggung jawab atas
                  kelas siswa
  SMA/SMK         Guru BK dan Wali Kelas yang bertanggung jawab atas
                  kelas siswa

  Ketentuan:
  1. Sistem tidak mengirim notifikasi ke seluruh Guru BK atau seluruh
     Wali Kelas di sekolah.
  2. Penerima hanya Guru BK yang berwenang pada sekolah/cakupan siswa
     dan Wali Kelas dari kelas siswa tersebut.
  3. Pemetaan penerima berasal dari data penugasan guru yang aktif dan
     dikelola administrator.
  4. Jika penugasan tidak tersedia atau tidak valid, sistem mencatat
     masalah dan memberi tahu administrator; sistem tidak menebak
     penerima.
  5. Pesan dikirim secara pribadi, bukan melalui grup WhatsApp.
  6. Jika satu guru memiliki lebih dari satu peran yang relevan, sistem
     mencegah pesan duplikat untuk notifikasi yang sama.
  7. Seluruh pesan dikirim dari satu nomor WhatsApp pusat milik pengelola
     aplikasi; nomor guru hanya berfungsi sebagai nomor penerima.
  8. Tidak ada pengiriman kepada guru yang tidak mempunyai penugasan terkait,
     kepada orang tua/wali, maupun ke grup WhatsApp.

Alur Pengiriman Notifikasi WhatsApp (GOWA)

  1. Siswa menyelesaikan asesmen.
  2. Backend menghitung skor psikometri.
  3. Backend menentukan kategori dan tingkat eskalasi.
  4. Sistem memeriksa aturan eskalasi (Ringan tidak mengirim WhatsApp).
  5. recipientResolver menentukan penerima yang berwenang.
  6. notificationService membuat notifikasi.
  7. Notifikasi disimpan ke database.
  8. Notifikasi masuk antrean persisten MySQL.
  9. Worker mengambil notifikasi berdasarkan prioritas.
  10. Worker mengirim pesan melalui GOWA (gowaProvider).
  11. GOWA meneruskan pesan kepada guru dari nomor pusat.
  12. GOWA mengirim event status melalui webhook.
  13. Backend memperbarui status pengiriman.
  14. Guru mengonfirmasi melalui dashboard atau WhatsApp.

Percabangan / Kondisi Khusus

  Kondisi                               Tindakan sistem                    Hasil
  Koneksi terputus saat asesmen         Menyimpan jawaban sementara        Sinkronisasi saat koneksi
                                        secara lokal                       pulih
  Siswa keluar di tengah pengerjaan     Menyimpan progres ke server        Siswa melanjutkan dari
                                        dan lokal                          posisi terakhir saat login
                                                                            kembali
  Siswa mencoba mengisi asesmen         Menolak pengisian dan              Tidak ada asesmen ganda
  yang sudah selesai pada periode     menampilkan pesan "Sudah            pada periode yang sama
  yang sama                           selesai"
  Siswa mengakses asesmen di luar     Menolak akses dan menampilkan       Siswa menunggu jadwal
  jadwal                              pesan "Belum dibuka" atau           resmi
                                      "Sudah selesai"
  Tingkat Ringan                      Tidak mengirim peringatan            Siswa menerima dukungan
                                      WhatsApp kepada guru; guru           melalui Pojok Dukungan
                                      dapat mengirim pesan dukungan        jika diperlukan
                                      melalui Pojok Dukungan
  Tingkat Tinggi                      Mengirim peringatan kepada           Guru memeriksa dashboard
                                      Guru BK dan Wali Kelas kelas         dan melakukan tindak
                                      terkait                              lanjut
  Tingkat Sangat Parah                Mengirim peringatan prioritas        Prosedur penanganan
                                      segera kepada kedua petugas          segera dijalankan
                                      yang bersangkutan
  Penugasan guru tidak ditemukan      Tidak mengirim ke penerima           Administrator memperbaiki
                                      yang tidak terverifikasi             data
  WhatsApp gagal mengirim             Mencatat kegagalan dan               Dashboard tetap menjadi
                                      menjalankan retry sesuai             kanal pemantauan
                                      kebijakan
  Guru membalas WhatsApp                Webhook memvalidasi balasan        Konfirmasi diperbarui
                                      dan referensinya
  Guru mengonfirmasi di dashboard     Backend memverifikasi hak            Status diperbarui
                                      akses dan menyimpan tindakan
  Tidak ada konfirmasi sesuai         Menandai belum dikonfirmasi          Petugas pengganti/
  batas waktu                         dan menjalankan eskalasi             administrator diberi tahu
                                      sesuai konfigurasi sekolah
  WhatsApp pusat terputus               Pengiriman ditunda, antrean tetap  Pengiriman dilanjutkan setelah koneksi
  (Disconnected)                        tersimpan, Admin Sistem menerima   pulih dan status terbaru diperiksa
                                        peringatan. Asesmen, skor,
                                        eskalasi, dan dashboard tetap
                                        berjalan
  Sesi GOWA memerlukan login ulang      Status diubah dan Admin Sistem     Setelah pulih, worker memeriksa
  (Requires Re-login)                   diberi peringatan; QR/pairing      antrean, persetujuan, dan konfirmasi
                                        hanya tersedia bagi Admin Sistem   terbaru
  Notifikasi Sangat Parah tertunda      Memicu peringatan prioritas ke     Admin Sistem menangani gangguan;
                                        Admin Sistem segera, tanpa         dashboard guru tetap menjadi kanal
                                        menunggu seluruh siklus retry      pemantauan
                                        selesai
  Batas retry otomatis tercapai         Retry berhenti dan permintaan      Admin Sistem menyetujui, menolak, atau
                                        persetujuan dibuat untuk Admin     menunda; keputusan tercatat di audit
                                        Sistem                             log
  Admin Sistem menolak atau menunda     Menolak: tidak dikirim ulang.      Dashboard tetap menjadi kanal
  pengiriman ulang                      Menunda: menunggu pemeriksaan      pemantauan guru
                                        lebih lanjut
  Guru sudah mengonfirmasi sebelum      Pengiriman ulang dibatalkan        Tidak ada pesan berlebih kepada guru
  pengiriman ulang
  Status pengiriman sebelumnya tidak    Melakukan rekonsiliasi sebelum     Pesan ganda diminimalkan (tidak
  pasti                                 retry atau pengiriman ulang        dijanjikan tepat satu kali)
  Balasan WhatsApp salah format, kode   Menolak konfirmasi tanpa           Tidak ada catatan konfirmasi baru
  tidak ada, atau nomor tidak cocok     mengungkap data siswa
  Konfirmasi ganda (dashboard dan       Hanya satu catatan konfirmasi      Status sama di dashboard dan WhatsApp
  WhatsApp)                             yang berlaku per notifikasi per
                                        penerima
  Webhook duplikat, tidak berurutan,    Duplikat diproses idempoten;       Tidak ada data ganda; kejadian
  atau signature tidak valid            tidak berurutan direkonsiliasi;    keamanan tercatat
                                        signature tidak valid ditolak dan
                                        dicatat
  Siswa mencoba mengakses skor/       Backend menolak respons dan          Siswa tidak dapat melihat
  kategori via API/DevTools           mencatat percobaan                   data sensitif
  Siswa/Guru mengirim pesan           Backend memvalidasi isi pesan        Pesan yang melanggar
  berisi data sensitif (skor/         dan menolak jika mengandung          aturan ditolak; hanya
  label)                              data sensitif                        pesan dukungan yang
                                                                            diperbolehkan
  Guru mencoba mengakses data         Backend menolak akses dan            Akses hanya untuk guru
  siswa yang bukan kewenangannya      mencatat percobaan                   yang berwenang

Aturan Privasi API untuk Siswa

  Endpoint yang diakses oleh role siswa DILARANG mengembalikan:
  - Skor asesmen
  - Kategori (Netral/Korban/Pelaku)
  - Tingkat keparahan (Ringan/Tinggi/Sangat Parah)
  - Label apapun terkait hasil asesmen
  - Data hasil asesmen siswa lain

  Endpoint untuk role siswa HANYA boleh mengembalikan:
  - Data profil dasar siswa (nama, kelas, sekolah)
  - Status asesmen (Belum Dibuka/Tersedia/Sedang Berjalan/Sudah Selesai)
  - Riwayat tanggal pengerjaan (tanpa nilai)
  - Teks pesan dari Pojok Dukungan (tanpa metadata hasil asesmen)
  - Konten Edukasi & Bantuan

  Filtering dilakukan di sisi backend melalui Response DTO (Data
  Transfer Object) yang berbeda untuk setiap role.

================================================================================
D. Rincian Fitur (Feature Breakdown)
================================================================================

No.  Nama Fitur                    Tujuan / Fungsi                Input                        Proses dan Output
1    Autentikasi dan Anonimisasi   Mengatur login dan pemisahan   Data pendaftaran/login       Validasi, pembatasan
                                   identitas dan sesi                                          percobaan, dan sesi
2    Pengacak Bank Soal            Menyajikan soal sesuai         UUID dan jenjang             Server memilih dan
                                   kelompok usia                                               mengacak soal
3    Penyimpanan Offline           Mengurangi risiko jawaban      Jawaban sesi aktif           Penyimpanan sementara
                                   hilang                                                        dan sinkronisasi
4    Mesin Hitung Skor             Menghitung hasil di backend    Jawaban siswa                Kategori dan tingkat
                                                                                               keparahan
5    Sistem Eskalasi               Menentukan tindakan sesuai     Hasil asesmen                Saran, peringatan, atau
                                   tingkat                                                       penanganan prioritas
6    Manajemen Penugasan Guru      Memetakan guru ke              Data guru, kelas, sekolah,   Penerima notifikasi yang
                                   sekolah/kelas                  penugasan                    valid
7    WhatsApp Notification         Mengirim pesan tepat sasaran   Notifikasi, penerima,        Pesan pribadi melalui
     Service                                                         format pesan               GOWA (nomor pusat)
8    Webhook dan Konfirmasi        Menerima balasan dan status    Callback GOWA                Validasi, pencatatan, dan
                                   pesan                                                       sinkronisasi
9    Dashboard Guru                Memantau notifikasi dan        JWT, peran, sekolah, kelas   Informasi sesuai hak akses
                                   tindak lanjut                                               dan pembaruan status
10   Dashboard Siswa               Menyediakan pusat asesmen,     JWT siswa                    Tampilan 4 menu: Beranda,
                                   dukungan, dan edukasi bagi                                  Pojok Dukungan, Riwayat,
                                   siswa                                                         Edukasi
11   Pojok Dukungan (2 Arah)       Memfasilitasi komunikasi       Pengirim, penerima, isi      Pesan tersimpan dan
                                   dua arah antara siswa dan      pesan                        tersinkron antara siswa
                                   Guru BK/Wali Kelas                                          dan guru yang berwenang
12   Riwayat Pengerjaan Siswa      Menampilkan log tanggal        ID siswa                     Daftar tanggal pengerjaan
                                   pengerjaan tanpa nilai                                        (tanpa angka/grafik)
13   Edukasi & Bantuan             Menyediakan materi edukasi     ID konten                    Artikel dan materi anti-
                                   tentang perundungan                                         perundungan
14   Antrean dan Retry Notifikasi      Menjaga notifikasi tetap       Notifikasi, prioritas,       Antrean persisten MySQL,
                                       tersimpan dan terkirim         jadwal retry                 worker, dan retry
                                       bertahap                                                    terkonfigurasi
15   Persetujuan Admin untuk Retry     Mengawasi pengiriman ulang     Permintaan persetujuan       Setujui/Tolak/Tunda dan
                                       setelah batas retry                                         pencatatan audit log
16   Pemantauan Koneksi GOWA           Memantau dan memulihkan sesi   Status sesi GOWA             Connected / Disconnected /
                                       WhatsApp pusat                                              Requires Re-login dan
                                                                                                   peringatan Admin
17   Dashboard Admin Sistem            Mengelola akun pusat,          JWT Admin Sistem             Status koneksi, antrean,
     (WhatsApp)                        antrean, dan persetujuan                                    kegagalan, persetujuan, dan
                                                                                                   riwayat

Detail Dashboard Siswa

  Menu Beranda & Status Asesmen:
  - Menampilkan sapaan ramah (misal: "Halo, [Nama]! 👋").
  - Status asesmen minggu ini: "✅ Sudah Diisi" atau "⏳ Belum Diisi
    (Jadwal: Senin)".
  - Tombol utama: "Mulai Asesmen" (hanya aktif jika jadwal sudah tiba
    dan belum diisi), "Lanjutkan Asesmen" (jika sedang berjalan).

  Menu Pojok Dukungan:
  - Tampilan seperti chat antara siswa dan Guru BK/Wali Kelas yang
    berwenang.
  - Siswa hanya dapat mengirim pesan ke Guru BK/Wali Kelasnya sendiri.
  - Guru hanya dapat mengirim pesan ke siswa yang menjadi
    kewenangannya.
  - DILARANG mengirim pesan berisi skor, kategori, label, atau tingkat
    keparahan.
  - Validasi isi pesan dilakukan di backend.

  Menu Riwayat Pengerjaan:
  - Hanya menampilkan tanggal dan status "Selesai".
  - TIDAK menampilkan angka, grafik, skor, atau label hasil.

  Menu Edukasi & Bantuan:
  - Artikel tentang "Apa itu Bullying?", "Cara Mengatakan Tidak",
    "Cara Melaporkan", dll.
  - Nomor kontak darurat sekolah/konselor.
  - Konten awal bersifat statis dan dapat diperluas oleh admin.

Detail Pojok Dukungan (Komunikasi Dua Arah)

  Aturan Komunikasi:
  1. Hanya Guru BK dan Wali Kelas yang bertanggung jawab atas siswa
     tersebut yang dapat mengirim pesan ke siswa itu.
  2. Siswa hanya dapat mengirim pesan ke Guru BK/Wali Kelasnya sendiri,
     tidak dapat ke guru lain.
  3. DILARANG mengirim pesan yang berisi: skor, kategori
     (Netral/Korban/Pelaku), tingkat keparahan, atau label apapun.
  4. Setiap pengiriman pesan dicatat di tabel `student_messages` dengan
     field:
     - id
     - assessment_id (opsional, terkait asesmen tertentu)
     - sender_role (teacher/student)
     - sender_id
     - receiver_id
     - message_text
     - sent_at
     - read_at
  5. Validasi isi pesan dilakukan di backend (bukan hanya di frontend).
     Jika terdeteksi mengandung kata kunci sensitif (skor, label),
     ditolak.
  6. Guru mendapat notifikasi di dashboard saat siswa mengirim pesan
     baru.
  7. Siswa mendapat notifikasi di dashboard saat guru mengirim pesan
     baru.

Detail WhatsApp Notification Service

  Pemicu pengiriman:
  - Tingkat Tinggi: Guru BK dan Wali Kelas yang bertanggung jawab atas
    kelas siswa.
  - Tingkat Sangat Parah: kedua petugas yang bersangkutan menerima
    peringatan prioritas segera.
  - Tingkat Ringan: tidak mengirim peringatan WhatsApp kepada guru.

  Isi pesan:
  - Format pesan standar yang dikelola sistem (whatsappTemplate). GOWA tidak
    menggunakan template yang disetujui Meta.
  - Pemberitahuan umum, penanda prioritas operasional, kode referensi,
    instruksi konfirmasi, dan tautan menuju dashboard.
  - Tidak memuat nama siswa, NIS, tanggal lahir, nama kelas yang dapat
    mengidentifikasi siswa, jawaban, skor, label Netral/Korban/Pelaku, tingkat
    keparahan, rincian kejadian perundungan, atau rincian sensitif asesmen
    lainnya.
  - Penanda prioritas bersifat operasional umum dan tidak boleh mengungkap
    kategori, label, atau tingkat keparahan.
  - Tautan dashboard menuju halaman login aman tanpa token sesi atau data
    sensitif pada URL.

  Contoh format pesan (dari nomor pusat sistem):
    Notifikasi Sistem Deteksi Dini Perundungan
    Terdapat notifikasi baru yang memerlukan perhatian Anda.
    Kode referensi: NTF-2026-00125
    Silakan buka dashboard untuk melihat informasi lebih lanjut.
    Untuk mengonfirmasi penerimaan notifikasi, balas dengan format:
    KONFIRMASI NTF-2026-00125

  Konfirmasi:
  - Guru dapat membalas pesan WhatsApp dengan format resmi:
    KONFIRMASI [KODE_REFERENSI] (contoh: KONFIRMASI NTF-2026-00125).
  - Tombol Quick Reply khas Cloud API tidak digunakan pada GOWA;
    permintaan petugas pengganti dilakukan melalui dashboard.
  - Guru juga dapat mengonfirmasi melalui dashboard.
  - Kedua jalur memakai satu layanan backend
    (notificationAcknowledgementService) dan satu sumber data di MySQL.
  - Konfirmasi penerimaan hanya mengubah status menjadi Diterima.
    Status Sedang Ditangani atau Selesai memerlukan tindakan lanjutan
    melalui dashboard.
  - Status pengiriman WhatsApp dan status penanganan kasus disimpan
    terpisah.

  Status notifikasi:
  - Queued: menunggu dikirim.
  - Sent: pesan sudah dikirim oleh provider (GOWA).
  - Delivered: pesan dilaporkan sudah diterima.
  - Read: pesan ditandai dibaca jika status tersedia.
  - Failed: pengiriman gagal.
  - Pending Admin Approval: batas retry tercapai, menunggu keputusan
    Admin Sistem.
  - Cancelled: pengiriman ulang dibatalkan (ditolak Admin Sistem atau
    guru sudah mengonfirmasi).
  - Acknowledged: guru mengonfirmasi penerimaan.

  Status penanganan kasus (disimpan terpisah dari status pengiriman):
  - Acknowledged: guru sudah mengonfirmasi penerimaan notifikasi.
  - In Progress (Sedang Ditangani): kasus sedang ditangani.
  - Completed (Selesai): penanganan kasus selesai.
  - Read tidak sama dengan Acknowledged; Acknowledged tidak berarti
    kasus selesai.

Detail Konfirmasi WhatsApp (Dua Jalur)

  Format balasan resmi: KONFIRMASI [KODE_REFERENSI]
  Contoh: KONFIRMASI NTF-2026-00125

  Validasi backend sebelum konfirmasi dicatat:
  1. Format pesan benar.
  2. Kode referensi tersedia.
  3. Notifikasi dengan kode tersebut memang ada.
  4. Notifikasi berkaitan dengan nomor penerima tersebut.
  5. Nomor WhatsApp pengirim cocok dengan nomor guru yang terdaftar.
  6. Status notifikasi masih memungkinkan untuk dikonfirmasi.

  Balasan otomatis:
  - Berhasil: "Konfirmasi berhasil. Penerimaan notifikasi dengan kode
    [KODE_REFERENSI] telah berhasil dicatat. Silakan gunakan dashboard untuk
    melihat informasi dan melakukan tindak lanjut."
  - Format atau kode tidak valid: konfirmasi ditolak tanpa mengungkap data
    siswa.

  Pencegahan konfirmasi ganda:
  - Konfirmasi WhatsApp dan dashboard memakai satu layanan backend.
  - Satu notifikasi untuk satu penerima hanya memiliki satu catatan konfirmasi
    yang berlaku.
  - Jika guru sudah mengonfirmasi melalui dashboard, balasan WhatsApp
    berikutnya tidak membuat konfirmasi baru.
  - Jika guru sudah mengonfirmasi melalui WhatsApp, dashboard menampilkan
    status yang sama.
  - Webhook duplikat tidak membuat catatan ganda; event yang tidak berurutan
    direkonsiliasi.

Detail Antrean, Retry, dan Persetujuan Admin

  Antrean persisten MySQL:
  - Antrean tidak hilang saat server restart, tidak memerlukan Redis, status
    pengiriman tersimpan permanen, dan worker dapat melanjutkan pekerjaan
    tertunda.
  - Notifikasi tidak dihapus otomatis hanya karena pengiriman gagal.
  - Prioritas antrean: (1) Sangat Parah, (2) Tinggi. Tingkat Ringan tidak
    masuk antrean WhatsApp.

  Jadwal retry awal (dapat dikonfigurasi dan perlu diuji):
    Percobaan   Waktu
    Pertama     Saat notifikasi dibuat
    Kedua       1 menit kemudian
    Ketiga      5 menit kemudian
    Keempat     15 menit kemudian
    Kelima      30 menit kemudian
  - Batas percobaan dan batas waktu tertunda dapat diatur melalui konfigurasi
    sistem.
  - Notifikasi Sangat Parah yang tertunda segera memicu peringatan prioritas
    kepada Admin Sistem tanpa menunggu seluruh siklus retry.

  Persetujuan Admin Sistem untuk pengiriman ulang:
  - Setelah batas retry tercapai, sistem tidak mencoba mengirim terus menerus
    tanpa pengawasan; notifikasi berstatus Pending Admin Approval.
  - Admin Sistem dapat menyetujui, menolak, atau menunda keputusan.
  - Setiap keputusan dicatat di audit log: identitas Admin, waktu, tindakan,
    dan alasan.

  Pemeriksaan wajib sebelum pengiriman ulang:
  - Apakah guru sudah mengonfirmasi melalui dashboard atau WhatsApp?
  - Apakah notifikasi masih diperlukan?
  - Apakah koneksi GOWA sudah pulih?
  - Apakah status pengiriman sebelumnya sudah diketahui, atau mungkin pesan
    sebenarnya sudah terkirim?
  - Jika guru sudah mengonfirmasi, pengiriman ulang dibatalkan. Jika status
    sebelumnya tidak pasti, rekonsiliasi dilakukan lebih dahulu.
  - Sistem meminimalkan pesan ganda tetapi tidak menjanjikan pengiriman tepat
    satu kali pada seluruh kondisi jaringan dan provider.

Detail Pemantauan Koneksi GOWA dan Dashboard Admin Sistem

  Status koneksi minimal:
  - Connected: WhatsApp terhubung; pengiriman berjalan normal.
  - Disconnected: WhatsApp terputus; pengiriman ditunda, antrean tetap
    disimpan, Admin Sistem menerima peringatan.
  - Requires Re-login: memerlukan login ulang; Admin Sistem melakukan
    pemulihan melalui QR atau pairing.

  Dashboard Admin Sistem menampilkan:
  - Status koneksi WhatsApp pusat dan waktu koneksi terakhir.
  - Status sesi GOWA dan informasi kebutuhan login ulang.
  - Jumlah notifikasi tertunda, pengiriman gagal, dan pesan yang menunggu
    persetujuan.
  - Riwayat koneksi dan pemulihan.
  - Riwayat persetujuan dan penolakan retry.

  Saat WhatsApp terputus, sistem tetap berjalan:
  1. Asesmen siswa tetap dapat dilakukan.
  2. Hasil asesmen tetap dihitung di backend.
  3. Hasil eskalasi tetap disimpan.
  4. Notifikasi tetap masuk antrean MySQL.
  5. Dashboard guru tetap dapat digunakan.
  6. Guru tetap dapat mengonfirmasi melalui dashboard.
  7. Admin Sistem mendapat peringatan gangguan.
  8. Saat GOWA pulih, worker memeriksa antrean dan status terbaru sebelum
     melanjutkan pengiriman.

  Pemulihan sesi:
  - Jika sesi keluar, status berubah menjadi Requires Re-login dan Admin
    Sistem menerima peringatan.
  - QR login/pairing hanya dilakukan Admin Sistem. QR, pairing code, dan
    kredensial tidak boleh terlihat oleh guru atau Admin Sekolah.
  - Setelah koneksi pulih, pengiriman dilanjutkan berdasarkan status,
    persetujuan, dan konfirmasi terbaru.

  Hak akses pengelolaan GOWA:
    Peran           Akses
    Admin Sistem    Ya, dengan hak khusus
    Admin Sekolah   Tidak
    Guru BK         Tidak
    Wali Kelas      Tidak
    Siswa           Tidak
  Hak guru melihat notifikasi tetap ditentukan oleh penugasan dan RBAC.

Detail Halaman Selesai (Universal & Netral)

  Setelah siswa menyelesaikan asesmen, semua siswa melihat halaman yang
  sama terlepas dari hasil asesmen mereka.

  Contoh teks:
  "🌟 Terima kasih sudah berbagi hari ini, [Nama]!
   Jawabanmu sudah kami terima dengan aman.
   Kamu hebat sudah meluangkan waktu untuk mengisi. Jika suatu saat
   kamu ingin bercerita atau butuh teman ngobrol, Guru BK selalu siap
   mendengarkan.
   [Kembali ke Dashboard]"

  Keuntungan:
  - 100% aman secara psikologis (tidak ada siswa yang merasa
    "terdeteksi" atau "dilabeli").
  - 100% aman secara privasi (teman yang mengintip layar tidak bisa
    tahu hasil).
  - Konsisten (satu template untuk semua kondisi).
  - Saran/dukungan tetap tersalurkan melalui Pojok Dukungan dari
    Guru BK.
  - Siswa tidak dapat menebak hasilnya sendiri.

================================================================================
E. Perancangan Sistem (System Design)
================================================================================

Komponen                Pertanyaan panduan              Rencana / Catatan

Struktur folder         Bagaimana file disusun?         /frontend untuk Vue.js,
                                                        /backend untuk Express.js,
                                                        /docs untuk dokumentasi.

Arsitektur              Bagaimana bagian saling         Vue.js berkomunikasi dengan
                        terhubung?                      Express.js melalui REST API
                                                        HTTPS dan JWT. Backend
                                                        mengakses MySQL dan memanggil
                                                        GOWA (layanan Go terpisah)
                                                        melalui REST API; GOWA
                                                        mengirim status/balasan
                                                        melalui webhook. Notification
                                                        Worker memproses antrean
                                                        MySQL. GOWA tidak mengakses
                                                        MySQL secara langsung.

Navigasi                Bagaimana pengguna              Rute siswa:
                        berpindah?                      - /login
                                                        - /siswa/dashboard (halaman
                                                          utama setelah login)
                                                        - /siswa/asesmen/instruksi
                                                        - /siswa/asesmen/pengerjaan
                                                        - /siswa/asesmen/selesai
                                                        - /siswa/pojok-dukungan
                                                        - /siswa/riwayat
                                                        - /siswa/edukasi
                                                        Rute guru:
                                                        - /guru/dashboard
                                                        - /guru/notifikasi
                                                        - /guru/tindak-lanjut
                                                        - /guru/pojok-dukungan
                                                        Rute admin:
                                                        - /admin/sekolah
                                                        - /admin/kelas
                                                        - /admin/penugasan
                                                        - /admin/konfigurasi
                                                        Rute Admin Sistem:
                                                        - /admin/whatsapp
                                                        - /admin/whatsapp/antrean
                                                        - /admin/whatsapp/persetujuan

  Antarmuka               Apa rancangan tampilan?         Mobile-first responsive dengan pembagian fokus:
                                                        - Client / Siswa: Dioptimalkan secara penuh
                                                          untuk perangkat mobile (smartphone) dengan
                                                          navigasi tap sederhana, ramah anak, dan
                                                          tampilan berbeda per jenjang (SD lebih
                                                          berwarna dan sederhana, SMP/SMA lebih
                                                          formal).
                                                        - Admin / Guru: Bersifat responsif fleksibel
                                                          (Desktop, Tablet, Mobile) untuk
                                                          dashboard pemantauan data-dense, tabel,
                                                          dan grafik tren.

Database                Data apa yang disimpan?         Rancangan tabel:
                                                        - schools
                                                        - users
                                                        - classes
                                                        - teacher_assignments
                                                        - questions
                                                        - assessments
                                                        - assessment_periods
                                                        - assessment_sessions
                                                        - escalations
                                                        - student_messages
                                                        - education_contents
                                                        - notification_logs
                                                        - notification_acknowledgements
                                                        - notification_queue
                                                        - notification_attempts
                                                        - notification_retry_approvals
                                                        - whatsapp_central_account
                                                        - audit_logs
                                                        Skema final ditetapkan
                                                        setelah analisis relasi.

Integrasi               Layanan apa yang terhubung?     Browser storage untuk
                                                        offline, GOWA (REST API)
                                                        untuk pengiriman, webhook
                                                        GOWA untuk status/balasan,
                                                        antrean MySQL dan worker,
                                                        dashboard untuk konfirmasi
                                                        dan tindak lanjut.

Rancangan Modul Backend

  Modul Autentikasi & Siswa:
  - studentDashboardService: menyediakan data dashboard siswa dengan
    filtering ketat (tanpa skor/label).
  - studentMessageService: mengelola pesan Pojok Dukungan dua arah
    dengan validasi isi.
  - assessmentEligibilityChecker: memeriksa kelayakan asesmen (jadwal,
    status, cegah isi ganda).
  - studentResponseSerializer: Response DTO khusus role siswa yang
    memastikan data sensitif tidak terkirim ke frontend siswa.

  Modul Notifikasi:
  - recipientResolver: mencari Guru BK dan Wali Kelas berdasarkan
    sekolah, kelas, dan penugasan aktif.
  - notificationService: membuat dan mengelola notifikasi.
  - notificationQueue: mengatur antrean persisten MySQL.
  - notificationWorker: mengambil dan memproses antrean berdasarkan
    prioritas, menjalankan retry dan rekonsiliasi.
  - whatsappService: antarmuka/abstraksi layanan WhatsApp.
  - gowaProvider: implementasi REST API GOWA untuk whatsappService.
  - whatsappTemplate: mengelola format pesan standar dan parameter pesan.
  - whatsappWebhookController: menerima event status pesan dan balasan.
  - webhookValidator: memvalidasi signature (HMAC-SHA256) dan payload.
  - notificationAcknowledgementService: memproses konfirmasi dari
    dashboard dan WhatsApp serta mencegah konfirmasi ganda.
  - notificationRetryApprovalService: mengatur persetujuan Admin Sistem
    untuk pengiriman ulang.
  - gowaHealthMonitor: memantau status koneksi GOWA.
  - notificationRepository: mengakses data notifikasi dan konfirmasi.

  Modul di atas tidak menggantikan atau menghilangkan modul proyek
  lain yang sudah ada.

Rancangan Data

  Struktur berikut adalah rancangan awal, bukan skema final.

  teacher_assignments
  - id
  - school_id
  - teacher_id
  - class_id (dapat kosong untuk cakupan penugasan Guru BK)
  - assignment_role (Guru BK / Wali Kelas)
  - is_active
  - start_date
  - end_date

  assessment_periods
  - id
  - school_id
  - period_name (misal: "Minggu 1 - November 2026")
  - start_date
  - end_date
  - is_active
  - created_at

  assessment_sessions
  - id
  - student_id
  - period_id
  - started_at
  - last_activity_at
  - completed_at
  - status (Belum Dibuka / Tersedia / Sedang Berjalan / Sudah Selesai)
  - last_question_index (untuk resume)
  - local_progress_data (JSON, untuk offline)

  student_messages
  - id
  - assessment_id (opsional, terkait asesmen tertentu)
  - sender_role (teacher/student)
  - sender_id
  - receiver_id
  - message_text
  - sent_at
  - read_at
  - is_sensitive (flag validasi backend)

  education_contents
  - id
  - title
  - content_type (artikel/video/info kontak)
  - content_body
  - target_grade_cluster (SD/SMP/SMA/SMK/semua)
  - is_active
  - created_at
  - updated_at

  notification_logs
  - id
  - notification_id
  - teacher_id
  - notification_level
  - priority
  - whatsapp_message_id (ID pesan dari provider jika tersedia)
  - delivery_status
  - sent_at
  - delivered_at
  - read_at
  - error_code
  - error_message

  notification_acknowledgements
  - id
  - notification_id
  - teacher_id
  - acknowledgement_source (WhatsApp / Dashboard)
  - acknowledgement_status
  - acknowledged_at
  - provider_message_id (jika konfirmasi berasal dari WhatsApp)
  Satu notifikasi untuk satu penerima hanya memiliki satu catatan
  konfirmasi yang berlaku.

  notification_queue
  - id
  - notification_id
  - teacher_id (penerima)
  - priority (Sangat Parah / Tinggi)
  - queue_status (Queued / Processing / Sent / Failed /
    Pending Admin Approval / Cancelled)
  - attempt_count
  - next_attempt_at
  - locked_by, locked_at (penguncian pekerjaan)
  - created_at, updated_at

  notification_attempts
  - id
  - queue_id
  - notification_id
  - attempt_number
  - attempted_at
  - provider_message_id
  - result_status
  - is_status_uncertain (untuk rekonsiliasi)
  - error_code
  - error_message

  notification_retry_approvals
  - id
  - notification_id
  - requested_at
  - approval_status (Menunggu / Disetujui / Ditolak / Ditunda)
  - decided_by (ID Admin Sistem)
  - decided_at
  - decision_reason

  whatsapp_central_account
  - id
  - phone_number
  - device_session_identifier
  - connection_status (Connected / Disconnected / Requires Re-login)
  - last_connected_at
  - updated_at
  Secret dan kredensial TIDAK disimpan di tabel ini; gunakan
  environment variable/secret manager.

  audit_logs
  - id
  - actor_id
  - actor_role
  - action
  - target_type, target_id
  - reason
  - created_at

  Tabel yang sudah ada diperiksa terlebih dahulu; jangan membuat
  struktur duplikat jika fungsinya sudah tersedia.

  Nomor WhatsApp dan persetujuan penerima dikelola pada profil/
  konfigurasi kontak guru dengan akses terbatas. Hindari menyalin data
  sensitif siswa ke tabel log notifikasi.

Integrasi WhatsApp (GOWA)

  Keputusan: GOWA (Go WhatsApp Web Multi-Device) digunakan sebagai layanan
  integrasi WhatsApp dan menggantikan rancangan awal yang memakai WhatsApp
  Business Platform (Cloud API) Meta. Seluruh pesan dikirim dari satu nomor
  WhatsApp pusat.

  Arsitektur:

    Frontend Vue.js (Siswa, Guru BK, Wali Kelas, Admin)
          |
          | REST API HTTPS + JWT
          v
    Backend Node.js + Express.js  <------>  MySQL
    (auth, RBAC, asesmen, skor,             (data utama dan
     eskalasi, notifikasi, konfirmasi)       antrean persisten)
          |                    ^
          | Notification       | webhook status/balasan
          | Worker + REST API  | (HMAC-SHA256)
          v                    |
    GOWA (layanan Go terpisah)
          |
          v
    WhatsApp pusat --> Guru BK dan Wali Kelas

  Aturan arsitektur:
  1. Vue.js, Node.js/Express.js, dan MySQL tetap menjadi teknologi utama.
  2. GOWA berjalan sebagai layanan terpisah dari backend utama.
  3. Backend mengirim pesan ke GOWA melalui REST API.
  4. GOWA mengirim status dan balasan ke backend melalui webhook.
  5. GOWA tidak boleh mengakses database utama secara langsung.
  6. Backend utama tetap menjadi sumber data resmi aplikasi; aturan bisnis
     notifikasi tidak tercampur dengan implementasi teknis GOWA.
  7. Integrasi melalui abstraksi whatsappService dan gowaProvider.

  Alur integrasi:
  - Admin Sistem menyiapkan server GOWA, nomor WhatsApp pusat, dan melakukan
    QR login/pairing.
  - Backend menyimpan kredensial REST API dan secret webhook pada environment
    variable/secret manager, bukan di frontend atau repository.
  - Worker mengirim pesan melalui GOWA berdasarkan antrean, prioritas, dan
    jadwal retry.
  - GOWA mengirim status pesan dan balasan melalui webhook backend.
  - Backend memverifikasi webhook (HMAC-SHA256, proteksi replay, validasi
    payload) sebelum memproses callback.
  - Backend mencatat status pengiriman setiap percobaan dan memproses
    konfirmasi yang valid.
  - Dashboard membaca status terbaru dari backend.

Keamanan dan Operasional

  - GOWA adalah integrasi WhatsApp Web yang tidak resmi (bukan API resmi
    Meta). Risiko kompatibilitas, perubahan protokol, sesi terputus, dan
    pembatasan akun wajib didokumentasikan dan diuji sebelum produksi.
  - Pastikan nomor penerima diperoleh secara sah dan persetujuan
    penerima telah dipenuhi.
  - Terapkan validasi webhook, autentikasi, otorisasi, rate limiting,
    dan audit log.
  - Terapkan idempotency agar callback berulang tidak membuat data
    ganda.
  - Catat kegagalan dan batasi retry.
  - Status Read bukan bukti konfirmasi guru.
  - Jangan mengirim data pribadi atau rincian asesmen siswa melalui
    WhatsApp.
  - Tautan dashboard menuju halaman login aman; jangan menaruh token
    sesi atau data sensitif di URL.
  - Endpoint untuk role siswa DILARANG mengembalikan data skor,
    kategori, label, atau tingkat keparahan. Filtering wajib di sisi
    backend melalui Response DTO.
  - Setiap guru membuka hasil siswa dan setiap pengiriman pesan harus
    tercatat di audit log. Guru kelas lain ditolak.
  - Validasi isi pesan Pojok Dukungan dilakukan di backend, bukan hanya
    di frontend.

  Keamanan khusus integrasi GOWA:
  - REST API GOWA dilindungi autentikasi dan menggunakan HTTPS/TLS.
  - Batasi akses melalui jaringan privat jika tersedia; panel administratif
    GOWA tidak diekspos secara terbuka.
  - Webhook diverifikasi dengan HMAC-SHA256; secret webhook disimpan secara
    aman.
  - Gunakan proteksi replay, validasi struktur payload, rate limiting, dan
    idempotensi.
  - Tolak webhook dengan signature tidak valid dan catat kejadian keamanan di
    audit log.
  - Session data, QR, pairing code, dan kredensial GOWA adalah informasi
    sensitif dan harus dilindungi.
  - Hanya Admin Sistem yang dapat mengelola akun/sesi WhatsApp pusat; QR dan
    kredensial tidak terlihat oleh peran lain.
  - Seluruh keputusan administratif (persetujuan, penolakan, penundaan retry,
    pemulihan sesi) dicatat di audit log.
  - Pengiriman ulang wajib memeriksa konfirmasi dan status terbaru; sistem
    tidak menjanjikan pengiriman tepat satu kali.

================================================================================
F. Tahapan Pengembangan (Development Workflow)
================================================================================

No.  Tahapan                          Aktivitas / Hasil yang Ditargetkan
1    Project Setup                    Menyiapkan frontend, backend, docs, Git,
                                      dependensi, MySQL, dan environment.
2    Struktur Dasar                   Membuat skema database awal, REST API,
                                      autentikasi, Vue Router, dan layout.
3    Fitur Utama                      Membangun autentikasi, bank soal,
                                      pengiriman jawaban, mesin skor, dan
                                      eskalasi.
4    Manajemen Guru & Penerima        Membuat data sekolah, kelas, Guru BK,
                                      Wali Kelas, dan penugasan aktif.
5    Dashboard Siswa & Pendukung      Membangun dashboard siswa dengan 4 menu
                                      (Beranda, Pojok Dukungan, Riwayat,
                                      Edukasi), halaman instruksi, halaman
                                      selesai universal, dan sistem resume
                                      asesmen.
6    WhatsApp Notification            Menyiapkan GOWA sebagai layanan
                                      terpisah, nomor pusat,
                                      whatsappService/gowaProvider,
                                      Notification Service, antrean persisten
                                      MySQL, worker, retry, pengiriman, dan
                                      log.
7    Webhook & Konfirmasi             Membangun webhook tervalidasi
                                      (HMAC-SHA256), konfirmasi dua jalur,
                                      sinkronisasi ke dashboard, persetujuan
                                      Admin Sistem untuk retry, pemantauan
                                      koneksi GOWA, dan dashboard Admin
                                      Sistem.
8    Dashboard Guru & Tindak Lanjut   Mengembangkan dashboard guru sesuai
                                      RBAC, tindak lanjut, dan mode offline
                                      jika diperlukan.
9    Integrasi                        Menguji alur asesmen hingga pengiriman
                                      WhatsApp, konfirmasi, serta skenario
                                      gangguan GOWA dan retry.
10   Refactoring & Keamanan           Memeriksa kode, query, otorisasi,
                                      validasi input, webhook, secret, dan
                                      privasi API siswa.
11   Penyempurnaan                    Uji coba menyeluruh, perbaikan,
                                      dokumentasi, dan deployment.

Prioritas Pengerjaan

  Paling prioritas:
  Database, autentikasi, pemetaan sekolah/kelas/penugasan guru, mesin
  skor backend, dan dashboard siswa dengan filtering privasi.

  Ketergantungan WhatsApp:
  Pengiriman bergantung pada hasil eskalasi, penugasan guru valid,
  nomor terverifikasi, GOWA berstatus Connected dengan nomor pusat
  tersambung, serta konfigurasi REST API dan secret webhook GOWA.

  Target berikutnya:
  Setelah alur asesmen, dashboard siswa, dan pemetaan penerima stabil,
  implementasikan pengiriman WhatsApp, antrean dan retry, webhook,
  konfirmasi, persetujuan Admin Sistem, pemantauan koneksi, dan
  sinkronisasi dashboard.

================================================================================
G. Pengujian dan Validasi (Testing & Validation)
================================================================================

No.  Skenario                     Input / Kondisi                  Hasil yang Diharapkan                  Hasil        Status
                                                                                                          Aktual
1    Pendaftaran dan login        Daftar lalu login kembali        Akun dan sesi tervalidasi              Menunggu     [ ] Lulus
                                                                                                          pengujian    [ ] Gagal
2    Redirect setelah login       Siswa login                      Siswa diarahkan ke Dashboard Siswa,    Menunggu     [ ] Lulus
     siswa                                                        bukan langsung ke soal                 pengujian    [ ] Gagal
3    Soal adaptif                 Akun SD, SMP, SMA/SMK            Soal sesuai jenjang                    Menunggu     [ ] Lulus
     membuka asesmen                                            pengujian    [ ] Gagal
4    Skor dan eskalasi            Simulasi tingkat Ringan,         Tindakan sesuai aturan                 Menunggu     [ ] Lulus
                                   Tinggi, Sangat Parah                                                  pengujian    [ ] Gagal
5    Penerima SD                  Siswa SD dengan penugasan        Hanya Guru BK berwenang dan Wali       Menunggu     [ ] Lulus
     guru aktif                   Kelas siswa dipilih              pengujian    [ ] Gagal
6    Penerima SMP dan             Siswa SMP/SMA/SMK dengan         Guru BK dan Wali Kelas kelas terkait   Menunggu     [ ] Lulus
     SMA/SMK                      penugasan aktif                  dipilih; tidak ada broadcast           pengujian    [ ] Gagal
7    Penugasan tidak valid        Guru tidak aktif atau            Sistem tidak menebak penerima dan      Menunggu     [ ] Lulus
                                   penugasan kosong               mencatat masalah                       pengujian    [ ] Gagal
8    Pengiriman WhatsApp          Notifikasi dengan penerima       Pesan terkirim dan status dicatat      Menunggu     [ ] Lulus
                                   valid                                                                 pengujian    [ ] Gagal
9    Privasi pesan                Memeriksa isi pesan              Tidak ada identitas/skor/rincian       Menunggu     [ ] Lulus
                                   sensitif siswa                 sensitif siswa                         pengujian    [ ] Gagal
10   Webhook                      Callback sent/delivered/         Callback tervalidasi dan tidak         Menunggu     [ ] Lulus
     read/failed                  diproses ganda                   pengujian    [ ] Gagal
11   Konfirmasi WhatsApp          Guru membalas format             Status Diterima tercatat dan           Menunggu     [ ] Lulus
                                   KONFIRMASI [KODE_REFERENSI]    tersinkron                             pengujian    [ ] Gagal
12   Konfirmasi dashboard         Guru mengonfirmasi melalui       Hak akses diverifikasi dan sumber      Menunggu     [ ] Lulus
                                   dashboard                      konfirmasi dicatat                     pengujian    [ ] Gagal
13   Sinkronisasi status          Konfirmasi dari salah satu       Status konsisten; penerimaan tidak     Menunggu     [ ] Lulus
                                   kanal                          otomatis menutup kasus                 pengujian    [ ] Gagal
14   Kegagalan dan retry          API timeout atau nomor tidak     Kegagalan tercatat dan retry           Menunggu     [ ] Lulus
                                   valid                          mengikuti kebijakan                    pengujian    [ ] Gagal
15   Keamanan RBAC                Guru mengakses kelas lain        Akses ditolak dan webhook tidak valid  Menunggu     [ ] Lulus
                                   atau webhook palsu             diabaikan                              pengujian    [ ] Gagal
16   Mode offline asesmen         Koneksi terputus saat asesmen    Jawaban tersimpan sementara dan        Menunggu     [ ] Lulus
                                                                 tersinkron saat online                 pengujian    [ ] Gagal
17   Cegah isi ganda              Siswa mencoba mengisi asesmen    Sistem menolak dan menampilkan pesan   Menunggu     [ ] Lulus
                                   yang sudah selesai pada        "Sudah selesai"                        pengujian    [ ] Gagal
                                   periode yang sama
18   Resume offline               Siswa keluar di tengah           Siswa melanjutkan dari soal terakhir,  Menunggu     [ ] Lulus
                                   pengerjaan lalu login kembali  bukan mulai ulang                      pengujian    [ ] Gagal
19   Akses di luar jadwal         Siswa mencoba mengakses          Sistem menolak dengan pesan yang       Menunggu     [ ] Lulus
                                   asesmen di luar jadwal         sesuai                                 pengujian    [ ] Gagal
20   Privasi API siswa            Siswa mencoba mengakses          Backend menolak respons dan mencatat   Menunggu     [ ] Lulus
     (DevTools/Network)           skor/kategori via DevTools       percobaan                              pengujian    [ ] Gagal
21   Halaman Selesai universal    Siswa menyelesaikan asesmen      Semua siswa melihat halaman yang       Menunggu     [ ] Lulus
                                   dengan berbagai tingkat        sama (teks netral), tidak ada          pengujian    [ ] Gagal
                                   hasil                          kebocoran hasil
22   Pojok Dukungan -             Siswa mengirim pesan ke guru     Pesan terkirim hanya ke guru yang      Menunggu     [ ] Lulus
     hak akses                    yang bukan kewenangannya       berwenang; lainnya ditolak             pengujian    [ ] Gagal
23   Pojok Dukungan -             Siswa/Guru mengirim pesan        Backend menolak pesan yang berisi      Menunggu     [ ] Lulus
     validasi isi pesan           berisi skor/label                data sensitif                          pengujian    [ ] Gagal
24   Riwayat siswa                Siswa membuka riwayat            Hanya tanggal dan status "Selesai"     Menunggu     [ ] Lulus
     tanpa nilai                  pengerjaan                     ditampilkan, tanpa angka/grafik        pengujian    [ ] Gagal
25   Audit log                    Guru membuka hasil siswa dan     Setiap aksi tercatat di audit log      Menunggu     [ ] Lulus
                                   mengirim pesan                                                        pengujian    [ ] Gagal
26   Satu nomor pusat WhatsApp    Notifikasi dari beberapa         Semua pesan memakai satu nomor         Menunggu     [ ] Lulus
                                  sekolah berbeda                  pengirim pusat                         pengujian    [ ] Gagal
27   Notifikasi Tinggi (GOWA)     Simulasi hasil tingkat Tinggi    Guru BK dan Wali Kelas terkait         Menunggu     [ ] Lulus
                                                                   menerima pesan pribadi                 pengujian    [ ] Gagal
28   Notifikasi Sangat Parah      Simulasi hasil tingkat Sangat    Notifikasi prioritas terkirim kepada   Menunggu     [ ] Lulus
     (GOWA)                       Parah                            kedua petugas                          pengujian    [ ] Gagal
29   Notifikasi Ringan (GOWA)     Simulasi hasil tingkat Ringan    Tidak ada WhatsApp kepada guru         Menunggu     [ ] Lulus
                                                                                                          pengujian    [ ] Gagal
30   Privasi isi pesan WhatsApp   Memeriksa pesan keluar dan       Tidak ada nama/NIS/tgl                 Menunggu     [ ] Lulus
                                  balasan otomatis                 lahir/skor/kategori/keparahan/rincian  pengujian    [ ] Gagal
                                                                   siswa; URL tanpa token
31   Format konfirmasi            Balasan format benar dan format  Hanya KONFIRMASI [KODE_REFERENSI]      Menunggu     [ ] Lulus
                                  salah                            yang valid diproses                    pengujian    [ ] Gagal
32   Validasi nomor penjawab      Konfirmasi dari nomor tidak      Ditolak tanpa mengungkap data siswa    Menunggu     [ ] Lulus
                                  terdaftar/bukan penerima         dan dicatat                            pengujian    [ ] Gagal
33   Sinkron konfirmasi dashboard Guru mengonfirmasi lewat         Status tersinkron dan WhatsApp tidak   Menunggu     [ ] Lulus
                                  dashboard                        membuat catatan baru                   pengujian    [ ] Gagal
34   Sinkron konfirmasi WhatsApp  Guru membalas KONFIRMASI di      Dashboard menampilkan status           Menunggu     [ ] Lulus
                                  WhatsApp                         Acknowledged yang sama                 pengujian    [ ] Gagal
35   Konfirmasi ganda             Guru mengonfirmasi dua kali /    Hanya satu catatan konfirmasi berlaku  Menunggu     [ ] Lulus
                                  lewat dua jalur                                                         pengujian    [ ] Gagal
36   Antrean persisten            Server restart saat ada antrean  Antrean bertahan dan dilanjutkan       Menunggu     [ ] Lulus
                                                                   worker                                 pengujian    [ ] Gagal
37   Jadwal retry                 Pengiriman gagal berulang        Retry mengikuti jadwal konfigurasi     Menunggu     [ ] Lulus
                                                                   (awal 1/5/15/30 menit)                 pengujian    [ ] Gagal
38   Persetujuan Admin Sistem     Batas retry tercapai             Retry berhenti; status menunggu        Menunggu     [ ] Lulus
                                                                   persetujuan Admin Sistem               pengujian    [ ] Gagal
39   Penolakan/penundaan Admin    Admin menolak atau menunda       Ditolak: tidak dikirim ulang;          Menunggu     [ ] Lulus
                                  pengiriman ulang                 ditunda: menunggu pemeriksaan          pengujian    [ ] Gagal
40   Hak akses pengelolaan GOWA   Admin Sekolah, Guru BK, Wali     Ditolak; hanya Admin Sistem            Menunggu     [ ] Lulus
                                  Kelas, Siswa mengakses menu      berwenang; percobaan dicatat           pengujian    [ ] Gagal
                                  GOWA
41   HMAC webhook GOWA            Signature tidak valid, replay,   Ditolak dan dicatat di audit log       Menunggu     [ ] Lulus
                                  atau payload rusak                                                      pengujian    [ ] Gagal
42   Status koneksi               Simulasi Connected,              Status dan peringatan Admin Sistem     Menunggu     [ ] Lulus
                                  Disconnected, Requires Re-login  sesuai kondisi                         pengujian    [ ] Gagal
43   Rekonsiliasi status          Status tidak pasti, guru sudah   Status diperiksa sebelum retry; retry  Menunggu     [ ] Lulus
                                  konfirmasi, atau webhook tidak   dibatalkan jika sudah dikonfirmasi     pengujian    [ ] Gagal
                                  berurutan
44   Audit persetujuan Admin      Admin mengambil keputusan retry  Identitas, waktu, tindakan, dan        Menunggu     [ ] Lulus
                                                                   alasan tercatat                        pengujian    [ ] Gagal
45   Prioritas antrean            Antrean berisi Sangat Parah dan  Sangat Parah diproses lebih dahulu;    Menunggu     [ ] Lulus
                                  Tinggi                           Ringan tidak masuk antrean             pengujian    [ ] Gagal
46   Isolasi kegagalan GOWA       GOWA dimatikan                   Asesmen, skor, eskalasi, dashboard     Menunggu     [ ] Lulus
                                                                   tetap berfungsi; notifikasi antre;     pengujian    [ ] Gagal
                                                                   Admin diberi peringatan
47   Pemulihan sesi               Sesi keluar dan perlu            QR hanya tersedia bagi Admin Sistem;   Menunggu     [ ] Lulus
                                  QR/pairing                       antrean diperiksa setelah pulih        pengujian    [ ] Gagal
48   Uji risiko GOWA pra-produksi Uji stabilitas sesi, reconnect,  Risiko terdokumentasi dan hasil uji    Menunggu     [ ] Lulus
                                  dan perilaku versi GOWA          memadai sebelum produksi               pengujian    [ ] Gagal

Daftar Bug / Perbaikan

  Masalah / Bug                               Penyebab    Tindakan Perbaikan    Status
  Belum ada temuan --- diisi saat pengujian   -           -                   -

================================================================================
H. Penyelesaian Proyek (Deployment & Finalization)
================================================================================

Pemeriksaan Akhir                    Keterangan                                  Status
Finalisasi kode                      Frontend, backend, environment, dan         [ ]
                                     database telah diperiksa; secret tidak
                                     tersimpan di repository.
Dokumentasi                          Dokumen teknis, panduan siswa/guru, dan    [ ]
                                     panduan konfigurasi GOWA serta pemulihan
                                     sesi (Admin Sistem) tersedia.
Deployment                           Aplikasi berjalan pada server lokal atau   [ ]
                                     cloud dan dapat diakses melalui browser;
                                     layanan GOWA berjalan terpisah dan hanya
                                     dijangkau backend.
Integrasi WhatsApp                   GOWA, nomor pusat, REST API, webhook, dan  [ ]
                                     status pengiriman telah diuji.
Antrean, retry, persetujuan          Antrean persisten, prioritas, retry,       [ ]
                                     rekonsiliasi, dan persetujuan Admin Sistem
                                     telah diuji.
Pemantauan dan pemulihan             Status koneksi, peringatan, dashboard      [ ]
                                     Admin Sistem, dan pemulihan sesi (QR hanya
                                     Admin Sistem) telah diuji.
Keamanan integrasi GOWA              HMAC-SHA256, proteksi replay, jaringan     [ ]
                                     privat, perlindungan
                                     session/QR/kredensial, dan audit log telah
                                     ditinjau.
Risiko GOWA                          Risiko integrasi tidak resmi telah         [ ]
                                     didokumentasikan dan diuji sebelum
                                     produksi.
Penugasan penerima                   Pemetaan Guru BK dan Wali Kelas seluruh     [ ]
                                     jenjang telah diverifikasi.
Keamanan dan privasi                 Hak akses, perlindungan data, persetujuan  [ ]
                                     penerima, webhook, dan isi pesan telah
                                     ditinjau.
Privasi API siswa                    Endpoint untuk role siswa telah             [ ]
                                     diverifikasi TIDAK mengembalikan skor,
                                     kategori, label, atau tingkat keparahan.
                                     Filtering di backend melalui Response DTO
                                     telah diuji.
Dashboard siswa                      Dashboard siswa berfungsi dengan 4 menu     [ ]
                                     (Beranda, Pojok Dukungan, Riwayat,
                                     Edukasi) dan halaman selesai universal.
Resume & cegah isi ganda             Sistem dapat melanjutkan asesmen yang       [ ]
                                     terputus dan mencegah pengisian ganda
                                     pada periode yang sama.
Evaluasi                             Asesmen, eskalasi, notifikasi, konfirmasi,  [ ]
                                     dashboard, Pojok Dukungan, dan penanganan
                                     kegagalan telah dievaluasi.
Pengembangan lanjutan                Fitur berikutnya ditentukan berdasarkan     [ ]
                                     evaluasi dan kebutuhan sekolah.

Hasil akhir proyek
  Aplikasi web deteksi dini dan penanganan perundungan lintas jenjang
  dengan dashboard siswa sebagai pusat asesmen, dukungan, dan edukasi,
  dashboard pemantauan untuk Guru BK dan Wali Kelas, serta notifikasi
  WhatsApp kepada Guru BK dan Wali Kelas yang bersangkutan.

Catatan evaluasi
  Hasil asesmen merupakan sinyal skrining, bukan diagnosis atau
  keputusan otomatis tentang siswa. Tindak lanjut dilakukan oleh petugas
  yang berwenang. Siswa tidak dapat melihat hasil asesmen mentah
  (skor/kategori/label); dukungan dan komunikasi dilakukan melalui
  Pojok Dukungan.

Rencana pengembangan berikutnya
  Penyempurnaan instrumen, analitik tren, ekspor laporan berkala,
  perluasan konten Edukasi & Bantuan, dan fitur berdasarkan evaluasi
  sekolah.

STATUS AKHIR PROYEK
[ ] Selesai
[ ] Selesai dengan catatan
[ ] Dilanjutkan ke versi berikutnya

================================================================================
I. Riwayat Perubahan (Change Log)
================================================================================

Versi    Tanggal             Ringkasan Perubahan
1.3.0    1 Desember 2026     Integrasi WhatsApp diubah dari Meta Cloud API
                             menjadi GOWA dengan satu nomor pusat. Menambah
                             antrean persisten MySQL, retry bertahap,
                             persetujuan Admin Sistem untuk pengiriman
                             ulang, pemantauan dan pemulihan koneksi,
                             konfirmasi WhatsApp format KONFIRMASI
                             [KODE_REFERENSI], keamanan HMAC-SHA256,
                             peran Admin Sistem, tabel dan modul baru,
                             serta pengujian dan checklist WhatsApp.
1.2.0    30 November 2026    Versi sebelumnya (integrasi WhatsApp Business
                             Platform --- Cloud API Meta).

Bagian yang dipertahankan tanpa perubahan pada versi 1.3.0:
  - Sistem asesmen psikometri mingguan SD, SMP, SMA/SMK, perhitungan skor
    di backend, kategori Netral/Korban/Pelaku, dan tingkat keparahan.
  - Hasil asesmen sebagai sinyal skrining, bukan diagnosis.
  - Aturan eskalasi 3 tingkat dan penentuan penerima (Guru BK dan Wali
    Kelas terkait, tanpa broadcast/grup).
  - Dashboard siswa (4 menu), Halaman Selesai universal, Pojok Dukungan,
    Riwayat tanpa nilai, serta Edukasi & Bantuan.
  - Aturan privasi API siswa dan pembatasan hak akses (RBAC).
  - Pemisahan status pengiriman, konfirmasi penerimaan, dan penyelesaian
    kasus.
  - Seluruh pengujian nomor 1--25 dan teknologi utama Vue.js, Node.js,
    Express.js, dan MySQL.

PROJECT DEVELOPMENT FRAMEWORK
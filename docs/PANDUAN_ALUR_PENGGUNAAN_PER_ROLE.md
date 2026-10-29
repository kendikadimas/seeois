# Panduan Alur dan Langkah-Langkah Penggunaan Fitur SEEOIS Per Role

Dokumen ini berisi panduan operasional dan alur langkah-langkah penggunaan fitur web SEEOIS (SEEO Information System) untuk setiap role pengurus dan anggota organisasi.

---

## 1. Pendahuluan & Cara Login

SEEOIS adalah platform manajemen organisasi dan unit bisnis berbasis web. Sistem ini digunakan untuk mengelola data operasional, keanggotaan, keuangan, produksi, hingga pemasaran.

### Langkah-Langkah Login ke Sistem:
1. Buka browser (seperti Google Chrome, Microsoft Edge, atau Mozilla Firefox).
2. Akses alamat web resmi SEEOIS di domain yang telah ditentukan.
3. Pada halaman utama login, klik tombol **Login dengan Google**.
4. Gunakan email akun Google organisasi Anda yang telah terdaftar.
5. Setelah berhasil diautentikasi, sistem akan mengarahkan Anda secara otomatis ke halaman Dashboard utama sesuai dengan hak akses role Anda.

> **Catatan Akses**: Jika akun Anda belum terdaftar atau mengalami kendala akses, silakan menghubungi HR Manager atau Ketua Umum (CEO).

---

## 2. Langkah Umum Penggunaan (Semua Staf)

Fitur berikut ini dapat diakses dan digunakan oleh seluruh role staf (Role 1 sampai Role 15):

### A. Mengakses Dashboard Utama
URL: `/seeo/staff/dashboard`

Langkah-langkah:
1. Masuk ke menu Dashboard setelah login.
2. Lihat billboard pengumuman terbaru di bagian atas carousel.
3. Masuk ke bagian postingan untuk membaca informasi internal organisasi.
4. Pada panel sebelah kanan, unduh dokumen resmi organisasi yang disematkan (seperti SK, SOP, atau AD/ART).

### B. Mengunggah Logbook Kegiatan Harian
URL: `/seeo/staff/profile` (Bagian Logbook)

Langkah-langkah:
1. Klik foto profil atau menu **Profil Saya** di bagian kanan atas.
2. Gulir layar ke bawah menuju seksi **Upload Logbook Harian**.
3. Pilih nama **Program Kerja** yang sesuai dengan kegiatan yang Anda laksanakan.
4. Masukkan **Judul Kegiatan** dan tentukan tanggal pelaksanaan.
5. Unggah foto bukti kegiatan (format JPG/PNG/WebP, maksimal 5MB).
6. Klik tombol **Simpan Logbook**.
7. Status logbook Anda akan tercatat sebagai **Pending** sampai divalidasi oleh Operational Officer (COO).

### C. Melakukan Pembayaran Iuran Wajib Pengurus (IWP)
URL: `/seeo/staff/profile` (Bagian Pembayaran IWP)

Langkah-langkah:
1. Buka menu **Profil Saya**.
2. Gulir layar ke bagian **Pembayaran IWP**.
3. Pilih **Bulan Pembayaran** yang ingin Anda selesaikan.
4. Transfer nominal iuran ke rekening resmi organisasi.
5. Unggah bukti transfer pada kolom yang tersedia.
6. Klik tombol **Kirim Bukti Pembayaran**.
7. Pembayaran Anda akan diperiksa dan divalidasi oleh PIC IWP.

### D. Memperbarui Profil & Kata Sandi
URL: `/seeo/staff/profile`

Langkah-langkah:
1. Buka menu **Profil Saya**.
2. Untuk memperbarui informasi diri: ubah nama, nomor telepon, alamat, atau unggah foto profil baru, lalu klik **Simpan Profil**.
3. Untuk mengganti kata sandi: masukkan kata sandi lama, masukkan kata sandi baru, ulangi kata sandi baru, lalu klik **Ganti Password**.

---

## 3. Role 1 — CEO (Ketua Umum)

Misi: Memimpin arah strategis organisasi, mengelola struktur kepengurusan, menetapkan program kerja, dan mengawasi seluruh aktivitas operasional serta bisnis.

### Langkah-Langkah Fitur CEO:

#### 1. Mengelola Periode Kepengurusan (Governance Year)
URL: `/seeo/staff/ceo/panel`
- Langkah 1: Buka menu **CEO Panel**.
- Langkah 2: Pada bagian **Governance Year**, klik tombol **Tambah Tahun Baru**.
- Langkah 3: Masukkan tahun kepengurusan yang baru (contoh: 2027).
- Langkah 4: Klik tombol aktifkan/toggle switch untuk menetapkan tahun tersebut sebagai periode aktif.
- Langkah 5: Sistem akan menyesuaikan data program kerja dan struktur dengan periode aktif tersebut.

#### 2. Menambahkan Billboard Pengumuman Dashboard
URL: `/seeo/staff/dashboard`
- Langkah 1: Masuk ke halaman **Dashboard**.
- Langkah 2: Klik tombol **+ Tambah Billboard**.
- Langkah 3: Unggah gambar pengumuman atau ketikkan teks pengumuman yang ingin disampaikan.
- Langkah 4: Klik **Simpan**. Banner pengumuman akan langsung tampil di halaman Dashboard seluruh pengurus.

#### 3. Mengelola Departemen & Program Kerja
URL: `/seeo/staff/structural`
- Langkah 1: Buka menu **Struktur Organisasi**.
- Langkah 2: Untuk menambah departemen baru, klik **+ Tambah Departemen**, masukkan nama departemen, lalu pilih Manajer Departemen.
- Langkah 3: Untuk menambah program kerja pada departemen, pilih departemen target, klik **+ Tambah Program Kerja**, isi nama program kerja, dan tentukan PIC (Person in Charge).
- Langkah 4: Klik **Simpan**.

#### 4. Mengelola Data Pegawai & Hak Akses Role
URL: `/seeo/staff/user`
- Langkah 1: Buka menu **Data Pegawai & Role**.
- Langkah 2: Untuk menambah staf baru, klik **+ Rekrut Staf**, isi nama, email Google, NIM, dan pilih Role awal.
- Langkah 3: Untuk mengubah role staf, cari nama staf pada daftar, klik tombol **Edit Role**, pilih role baru (misal: Promosi dari Staff ke HR Manager), lalu klik **Simpan**.
- Langkah 4: Untuk me-nonaktifkan akun staf yang sudah purna tugas, klik tombol **Nonaktifkan Akun**.

#### 5. Memantau Bisnis & Keuangan
URL: `/seeo/staff/blaterian/insight` dan `/seeo/staff/finance`
- Langkah 1: Buka menu **Business Insight** untuk memantau grafik statistik omzet, produk terlaris, dan tren penjualan stand bisnis.
- Langkah 2: Buka menu **Buku Kas** untuk melihat laporan cashflow masuk dan keluar secara rinci.

---

## 4. Role 2 — Financial Officer (Bendahara)

Misi: Memegang kendali atas keuangan organisasi, memvalidasi bukti transaksi pengeluaran, mencairkan dana program kerja, serta mengelola iuran dan payroll.

### Langkah-Langkah Fitur Bendahara:

#### 1. Memvalidasi Kuitansi & Pengeluaran Program Kerja
URL: `/seeo/staff/finance/pending-docs`
- Langkah 1: Buka menu **Pending Validation**.
- Langkah 2: Pilih tab **Expense Items** untuk melihat pengajuan nota belanja dari PIC program kerja.
- Langkah 3: Klik ikon pratinjau untuk memeriksa foto nota atau kuitansi pembayaran.
- Langkah 4: Bandingkan nominal yang diajukan dengan nominal yang tertera pada nota.
- Langkah 5: Jika sesuai, klik **Setujui (Validasi)**. Saldo anggaran program kerja akan otomatis terpotong. Jika tidak sesuai, klik **Tolak** dan berikan catatan alasan penolakan.

#### 2. Mencatat Transaksi Kas Masuk & Kas Keluar
URL: `/seeo/staff/finance`
- Langkah 1: Masuk ke halaman **Buku Kas**.
- Langkah 2: Pilih tab **Kas Masuk** atau **Kas Keluar**.
- Langkah 3: Klik tombol **+ Tambah Transaksi**.
- Langkah 4: Isi deskripsi transaksi, pilih kategori, masukkan nominal dana, dan unggah foto struk/bukti transfer.
- Langkah 5: Klik **Simpan**. Saldo kas utama organisasi akan diperbarui secara otomatis.

#### 3. Mengatur Konfigurasi Iuran & Payroll Staf
URL: `/seeo/staff/finance_feature`
- Langkah 1: Buka menu **Iuran & Payroll**.
- Langkah 2: Pada seksi Konfigurasi IWP, tentukan nominal kewajiban iuran bulanan per anggota dan tentukan bulan aktif.
- Langkah 3: Pada seksi Payroll, atur tingkat remunerasi untuk posisi pengurus tertentu.
- Langkah 4: Klik **Proses Penggajian Batch** untuk memunculkan rincian pencairan ke akun masing-masing pengurus.

---

## 5. Role 3 — Operational Officer (COO)

Misi: Mengawasi operasional harian, memvalidasi logbook kegiatan seluruh pengurus, mengelola unit bisnis makanan (Blaterian Foods), serta menyetorkan saldo unit usaha ke kas pusat.

### Langkah-Langkah Fitur COO:

#### 1. Memvalidasi Logbook Harian Staf
URL: `/seeo/staff/operating/panel`
- Langkah 1: Masuk ke halaman **Operating Panel**.
- Langkah 2: Gunakan kolom pencarian atau filter status untuk menampilkan daftar logbook yang berstatus **Pending**.
- Langkah 3: Periksa judul kegiatan, tanggal, dan foto bukti yang diunggah oleh staf.
- Langkah 4: Jika kegiatan valid dan sesuai, klik tombol **Validasi Logbook**.
- Langkah 5: Status logbook staf akan berubah menjadi **Tervalidasi** dan tercatat dalam poin keaktifan staf.

#### 2. Mengelola Stand Makanan & Tugas Staf
URL: `/seeo/staff/blaterian/foods/stand`
- Langkah 1: Buka menu **Manajemen Stand**.
- Langkah 2: Klik pada nama stand makanan yang ingin dikelola.
- Langkah 3: Untuk menugaskan staf kasir atau tim produksi, pilih nama pengurus dari menu drop-down petugas stand, lalu klik **Simpan Tugas**.
- Langkah 4: Untuk memvalidasi nota belanja bahan baku stand, buka tab **Belanja Bahan**, periksa nota, dan klik **Validasi Nota Belanja**.
- Langkah 5: Untuk mengunci harga menu agar tidak diubah oleh kasir, aktifkan tombol **Lock Menu Price**.

#### 3. Penarikan Saldo Stand ke Kas Pusat
URL: `/seeo/staff/blaterian/foods/balance`
- Langkah 1: Masuk ke menu **Saldo Stand Makanan**.
- Langkah 2: Pastikan seluruh transaksi dan nota belanja hari tersebut telah tervalidasi.
- Langkah 3: Periksa saldo bersih yang mengendap di akun stand.
- Langkah 4: Klik tombol **Tarik Saldo Stand**. Saldo akan dipindahkan secara resmi ke kas utama organisasi.

---

## 6. Role 4 — Staff Member (Anggota Umum)

Misi: Menjalankan tugas operasional sesuai penempatan departemen, mengunggah laporan logbook harian, dan membayarkan iuran tepat waktu.

### Langkah-Langkah Fitur Staff Member:

#### 1. Melihat Agenda & Tim Departemen
URL: `/seeo/staff/structural`
- Langkah 1: Buka menu **Struktur Organisasi**.
- Langkah 2: Pilih departemen Anda untuk melihat susunan manajer, rekan sejawat, dan daftar program kerja yang sedang berjalan.

#### 2. Pelaksanaan Routine Harian Staf
- Langkah 1: Buka Dashboard (`/seeo/staff/dashboard`) untuk mengecek pengumuman atau tugas baru dari pimpinan.
- Langkah 2: Setelah selesai melaksanakan tugas, buka menu Profil (`/seeo/staff/profile`) dan unggah Logbook Harian.
- Langkah 3: Setiap awal bulan, lakukan Pembayaran IWP via menu Profil dan unggah foto resi transfer.

---

## 7. Role 5 — Intern / Peserta Magang

Misi: Mengikuti rangkaian program magang, mengerjakan penugasan proyek, mengisi laporan harian magang, dan mengunduh sertifikat kelulusan.

### Langkah-Langkah Fitur Intern:

#### 1. Mengisi Logbook Harian Magang
URL: `/seeo/staff/profile`
- Langkah 1: Masuk ke menu **Profil Saya**.
- Langkah 2: Buka bagian **Upload Logbook**.
- Langkah 3: Pilih program magang atau divisi penugasan Anda.
- Langkah 4: Tulis ringkasan tugas yang telah dikerjakan dan unggah tangkapan layar/foto hasil kerja.
- Langkah 5: Klik **Simpan**.

#### 2. Mengunduh E-Sertifikat Kelulusan Magang
URL: `/seeo/internship/certificates`
- Langkah 1: Setelah periode magang dinyatakan selesai, buka menu **Sertifikat Magang**.
- Langkah 2: Periksa daftar sertifikat yang diterbitkan atas nama Anda.
- Langkah 3: Klik tombol **Unduh Sertifikat PDF**.
- Langkah 4: File sertifikat dalam format PDF akan tersimpan otomatis di perangkat Anda.

---

## 8. Role 6 — HR Manager (Kepala SDM)

Misi: Mengelola alur rekrutmen anggota dan magang, mereview berkas pendaftaran, menerbitkan sertifikat magang, serta memantau keanggotaan.

### Langkah-Langkah Fitur HR Manager:

#### 1. Mereview Pendaftaran & Lamaran Magang
URL: `/seeo/staff/internship`
- Langkah 1: Buka menu **Pendaftaran Magang**.
- Langkah 2: Klik pada nama pendaftar magang untuk melihat rincian data (Nama, NIM, Program Studi, Pilihan Divisi).
- Langkah 3: Klik tautan berkas untuk mengunduh dan memeriksa dokumen KRS / CV pendaftar.
- Langkah 4: Tentukan status kelulusan berkas dengan menekan tombol **Terima**, **Panggil Wawancara**, atau **Tolak**.

#### 2. Menerbitkan & Mengunggah Sertifikat Magang
URL: `/seeo/staff/internship/certificates/manage`
- Langkah 1: Masuk ke menu **Kelola Sertifikat Magang**.
- Langkah 2: Klik tombol **+ Upload Sertifikat Baru**.
- Langkah 3: Pilih nama peserta magang dari daftar drop-down.
- Langkah 4: Unggah file sertifikat dalam format PDF (ukuran maksimal 20MB).
- Langkah 5: Klik **Simpan & Terbitkan**. Sertifikat secara otomatis tampil di akun peserta magang yang bersangkutan.

#### 3. Memantau Ulang Tahun Staf
URL: `/seeo/staff/hr/birthdays`
- Langkah 1: Masuk ke halaman **Ulang Tahun Staf**.
- Langkah 2: Lihat daftar pengurus yang berulang tahun pada bulan berjalan.
- Langkah 3: Tandai staf yang telah diberikan kartu ucapan atau apresiasi.

#### 4. Pengelolaan Keanggotaan Pegawai
URL: `/seeo/staff/user`
- Langkah 1: Buka menu **Data Pegawai**.
- Langkah 2: Lakukan pendaftaran pengurus baru atau perbarui status keaktifan pengurus.

---

## 9. Role 8 — Sekretaris / Arsip Dokumen

Misi: Mengelola arsip regulasi organisasi, menyematkan dokumen penting di dashboard pengurus, serta mengorganisir berkas SOP dan SK.

### Langkah-Langkah Fitur Sekretaris:

#### 1. Menyematkan Dokumen Regulasi (Pinned Documents)
URL: `/seeo/staff/pinned-docs`
- Langkah 1: Masuk ke menu **Pinned Documents**.
- Langkah 2: Klik tombol **+ Tambah Dokumen**.
- Langkah 3: Ketikkan judul dokumen (misalnya: "SK Kepengurusan SEEO 2026" atau "SOP Penggunaan Inventaris").
- Langkah 4: Unggah file berkas dalam format PDF atau DOCX (maksimal 5MB).
- Langkah 5: Klik **Simpan & Sematkan**.
- Langkah 6: Dokumen akan otomatis tampil di widget Pinned Docs pada Dashboard seluruh anggota.

#### 2. Mengelola Lampiran Dashboard
URL: `/seeo/staff/dashboard`
- Langkah 1: Masuk ke menu **Dashboard**.
- Langkah 2: Pada bagian lampiran berkas, klik **+ Tambah Lampiran**.
- Langkah 3: Masukkan nama berkas dan tautan/file lampiran, lalu klik **Simpan**.

---

## 10. Role 9 — Marketing & Medinfo

Misi: Mengelola konten media sosial dan website profil publik, merilis berita kegiatan, serta mengelola pendaftaran event/seminar.

### Langkah-Langkah Fitur Marketing:

#### 1. Mengedit Konten Website Publik (CMS)
URL: `/seeo/staff/marketing/cms`
- Langkah 1: Buka menu **Marketing CMS**.
- Langkah 2: Pilih halaman yang ingin disunting (misal: Halaman Beranda, Tentang Kami, atau Kontak).
- Langkah 3: Ubah teks deskripsi, ganti gambar spanduk utama, atau perbarui galeri foto.
- Langkah 4: Klik tombol **Publikasikan Perubahan**.

#### 2. Mempublikasikan Berita Kegiatan
URL: `/seeo/staff/marketing/activities`
- Langkah 1: Buka menu **Berita & Aktivitas**.
- Langkah 2: Klik tombol **+ Tambah Berita Baru**.
- Langkah 3: Isi Judul Artikel, tanggal kegiatan, dan tuliskan isi liputan berita.
- Langkah 4: Unggah gambar sampul/banner artikel.
- Langkah 5: Klik **Terbitkan**. Berita akan langsung tayang di portal website publik SEEO.

#### 3. Membuat & Mengelola Pendaftaran Seminar
URL: `/seeo/staff/seminar/registrations`
- Langkah 1: Masuk ke menu **Registrasi Seminar**.
- Langkah 2: Klik **+ Buat Event Seminar Baru**, masukkan nama acara, tanggal pelaksanaan, dan deskripsi acara.
- Langkah 3: Aktifkan tombol **Buka Pendaftaran** untuk mempublikasikan form pendaftaran ke publik.
- Langkah 4: Untuk melihat daftar peserta yang sudah mendaftar, klik pada nama event.
- Langkah 5: Klik tombol **Export Data Peserta** untuk mengunduh daftar peserta dalam format berkas Excel (.xlsx).

---

## 11. Role 10 — Sales Distribution (Kasir POS)

Misi: Melayani transaksi penjualan produk makanan/merchandise secara langsung di stand, mencatat metode pembayaran, serta menandai status pesanan.

### Langkah-Langkah Fitur Kasir:

#### 1. Membuka dan Melayani Kasir POS (Point of Sale)
URL: `/seeo/staff/blaterian/foods/stand` -> Pilih Stand -> POS Kasir
- Langkah 1: Buka menu **Stand Makanan**, lalu pilih stand tempat Anda bertugas.
- Langkah 2: Klik tombol **Buka Kasir POS**.
- Langkah 3: Saat pelanggan memesan, klik pada daftar item menu yang dipilih.
- Langkah 4: Tentukan jumlah porsi dan pilih jenis pesanan (Makan di Tempat / Dibawa Pulang / Pengantaran).
- Langkah 5: Pilih metode pembayaran yang digunakan pelanggan (Cash / QRIS / Transfer).
- Langkah 6: Masukkan jumlah uang tunai yang diterima (apabila pembayaran tunai) untuk menghitung kembalian.
- Langkah 7: Klik tombol **Selesaikan Transaksi**.
- Langkah 8: Stok produk akan otomatis berkurang secara real-time.

#### 2. Menandai Status Pengantaran Pesanan (Sales Distribution)
URL: `/seeo/staff/sales-distribution`
- Langkah 1: Buka menu **Sales Distribution**.
- Langkah 2: Lihat daftar pesanan yang berstatus **Dalam Proses Pengantaran**.
- Langkah 3: Setelah pesanan diserahkan kepada pembeli, klik tombol **Tanda Terantar / Selesai**.

---

## 12. Role 11 — Production Team (Tim Produksi)

Misi: Memastikan ketersediaan porsi makanan/minuman di stand, mengontrol status publish menu, serta menginput resep dan komponen biaya bahan baku.

### Langkah-Langkah Fitur Tim Produksi:

#### 1. Memperbarui Stok Porsi Menu Makanan
URL: `/seeo/staff/production/panel`
- Langkah 1: Masuk ke menu **Production Panel**.
- Langkah 2: Pilih stand yang sedang beroperasi.
- Langkah 3: Cari nama menu yang baru selesai dimasak/diproduksi.
- Langkah 4: Masukkan jumlah stok porsi baru pada kolom penambahan stok.
- Langkah 5: Klik **Update Stok**. Stok di kasir POS akan bertambah secara otomatis.

#### 2. Mengatur Status Publish / Unpublish Menu
URL: `/seeo/staff/production/panel`
- Langkah 1: Buka **Production Panel**.
- Langkah 2: Jika stok menu habis atau bahan baku kosong, geser sakelar/toggle **Publish Menu** menjadi **Nonaktif (OFF)**. Menu tersebut akan disembunyikan dari tampilan kasir.
- Langkah 3: Jika porsi menu sudah kembali siap dijual, geser sakelar menjadi **Aktif (ON)**.

#### 3. Menambahkan Komponen Resep & Bahan Baku
URL: `/seeo/staff/sales-distribution` (Menu Resep)
- Langkah 1: Buka menu **Resep & Menu Board**.
- Langkah 2: Pilih menu target yang akan diatur resepnya.
- Langkah 3: Klik **+ Tambah Komponen Resep**.
- Langkah 4: Pilih nama bahan baku dari daftar belanja, tentukan takaran porsi (contoh: 50 gram atau 10 ml), lalu klik **Simpan Resep**.
- Langkah 5: Sistem akan menghitung HPP (Harga Pokok Penjualan) per porsi secara otomatis.

---

## 13. Role 12 — Public Relations (PR)

Alur kerja dan penggunaan fitur untuk Role 12 (Public Relations) sama persis dengan **Role 9 (Marketing & Medinfo)**. 

Ringkasan Alur:
1. Pengelolaan Konten Website via `/seeo/staff/marketing/cms`.
2. Publikasi Liputan Berita Kegiatan via `/seeo/staff/marketing/activities`.
3. Mengelola Registrasi Seminar & Event via `/seeo/staff/seminar/registrations`.

---

## 14. Role 13 — IWP PIC (PIC Iuran Pengurus)

Misi: Memeriksa dan memverifikasi bukti pembayaran Iuran Wajib Pengurus (IWP) yang diunggah oleh seluruh pengurus organisasi.

### Langkah-Langkah Fitur PIC IWP:

#### Memvalidasi Pembayaran IWP Staf
URL: `/seeo/staff/iwp/receipts`
- Langkah 1: Masuk ke menu **Validasi IWP**.
- Langkah 2: Periksa daftar unggahan bukti pembayaran yang berstatus **Pending**.
- Langkah 3: Klik ikon mata pratinjau untuk melihat foto resi transfer.
- Langkah 4: Pastikan tanggal transfer, nama pengirim, serta nominal pembayaran telah sesuai dengan tagihan bulan yang dipilih.
- Langkah 5: Jika bukti transfer valid, klik tombol **Centang Hijau (Validasi)**. Status pembayaran staf tersebut akan berubah menjadi **LUNAS**.
- Langkah 6: Jika bukti transfer tidak valid atau nominal kurang, klik tombol **Silang Merah (Tolak)** dan berikan alasan penolakan.

---

## 15. Role 15 — Intern PIC (Pembimbing Magang)

Alur kerja dan penggunaan fitur untuk Role 15 (Intern PIC) sama persis dengan **Role 6 (HR Manager)** dalam ranah pengelolaan magang.

Ringkasan Alur:
1. Peninjauan & Keputusan Pendaftaran Magang via `/seeo/staff/internship`.
2. Penerbitan Sertifikat Magang PDF via `/seeo/staff/internship/certificates/manage`.
3. Pengelolaan Data Anggota & Ulang Tahun Staf via `/seeo/staff/hr/birthdays` & `/seeo/staff/user`.

---

## 16. Role 100 — Marketing Administrator

Alur kerja Role 100 sama dengan **Role 9 (Marketing & Medinfo)** dengan tambahan hak akses membaca struktur kepengurusan publik.

---

## 17. Ringkasan Akses Fitur Utama Per Role Pengguna

Berikut adalah daftar rincian cakupan fitur yang dibuka untuk setiap role:

- **CEO (Role 1)**: Memiliki akses ke Dashboard, Profil, CEO Panel, Struktur Organisasi, Data Pegawai & Role, Billboard Dashboard, Pinned Documents, Buku Kas, dan Business Insight.
- **Financial Officer (Role 2)**: Memiliki akses ke Dashboard, Profil, Pending Validation (Pengeluaran), Buku Kas (Cashflow), serta Konfigurasi Iuran & Payroll.
- **Operational Officer / COO (Role 3)**: Memiliki akses ke Dashboard, Profil, Operating Panel (Validasi Logbook Staf), Manajemen Stand Makanan, Penarikan Saldo Stand, dan Business Insight.
- **Staff Member (Role 4)**: Memiliki akses ke Dashboard, Profil (Upload Logbook Harian & Pembayaran IWP), dan Struktur Organisasi.
- **Intern / Peserta Magang (Role 5)**: Memiliki akses ke Dashboard, Profil (Upload Logbook Magang Harian), Struktur Departemen Penugasan, dan Sertifikat Magang (Unduh PDF).
- **HR Manager (Role 6)**: Memiliki akses ke Dashboard, Profil, Pendaftaran Magang (Review Berkas), Kelola Sertifikat Magang, Ulang Tahun Staf, dan Data Pegawai.
- **Sekretaris (Role 8)**: Memiliki akses ke Dashboard, Profil, Pinned Documents (Sematkan SK/SOP), dan Lampiran Dashboard.
- **Marketing & Medinfo (Role 9)**: Memiliki akses ke Dashboard, Profil, Marketing CMS, Struktur Web Publik, Berita & Aktivitas, dan Registrasi Seminar.
- **Sales Distribution / Kasir (Role 10)**: Memiliki akses ke Dashboard, Profil, POS Kasir Stand, Sales Distribution (Status Delivery), dan Business Insight.
- **Production Team (Role 11)**: Memiliki akses ke Dashboard, Profil, Production Panel (Stok & Status Publish Menu), serta Resep & Menu Board.
- **Public Relations (Role 12)**: Memiliki akses ke Dashboard, Profil, Marketing CMS, Berita & Aktivitas, dan Registrasi Seminar.
- **IWP PIC (Role 13)**: Memiliki akses ke Dashboard, Profil, dan Validasi Pembayaran IWP.
- **Intern PIC (Role 15)**: Memiliki akses ke Dashboard, Profil, Pendaftaran Magang, Kelola Sertifikat Magang, dan Ulang Tahun Staf.
- **Marketing Administrator (Role 100)**: Memiliki akses ke Dashboard, Profil, Marketing CMS, Berita & Aktivitas, dan Struktur Organisasi.
- **Super Admin (Role 99)**: Memiliki hak akses penuh ke seluruh fitur dan modul tanpa batasan.

---

## 18. Tanya Jawab (FAQ) & Penanganan Kendala

### 1. Mengapa saya tidak bisa login ke dalam sistem?
Jawab: Pastikan Anda memilih tombol "Login dengan Google" dan menggunakan alamat email organisasi yang sudah didaftarkan oleh HR Manager atau CEO.

### 2. Mengapa muncul peringatan error 403 (Akses Ditolak / Forbidden)?
Jawab: Peringatan ini terjadi karena akun Anda tidak memiliki hak akses role yang sesuai untuk membuka halaman tersebut. Silakan hubungi CEO atau HR Manager untuk penyesuaian role akun Anda.

### 3. Mengapa status logbook saya masih berstatus Pending?
Jawab: Logbook harian yang baru diunggah memerlukan proses verifikasi oleh Operational Officer (COO). Silakan tunggu atau hubungi COO departemen Anda.

### 4. Mengapa file foto atau PDF gagal diunggah?
Jawab: Pastikan ukuran file gambar tidak melebihi 5MB dan berkas PDF sertifikat tidak melebihi 20MB. Format gambar yang didukung adalah JPG, PNG, atau WebP.

### 5. Mengapa sertifikat magang belum muncul di halaman sertifikat saya?
Jawab: Sertifikat baru tampil setelah diterbitkan dan diunggah oleh HR Manager (Role 6) atau Intern PIC (Role 15).

### 6. Mengapa menu makanan di stand tidak muncul saat kasir POS dibuka?
Jawab: Pastikan tim produksi (Role 11) telah mengubah status menu menjadi Published (Aktif) dan jumlah stok menu lebih dari nol.

---

> **Dokumen Panduan Operasional Sistem Informasi SEEO (SEEOIS)**  
> *Dibuat untuk panduan pengguna dan distribusi internal per role pengurus.*

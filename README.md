# SIMOBILE - Aplikasi Kasir Toko Makmur Jaya
> **Project Ujian Akhir Semester (UAS)** — Mata Kuliah **Hybrid Mobile Programming (HMP)**

---

## 1. Tentang Aplikasi

### Apa itu SIMOBILE?
**SIMOBILE** adalah aplikasi kasir (*Point of Sale*) dan manajemen inventori multi-cabang berbasis **Progressive Web App (PWA)** yang dikembangkan menggunakan **Ionic Angular** dan TypeScript, serta terintegrasi dengan backend **PHP & MySQL**. Aplikasi ini dirancang dengan arsitektur *hybrid online-offline* sehingga tetap dapat menampilkan katalog produk, detail transaksi, dan peta cabang secara luring menggunakan **IndexedDB (`Dexie.js`)** dan **Service Worker**, serta melakukan sinkronisasi otomatis ketika koneksi internet kembali tersedia.

### Mengapa Dibuat?
Aplikasi ini dibangun untuk membantu **Bu Marni**, pemilik usaha kelontong *"Toko Makmur Jaya"* yang memiliki beberapa cabang toko, dalam mengatasi kendala operasional sehari-hari:
- Pencatatan buku kas manual yang rentan hilang atau salah hitung.
- Kesulitan memantau sisa stok barang secara terpisah di setiap cabang (*Tenggilis, Trawas, Ngagel*).
- Sering lupa pembaruan harga beli dan harga jual produk.
- Kesulitan memantau produk terlaris dan rekap penjualan harian maupun bulanan.
- Keterbatasan sinyal internet di lokasi toko yang tidak stabil (*offline resilience*).

Dengan SIMOBILE, seluruh proses pencatatan katalog multi-cabang, transaksi kasir, unggah foto produk dari kamera, pemantauan lokasi cabang, perhitungan omzet, dan laporan penjualan dapat dilakukan langsung dari perangkat mobile maupun browser dengan cepat, akurat, dan tetap tangguh saat koneksi terputus.

---

## 2. Fitur yang Berhasil Diimplementasikan
Berikut adalah daftar fitur lengkap yang telah dikembangkan sesuai dengan ketentuan teknis **UTS** dan **UAS**:

1. **Struktur Navigasi Tab & Side Drawer**:
   - 4 Navigasi Tab Utama di bagian bawah: **Dashboard**, **Produk**, **Transaksi**, dan **Profil**.
   - Side Menu (Drawer) geser dari samping untuk menu sekunder: **Peta Cabang**, **Pengaturan**, **Tentang Aplikasi**, dan **Logout**.
2. **Autentikasi Database & Manajemen Sesi**:
   - Validasi login langsung ke tabel `master_user` di database MySQL melalui endpoint PHP (`login.php`).
   - Persistensi sesi login (`app_username`, `app_fullname`) menggunakan `localStorage` dan pengalihan otomatis ke halaman `/offline` apabila aplikasi dibuka dalam kondisi luring tanpa sesi aktif.
3. **Dashboard Real-Time Multi-Cabang**:
   - Filter data ringkasan per cabang maupun gabungan seluruh cabang.
   - Ringkasan statistik jumlah total produk terdaftar, total nominal transaksi penjualan hari ini, dan kartu produk terlaris hari ini lengkap dengan foto, nama, dan unit terjual.
   - Menggunakan *String Interpolation Binding* dan *Angular Pipes* (`number`).
4. **Manajemen Produk & Stok Multi-Cabang (CRUD + Kamera)**:
   - Pencarian instan menggunakan *Two-Way Data Binding* (`ngModel`) dan filter kategori (*Sembako, Makanan, Minuman, Perlengkapan*) serta filter cabang.
   - Operasi **Tambah**, **Lihat Detail**, **Edit** (master produk & stok spesifik cabang), dan **Hapus Produk** (dilengkapi validasi integritas agar produk yang sudah memiliki riwayat transaksi tidak terhapus).
   - Dukungan pengambilan foto langsung menggunakan kamera perangkat (`@capacitor/camera`) maupun input URL gambar, dengan unggah foto Base64 ke server (`upload_image.php`) dan penanganan error apabila izin akses kamera ditolak oleh browser.
5. **Keranjang Kasir & Checkout Terintegrasi Database**:
   - Penyimpanan sementara item keranjang pada `localStorage` (`app_keranjang`) lengkap dengan validasi batas stok maksimal dan konsistensi asal cabang.
   - Penomoran nota otomatis berbasis urutan transaksi harian cabang (`TMJ<Cabang><DDMMYYYY><Urutan>`).
   - Proses checkout otomatis menyimpan header transaksi, menyimpan detail item transaksi, mengurangi stok cabang secara aman, dan mengakumulasi jumlah produk terjual.
6. **Riwayat Transaksi & Rekap Penjualan (Nested JSON)**:
   - Tab **Transaksi**: Menampilkan riwayat nota terkelompok per bulan dan tahun beserta filter cabang.
   - Tab **Produk**: Menampilkan rekap kuantitas penjualan per produk berdasarkan filter bulan, tahun, dan cabang.
   - Halaman **Detail Nota**: Mengonsumsi endpoint **Nested JSON** (`get_transaksi_by_nota.php`) yang mengembalikan objek transaksi beserta array bersarang `list_produk`.
7. **Peta Lokasi Cabang Interaktif (`Leaflet`)**:
   - Menampilkan seluruh lokasi cabang *Toko Makmur Jaya* pada peta **OpenStreetMap** menggunakan `Leaflet` dengan custom marker dan *popup* informasi alamat serta jam operasional.
   - Daftar cabang interaktif yang mengarahkan fokus peta (`flyTo`) dan membuka *popup* cabang saat dipilih.
8. **Ketahanan Offline (`Dexie.js` IndexedDB) & Progressive Web App (PWA)**:
   - Caching otomatis daftar produk per cabang, daftar toko, riwayat transaksi, dan detail nota ke **IndexedDB** menggunakan `Dexieservice`.
   - Mekanisme sinkronisasi otomatis berkala (`interval`) pada halaman produk ketika perangkat kembali daring (*online*).
   - Halaman fallback khusus (`/offline`) saat koneksi terputus, konfigurasi `manifest.webmanifest`, ikon aplikasi multi-ukuran, serta registrasi `ngsw-worker.js` (`@angular/service-worker`).
9. **Kustomisasi Tema, Dark Mode & Animasi**:
   - Custom styling palet warna toko pada `src/theme/variables.scss` dan toggle **Mode Gelap / Mode Terang** yang tersimpan di `localStorage`.
   - Animasi transisi pada *Splash Screen* dan efek animasi *bouncing* pada *Floating Cart Badge* menggunakan `AnimationController`.
10. **Arsitektur Angular Service Modular**:
    - [Auth Service](src/app/auth.ts) — Autentikasi server (`login.php`), manajemen sesi `localStorage`, dan deteksi status jaringan (`online`/`offline`).
    - [Produk Service](src/app/produk.service.ts) — Operasi CRUD master produk, stok per cabang, daftar toko, dan unggah foto kamera.
    - [Transaksi Service](src/app/transaksi.service.ts) — Riwayat transaksi Nested JSON, pembuatan nota baru, detail item transaksi, update total terjual, dan rekap penjualan.
    - [Keranjang Service](src/app/keranjang.service.ts) — Pengelolaan keranjang belanja persisten di `localStorage`, kuantitas, dan kalkulasi total.
    - [Dexie Service](src/app/dexieservice.ts) — Pengelolaan penyimpanan cache lokal pada IndexedDB (`SimobileDB`) untuk mode offline.

---

## 3. Arsitektur Backend & Dokumentasi Endpoint API

### A. Lokasi File Backend & Koneksi Database
Seluruh file backend ditulis menggunakan **PHP (MySQLi Prepared Statements)** dan diletakkan pada direktori server:
- **Base URL API**: `https://ubaya.fun/hybrid/160424019/simobile/`
- **Direktori Gambar Kamera**: `https://ubaya.fun/hybrid/160424019/simobile/images/`
- **File Koneksi Utama**: `koneksi.php` (di-`include` oleh seluruh 18 file endpoint lainnya untuk mengatur header CORS `Access-Control-Allow-Origin: *` dan koneksi database MySQL).

### B. Daftar Lengkap Endpoint API (19 File Aktif)

#### 1. Koneksi & Autentikasi
| File Endpoint | Method | Parameter Input (`$_POST`) | Response Return (JSON) | Digunakan Pada |
|---|---|---|---|---|
| `koneksi.php` | - | - | Koneksi objek `$conn` (`mysqli`) & header CORS | Di-include oleh seluruh file endpoint PHP |
| `login.php` | `POST` | `username` (string), `password` (string) | Sukses: `{"result":"success","data":{id,username,password,fullname}}`<br>Gagal: `{"result":"error","message":"Username dan Password tidak sesuai"}` | `Auth.doLogin()` $\rightarrow$ `AppComponent` (Form Login) |

#### 2. Manajemen Produk, Stok Cabang & Toko (`ProdukService`)
| File Endpoint | Method | Parameter Input | Response Return (JSON) | Digunakan Pada |
|---|---|---|---|---|
| `produk_list.php` | `POST` | `toko_id` (int) | Array objek `[{id, nama, kategori, harga_beli, harga_jual, url, stok, terjual, toko_id}, ...]` atau `{"result":"error","message":"data tidak ditemukan"}` | `ProdukService.produkList()` $\rightarrow$ `HomePage`, `ListProdukPage` |
| `toko_list.php` | `GET` | - | Array objek `[{id, nama, alamat, latitude, longitude, jam_buka, jam_tutup}, ...]` atau `{"result":"error","message":"data tidak ditemukan"}` | `ProdukService.tokoList()` $\rightarrow$ `HomePage`, `ListProdukPage`, `TransaksiPage`, `PetaCabangPage` |
| `get_produk_by_id.php` | `POST` | `produk_id` (int), `toko_id` (int) | Array 1 objek `[{id, nama, kategori, harga_beli, harga_jual, url, stok, terjual}]` atau `{"result":"error","message":"data tidak ditemukan"}` | `ProdukService.getProdukById()` $\rightarrow$ `DetailProdukPage`, `EditProdukPage` |
| `get_toko_by_id.php` | `POST` | `toko_id` (int) | Array 1 objek `[{id, nama, alamat, latitude, longitude, jam_buka, jam_tutup}]` atau `{"result":"error","message":"data tidak ditemukan"}` | `ProdukService.getTokoById()` $\rightarrow$ `DetailProdukPage`, `EditProdukPage`, `DetailTransaksiPage` |
| `tambah_produk.php` | `POST` | `nama` (string), `kategori` (string), `harga_beli` (double), `harga_jual` (double), `url` (string) | Sukses: `{"result":"success"}` *(otomatis membuat baris stok `0` di `stok_produk_toko` untuk semua cabang)*<br>Gagal: `{"result":"error","message":"..."}` | `ProdukService.tambahProduk()` $\rightarrow$ `TambahProdukPage` |
| `edit_produk.php` | `POST` | `produk_id` (int), `nama` (string), `kategori` (string), `harga_beli` (double), `harga_jual` (double), `url` (string) | `{"result":"success"}` atau `{"result":"error","message":"Gagal simpan data"}` | `ProdukService.editProduk()` $\rightarrow$ `EditProdukPage` |
| `edit_stok.php` | `POST` | `produk_id` (int), `toko_id` (int), `stok` (int) | `{"result":"success"}` atau `{"result":"error","message":"Gagal simpan data"}` | `ProdukService.editStok()` $\rightarrow$ `EditProdukPage` |
| `kurangi_stok.php` | `POST` | `produk_id` (int), `toko_id` (int), `jumlah` (int) | `{"result":"success"}` atau `{"result":"error","message":"Stok tidak cukup / data tidak ditemukan"}` | `ProdukService.kurangiStok()` $\rightarrow$ `KeranjangPage` (saat checkout) |
| `hapus_produk.php` | `POST` | `produk_id` (int) | `{"result":"success"}` atau `{"result":"error","message":"Produk tidak dapat dihapus karena sudah tercatat pada riwayat transaksi"}` | `ProdukService.hapusProduk()` $\rightarrow$ `DetailProdukPage` |
| `upload_image.php` | `POST` | `name` (string nama file tanpa ekstensi), `base64` (string Data URL `data:image/png;base64,...`) | `{"result":"success"}` *(menyimpan file ke `images/<name>.png`)* atau `{"result":"fail","error":"..."}` | `ProdukService.uploadImage()` $\rightarrow$ `TambahProdukPage`, `EditProdukPage` |

#### 3. Manajemen Transaksi, Nested JSON & Rekap Penjualan (`TransaksiService`)
| File Endpoint | Method | Parameter Input (`$_POST`) | Response Return (JSON) | Digunakan Pada |
|---|---|---|---|---|
| `riwayat_transaksi.php` | `POST` | `toko_id` (int, `0` untuk semua cabang) | Array objek transaksi **Nested JSON** `[{no_nota, toko_id, tanggal, customer, bulan, tahun, harga_total, jenis_transaksi, list_produk:[{nama, harga_jual, url, quantity, subtotal}]}, ...]` | `TransaksiService.riwayatTransaksi()` $\rightarrow$ `HomePage`, `TransaksiPage` |
| `get_transaksi_by_nota.php` | `POST` | `no_nota` (string) | Objek tunggal **Nested JSON** `{no_nota, toko_id, tanggal, customer, bulan, tahun, harga_total, jenis_transaksi, list_produk:[...]}` atau `{"result":"error","message":"data tidak ditemukan"}` | `TransaksiService.getTransaksiByNota()` $\rightarrow$ `DetailTransaksiPage` |
| `hitung_jumlah_transaksi_hari_ini.php` | `POST` | `toko_id` (int) | `[{"COUNT(no_nota)": <jumlah_int>}]` | `TransaksiService.hitungJumlahTransaksiHariIni()` $\rightarrow$ `KeranjangPage` (generate nomor nota) |
| `tambah_transaksi.php` | `POST` | `no_nota` (string), `toko_id` (int), `tanggal` (int), `customer` (string), `bulan` (int), `tahun` (int), `harga_total` (int), `jenis_transaksi` (string) | `{"result":"success"}` atau `{"result":"error","message":"Gagal simpan data"}` | `TransaksiService.tambahTransaksi()` $\rightarrow$ `KeranjangPage` |
| `tambah_produk_transaksi.php` | `POST` | `no_nota` (string), `toko_id` (int), `produk_id` (int), `quantity` (int), `subtotal` (int) | `{"result":"success"}` atau `{"result":"error","message":"Gagal simpan data"}` | `TransaksiService.tambahProdukTransaksi()` $\rightarrow$ `KeranjangPage` |
| `tambah_total_terjual.php` | `POST` | `no_nota` (string) | Array status pembaruan kolom `terjual` pada `stok_produk_toko` untuk setiap item dalam `no_nota` | `TransaksiService.tambahTotalTerjual()` $\rightarrow$ `KeranjangPage` |
| `show_riwayat_produk.php` | `POST` | `bulan` (int, `0` = semua), `tahun` (int, `0` = semua), `toko_id` (int, `0` = semua) | Sukses: `{"result":"success","data":[{id, nama, quantity, bulan, tahun, url}, ...]}`<br>Kosong: `{"result":"error","message":"data tidak ditemukan"}` | `TransaksiService.showRiwayatProduk()` $\rightarrow$ `TransaksiPage` (Tab Produk) |

> **Catatan Pembersihan Endpoint:** File `find_produk_url.php` tidak lagi digunakan dalam alur aplikasi saat ini dan dapat dihapus dari folder backend beserta method `findProdukUrl()` pada `src/app/produk.service.ts`.

---

## 4. Panduan Instalasi, Konfigurasi & Menjalankan Aplikasi

### A. Cara Menjalankan Backend API (PHP & MySQL)
1. **Persiapan Database**:
   - Buka **phpMyAdmin** (lokal via XAMPP/Laragon atau panel hosting UBAYA).
   - Buat database baru bernama `hybrid_160424019` (atau sesuaikan dengan nama database Anda) dan impor skema tabel (`master_user`, `toko`, `produk`, `stok_produk_toko`, `transaksi`, `transaksi_produk`).
2. **Deploy File PHP**:
   - Salin seluruh file PHP backend (19 file aktif) ke direktori web server, misalnya `htdocs/simobile/` (lokal) atau `/public_html/hybrid/160424019/simobile/` (server UBAYA).
   - Buat folder bernama `images` di dalam direktori `simobile/` dan pastikan folder tersebut memiliki izin tulis (*write permission* `755`/`777`) agar endpoint `upload_image.php` dapat menyimpan foto hasil kamera.
3. **Konfigurasi Kredensial Database (`koneksi.php`)**:
   Sesuaikan konfigurasi koneksi pada file `koneksi.php` dengan kredensial server Anda:
   ```php
   $servername = "localhost";
   $username   = "hybrid_160424019"; // Ganti dengan "root" jika dijalankan di XAMPP lokal
   $password   = "ubaya";            // Ganti dengan "" (kosong) jika dijalankan di XAMPP lokal
   $dbname     = "hybrid_160424019";
   ```

### B. Konfigurasi Endpoint pada Frontend Angular
Jika menjalankan backend di server yang berbeda (misalnya `http://localhost/simobile/`), perbarui alamat URL API pada 3 file service berikut:
1. **`src/app/auth.ts`**:
   - Ubah properti `private apiUrl = 'https://ubaya.fun/hybrid/160424019/simobile/login.php';`
2. **`src/app/produk.service.ts`**:
   - Perbarui base URL `https://ubaya.fun/hybrid/160424019/simobile/` pada seluruh method HTTP (`produkList`, `tokoList`, `getProdukById`, `getTokoById`, `tambahProduk`, `editProduk`, `hapusProduk`, `editStok`, `kurangiStok`, `uploadImage`).
3. **`src/app/transaksi.service.ts`**:
   - Perbarui base URL `https://ubaya.fun/hybrid/160424019/simobile/` pada seluruh method HTTP (`riwayatTransaksi`, `getTransaksiByNota`, `tambahTransaksi`, `tambahProdukTransaksi`, `hitungJumlahTransaksiHariIni`, `tambahTotalTerjual`, `showRiwayatProduk`).
4. **URL Penyimpanan Gambar (`tambah-produk.page.ts` & `edit-produk.page.ts`)**:
   - Perbarui prefix URL gambar hasil kamera pada baris `https://ubaya.fun/hybrid/160424019/simobile/images/` agar sesuai dengan domain server Anda.

### C. Menjalankan Frontend Ionic Angular (Development & Production PWA)
Pastikan Anda telah menginstal [Node.js](https://nodejs.org/) (versi LTS) dan [Ionic CLI](https://ionicframework.com/docs/intro/cli).

1. **Clone Repository & Install Dependensi**:
   ```bash
   git clone https://github.com/eunikeobidient/HMP_TS.git
   cd HMP_TS
   npm install
   ```
2. **Menjalankan Mode Development**:
   ```bash
   ionic serve
   ```
   Aplikasi akan berjalan pada `http://localhost:8100/`. *(Catatan: Service Worker PWA hanya aktif pada build produksi).*
3. **Build & Menjalankan Mode Produksi PWA (Offline Support)**:
   ```bash
   ionic build --prod
   ```
   - Hasil build berada pada folder `www/` yang siap diunggah ke server hosting (`pwa160424019.ubaya.fun`) atau diuji secara lokal menggunakan HTTP server statis (seperti `npx http-server www`).
   - Pastikan akses menggunakan **HTTPS** atau `localhost` agar fitur **Service Worker**, **Geolocation**, dan **Camera** berjalan penuh.

### D. Kredensial Login Default (Database `master_user`)
- **Username**: `marni`
- **Password**: `ubaya`

---

## 👥 Tim Pengembang (Team TS)
Aplikasi ini dikembangkan untuk Ujian Tengah Semester (UTS) dan Ujian Akhir Semester (UAS) mata kuliah **Hybrid Mobile Programming**:

| Nama Mahasiswa | NRP |
|---|---|
| **Soen Hizkia** | 160424017 |
| **Eunike Obidient Djuwari** | 160424019 |
| **Han Christian Gunawan** | 160424041 |

---

*Toko Makmur Jaya &copy; 2026 - SIMOBILE App*

# SIMOBILE - Aplikasi Kasir Toko Makmur Jaya

> **Project Ujian Tengah Semester & Ujian Akhir Semester (UAS)** — Mata Kuliah **Hybrid Mobile Programming (HMP)**
> Project Telah di Deploy pada pwa160424017.ubaya.fun

## 1. Tentang Aplikasi

### Apa itu SIMOBILE?

**SIMOBILE** adalah aplikasi kasir (*Point of Sale*) dan manajemen inventori multi-cabang berbasis **Progressive Web App (PWA)** yang dikembangkan menggunakan **Ionic Angular** dan TypeScript, serta terintegrasi dengan backend **PHP & MySQL**. Aplikasi ini dirancang dengan arsitektur *hybrid online-offline* sehingga tetap dapat menampilkan katalog produk, detail transaksi, dan peta cabang secara luring menggunakan **IndexedDB (`Dexie.js`)** dan **Service Worker**, serta melakukan sinkronisasi otomatis ketika koneksi internet kembali tersedia.

### Mengapa Dibuat?

Aplikasi ini dibangun untuk membantu **Bu Marni**, pemilik usaha kelontong *"Toko Makmur Jaya"* yang memiliki beberapa cabang toko, dalam mengatasi kendala operasional sehari-hari:

* Pencatatan buku kas manual yang rentan hilang atau salah hitung.
* Kesulitan memantau sisa stok barang secara terpisah di setiap cabang (*Tenggilis, Trawas, Ngagel*).
* Sering lupa pembaruan harga beli dan harga jual produk.
* Kesulitan memantau produk terlaris dan rekap penjualan harian maupun bulanan.
* Keterbatasan sinyal internet di lokasi toko yang tidak stabil (*offline resilience*).

Dengan SIMOBILE, seluruh proses pencatatan katalog multi-cabang, transaksi kasir, unggah foto produk dari kamera, pemantauan lokasi cabang, perhitungan omzet, dan laporan penjualan dapat dilakukan langsung dari perangkat mobile maupun browser dengan cepat, akurat, dan tetap tangguh saat koneksi terputus.

---

## 2. Fitur yang Berhasil Diimplementasikan

Berikut adalah daftar fitur lengkap yang telah dikembangkan sesuai dengan ketentuan teknis **UTS** dan **UAS**:

1. **Struktur Navigasi Tab & Side Drawer**:
   * 4 Navigasi Tab Utama di bagian bawah: **Dashboard**, **Produk**, **Transaksi**, dan **Profil**.
   * Side Menu (Drawer) geser dari samping untuk menu sekunder: **Peta Cabang**, **Pengaturan**, **Tentang Aplikasi**, dan **Logout**.
2. **Autentikasi Database & Manajemen Sesi**:
   * Validasi login langsung ke tabel `master_user` di database MySQL melalui endpoint PHP (`login.php`).
   * Persistensi sesi login (`app_username`, `app_fullname`) menggunakan `localStorage` dan pengalihan otomatis ke halaman `/offline` apabila aplikasi dibuka dalam kondisi luring tanpa sesi aktif.
3. **Dashboard Real-Time Multi-Cabang**:
   * Filter data ringkasan per cabang maupun gabungan seluruh cabang.
   * Ringkasan statistik jumlah total produk terdaftar, total nominal transaksi penjualan hari ini, dan kartu produk terlaris hari ini lengkap dengan foto, nama, dan unit terjual.
   * Menggunakan *String Interpolation Binding* dan *Angular Pipes* (`number`).
4. **Manajemen Produk & Stok Multi-Cabang (CRUD + Kamera)**:
   * Pencarian instan menggunakan *Two-Way Data Binding* (`ngModel`) dan filter kategori (*Sembako, Makanan, Minuman, Perlengkapan*) serta filter cabang.
   * Operasi **Tambah**, **Lihat Detail**, **Edit** (master produk & stok spesifik cabang), dan **Hapus Produk** (dilengkapi validasi integritas agar produk yang sudah memiliki riwayat transaksi tidak terhapus).
   * Dukungan pengambilan foto langsung menggunakan kamera perangkat (`@capacitor/camera`) maupun input URL gambar, dengan unggah foto Base64 ke server (`upload_image.php`) dan penanganan error apabila izin akses kamera ditolak oleh browser.
5. **Keranjang Kasir & Checkout Terintegrasi Database**:
   * Penyimpanan sementara item keranjang pada `localStorage` (`app_keranjang`) lengkap dengan validasi batas stok maksimal dan konsistensi asal cabang.
   * Penomoran nota otomatis berbasis urutan transaksi harian cabang (`TMJ<Cabang><DDMMYYYY><Urutan>`).
   * Proses checkout otomatis menyimpan header transaksi, menyimpan detail item transaksi, mengurangi stok cabang secara aman, dan mengakumulasi jumlah produk terjual.
6. **Riwayat Transaksi & Rekap Penjualan (Nested JSON)**:
   * Tab **Transaksi**: Menampilkan riwayat nota terkelompok per bulan dan tahun beserta filter cabang.
   * Tab **Produk**: Menampilkan rekap kuantitas penjualan per produk berdasarkan filter bulan, tahun, dan cabang.
   * Halaman **Detail Nota**: Mengonsumsi endpoint **Nested JSON** (`get_transaksi_by_nota.php`) yang mengembalikan objek transaksi beserta array bersarang `list_produk`.
7. **Peta Lokasi Cabang Interaktif (`Leaflet`)**:
   * Menampilkan seluruh lokasi cabang *Toko Makmur Jaya* pada peta **OpenStreetMap** menggunakan `Leaflet` dengan custom marker dan *popup* informasi alamat serta jam operasional.
   * Daftar cabang interaktif yang mengarahkan fokus peta (`flyTo`) dan membuka *popup* cabang saat dipilih.
8. **Ketahanan Offline (`Dexie.js` IndexedDB) & Progressive Web App (PWA)**:
   * Caching otomatis daftar produk per cabang, daftar toko, riwayat transaksi, dan detail nota ke **IndexedDB** menggunakan `Dexieservice`.
   * Mekanisme sinkronisasi otomatis berkala (`interval`) pada halaman produk ketika perangkat kembali daring (*online*).
   * Halaman fallback khusus (`/offline`) saat koneksi terputus, konfigurasi `manifest.webmanifest`, ikon aplikasi multi-ukuran, serta registrasi `ngsw-worker.js` (`@angular/service-worker`).
9. **Kustomisasi Tema, Dark Mode & Animasi**:
   * Custom styling palet warna toko pada `src/theme/variables.scss` dan toggle **Mode Gelap / Mode Terang** yang tersimpan di `localStorage`.
   * Animasi transisi pada *Splash Screen* dan efek animasi *bouncing* pada *Floating Cart Badge* menggunakan `AnimationController`.
10. **Arsitektur Angular Service Modular**:
    * [Auth Service](src/app/auth.ts) — Autentikasi server (`login.php`), manajemen sesi `localStorage`, dan deteksi status jaringan (`online`/`offline`).
    * [Produk Service](src/app/produk.service.ts) — Operasi CRUD master produk, stok per cabang, daftar toko, dan unggah foto kamera.
    * [Transaksi Service](src/app/transaksi.service.ts) — Riwayat transaksi Nested JSON, pembuatan nota baru, detail item transaksi, update total terjual, dan rekap penjualan.
    * [Keranjang Service](src/app/keranjang.service.ts) — Pengelolaan keranjang belanja persisten di `localStorage`, kuantitas, dan kalkulasi total.
    * [Dexie Service](src/app/dexieservice.ts) — Pengelolaan penyimpanan cache lokal pada IndexedDB (`SimobileDB`) untuk mode offline.

---

## 3. Arsitektur Penyimpanan Lokal & Ketahanan Offline

Untuk menjamin aplikasi tetap dapat beroperasi saat sinyal internet tidak stabil maupun terputus sepenuhnya, **SIMOBILE** menggabungkan dua mekanisme penyimpanan sisi klien (*client-side storage*):

### A. Mekanisme `localStorage` (State Sinkron & Sesi Aplikasi)
`localStorage` digunakan untuk menyimpan data konfigurasi dan *state* transaksi berukuran ringan yang harus langsung terbaca secara sinkron (*synchronous*) sejak aplikasi pertama kali dibuka:

| Key `localStorage` | Dikelola Oleh | Fungsi & Siklus Hidup |
| :--- | :--- | :--- |
| **`app_username`** & **`app_fullname`** | `Auth` (`auth.ts`), `AppComponent`, `SplashScreenPage`, `HomePage`, `ProfilPage` | Menyimpan identitas pengguna yang berhasil login. Digunakan untuk mempertahankan sesi masuk ketika aplikasi dibuka kembali dalam kondisi luring (*offline*) sehingga pengguna tetap dapat mengakses katalog yang ter-cache tanpa tertahan di layar login. Dihapus otomatis saat `doLogout()`. |
| **`app_keranjang`** | `KeranjangService` (`keranjang.service.ts`), `ListProdukPage`, `KeranjangPage`, `DetailProdukPage` | Menyimpan array JSON item belanja yang belum di-checkout agar tidak hilang saat aplikasi ditutup atau di-refresh. Otomatis diperbarui pada setiap perubahan kuantitas, dikosongkan jika pengguna berpindah cabang toko, jika produk terkait dihapus, atau setelah transaksi checkout selesai. |
| **`app_dark_mode`** | `SettingPage` (`setting.page.ts`), `AppComponent`, `SplashScreenPage` | Menyimpan preferensi tema antarmuka (`"true"` untuk Mode Gelap, `"false"` untuk Mode Terang) dan langsung menerapkan class `dark` pada `document.body` saat inisialisasi aplikasi maupun animasi *Splash Screen*. |

### B. Mekanisme Caching `Dexie.js` / IndexedDB (Data Dinamis API)
`Dexieservice` (`src/app/dexieservice.ts`) membungkus **IndexedDB** melalui database `SimobileDB` (versi `1`) dengan satu tabel utama `myCache` berskema `'++id, kunci'`. Alih-alih memecah banyak tabel relasional, `myCache` beroperasi sebagai penyimpanan *key-value object store* yang menampung payload JSON mentah dari server:

* **Pola Penulisan (`simpanCache(kunci, data)`):** Menggunakan pendekatan *check-then-upsert* (`where('kunci').equals(kunci).first()` $\rightarrow$ `update()` jika kunci sudah ada atau `add()` jika baru) yang dipanggil secara asinkron di latar belakang setiap kali respons API berhasil diterima.
* **Peta Kunci Cache & Fallback Berjenjang (*Hierarchical Client-Side Fallback*):**
  * **`"toko"`** & **`"toko_<tokoId>"`**: Menyimpan daftar seluruh cabang toko beserta koordinat dan jam operasional untuk kebutuhan dropdown cabang maupun peta **Leaflet** saat luring. Jika `"toko_<tokoId>"` belum tersedia, sistem mencari cabang terkait dari kunci `"toko"`.
  * **`"produk_<cabangTokoId>"`**: Menyimpan katalog produk beserta stok spesifik cabang. Halaman **Detail Produk** tidak membuat cache terpisah, melainkan membaca blob `"produk_<cabangTokoId>"` dan menyaring item berdasarkan `produkId` di memori.
  * **`"riwayat_transaksi_<cabangTokoId>"`** & **`"nota_<no_nota>"`**: Menyimpan riwayat transaksi lengkap dengan array bersarang `list_produk`. Jika detail nota tertentu belum pernah dibuka saat daring, sistem melakukan *fallback* pencarian dari `"riwayat_transaksi_0"`.
  * **`"riwayat_produk_<cabang>_<bulan>_<tahun>"`**: Menyimpan rekap penjualan produk. Jika filter periode tertentu belum tersimpan saat luring, sistem mengambil kunci induk `riwayat_produk_<cabang>_0_0` dan menyaring bulan serta tahun langsung di sisi klien.
* **Deteksi Ganda & Sinkronisasi Otomatis (`Auto-Sync`):**
  * Setiap pemanggilan API mengecek status jaringan melalui `Auth.cekOffline()` (`!navigator.onLine`) terlebih dahulu sekaligus memasang pembacaan cache pada blok *error* HTTP untuk menangani kondisi jaringan semu (*lie-fi*).
  * Pada `ListProdukPage`, status luring akan mengaktifkan penanda `perluSinkronisasi = true` dan menjalankan *polling* RxJS `interval(5000)` pada `ionViewWillEnter()` (dibersihkan pada `ionViewWillLeave()`). Begitu perangkat kembali daring, data produk dan toko otomatis disinkronkan ulang dari server.
  * Seluruh operasi tulis (*Login, Tambah Produk, Edit Produk, Hapus Produk, Checkout Transaksi*) diblokir saat luring guna menjaga integritas stok dan penomoran nota di server.

---

## 4. Arsitektur Backend & Dokumentasi Endpoint API

### A. Lokasi File Backend & Koneksi Database
Seluruh file backend ditulis menggunakan **PHP (MySQLi Prepared Statements)** dan diletakkan pada direktori server:
* **Base URL API**: `https://ubaya.fun/hybrid/160424019/simobile/`
* **Direktori Gambar Kamera**: `https://ubaya.fun/hybrid/160424019/simobile/images/`
* **File Koneksi Utama**: `koneksi.php` (di-`include` oleh seluruh 18 file endpoint lainnya untuk mengatur header CORS `Access-Control-Allow-Origin: *` dan koneksi database MySQL).

### B. Daftar Lengkap Endpoint API (19 File Aktif)

#### 1. Koneksi & Autentikasi
| File Endpoint | Method | Parameter Input (`$_POST`) | Response Return (JSON) | Digunakan Pada |
| :--- | :--- | :--- | :--- | :--- |
| `koneksi.php` | - | - | Objek koneksi `$conn` (`mysqli`) & header CORS | Di-include oleh seluruh file endpoint PHP |
| `login.php` | `POST` | `username` (string), `password` (string) | Sukses: `{"result":"success","data":{id,username,password,fullname}}`<br>Gagal: `{"result":"error","message":"Username dan Password tidak sesuai"}` | `Auth.doLogin()` $\rightarrow$ `AppComponent` (Form Login) |

#### 2. Manajemen Produk, Stok Cabang & Toko (`ProdukService`)
| File Endpoint | Method | Parameter Input | Response Return (JSON) | Digunakan Pada |
| :--- | :--- | :--- | :--- | :--- |
| `produk_list.php` | `POST` | `toko_id` (int) | Array objek `[{id, nama, kategori, harga_beli, harga_jual, url, stok, terjual, toko_id}, ...]` atau `{"result":"error","message":"data tidak ditemukan"}` | `ProdukService.produkList()` $\rightarrow$ `HomePage`, `ListProdukPage` |
| `toko_list.php` | `GET` | - | Array objek `[{id, nama, alamat, latitude, longitude, jam_buka, jam_tutup}, ...]` atau `{"result":"error","message":"data tidak ditemukan"}` | `ProdukService.tokoList()` $\rightarrow$ `HomePage`, `ListProdukPage`, `TransaksiPage`, `PetaCabangPage` |
| `get_produk_by_id.php` | `POST` | `produk_id` (int), `toko_id` (int) | Array 1 objek `[{id, nama, kategori, harga_beli, harga_jual, url, stok, terjual}]` atau `{"result":"error","message":"data tidak ditemukan"}` | `ProdukService.getProdukById()` $\rightarrow$ `DetailProdukPage`, `EditProdukPage` |
| `get_toko_by_id.php` | `POST` | `toko_id` (int) | Array 1 objek `[{id, nama, alamat, latitude, longitude, jam_buka, jam_tutup}]` atau `{"result":"error","message":"data tidak ditemukan"}` | `ProdukService.getTokoById()` $\rightarrow$ `DetailProdukPage`, `EditProdukPage`, `DetailTransaksiPage` |
| `tambah_produk.php` | `POST` | `nama`, `kategori`, `harga_beli`, `harga_jual`, `url` | `{"result":"success"}` (otomatis mengisi baris stok awal `0` di `stok_produk_toko` untuk semua cabang) atau `{"result":"error","message":"..."}` | `ProdukService.tambahProduk()` $\rightarrow$ `TambahProdukPage` |
| `edit_produk.php` | `POST` | `produk_id`, `nama`, `kategori`, `harga_beli`, `harga_jual`, `url` | `{"result":"success"}` atau `{"result":"error","message":"Gagal simpan data"}` | `ProdukService.editProduk()` $\rightarrow$ `EditProdukPage` |
| `edit_stok.php` | `POST` | `produk_id` (int), `toko_id` (int), `stok` (int) | `{"result":"success"}` atau `{"result":"error","message":"Gagal simpan data"}` | `ProdukService.editStok()` $\rightarrow$ `EditProdukPage` |
| `hapus_produk.php` | `POST` | `produk_id` (int) | `{"result":"success"}` atau `{"result":"error","message":"Produk tidak dapat dihapus karena sudah tercatat pada riwayat transaksi"}` | `ProdukService.hapusProduk()` $\rightarrow$ `DetailProdukPage` |
| `kurangi_stok.php` | `POST` | `produk_id` (int), `toko_id` (int), `jumlah` (int) | `{"result":"success"}` atau `{"result":"error","message":"Stok tidak cukup"}` | `ProdukService.kurangiStok()` $\rightarrow$ `KeranjangPage` |
| `upload_image.php` | `POST` | `name` (string), `base64` (Data URL string) | `{"result":"success"}` (menyimpan file ke `images/<name>.png`) atau `{"result":"fail","error":"..."}` | `ProdukService.uploadImage()` $\rightarrow$ `TambahProdukPage`, `EditProdukPage` |

#### 3. Transaksi Kasir, Nested JSON & Rekap Penjualan (`TransaksiService`)
| File Endpoint | Method | Parameter Input (`$_POST`) | Response Return (JSON) | Digunakan Pada |
| :--- | :--- | :--- | :--- | :--- |
| `hitung_jumlah_transaksi_hari_ini.php` | `POST` | `toko_id` (int) | Array 1 objek `[{"COUNT(no_nota)": N}]` untuk membentuk nomor nota harian `TMJ<cabang><ddmmyyyy><urutan>` | `TransaksiService.hitungJumlahTransaksiHariIni()` $\rightarrow$ `KeranjangPage` |
| `tambah_transaksi.php` | `POST` | `no_nota`, `toko_id`, `tanggal`, `customer`, `bulan`, `tahun`, `harga_total`, `jenis_transaksi` | `{"result":"success"}` atau `{"result":"error","message":"Gagal simpan data"}` | `TransaksiService.tambahTransaksi()` $\rightarrow$ `KeranjangPage` |
| `tambah_produk_transaksi.php` | `POST` | `no_nota`, `toko_id`, `produk_id`, `quantity`, `subtotal` | `{"result":"success"}` atau `{"result":"error","message":"Gagal simpan data"}` | `TransaksiService.tambahProdukTransaksi()` $\rightarrow$ `KeranjangPage` |
| `tambah_total_terjual.php` | `POST` | `no_nota` (string) | Array status per item yang ditambahkan ke kolom `terjual` di `stok_produk_toko` | `TransaksiService.tambahTotalTerjual()` $\rightarrow$ `KeranjangPage` |
| `riwayat_transaksi.php` | `POST` | `toko_id` (int, `0` = semua cabang) | Array objek transaksi **Nested JSON** `[{no_nota, toko_id, tanggal, customer, bulan, tahun, harga_total, jenis_transaksi, list_produk: [...]}, ...]` | `TransaksiService.riwayatTransaksi()` $\rightarrow$ `HomePage`, `TransaksiPage` |
| `get_transaksi_by_nota.php` | `POST` | `no_nota` (string) | Objek transaksi tunggal **Nested JSON** lengkap dengan array `list_produk` (`nama`, `harga_jual`, `url`, `quantity`, `subtotal`) | `TransaksiService.getTransaksiByNota()` $\rightarrow$ `DetailTransaksiPage` |
| `show_riwayat_produk.php` | `POST` | `bulan` (int), `tahun` (int), `toko_id` (int) | `{"result":"success","data":[{id, nama, quantity, bulan, tahun, url}, ...]}` atau `{"result":"error","message":"data tidak ditemukan"}` | `TransaksiService.showRiwayatProduk()` $\rightarrow$ `TransaksiPage` |

---

## 5. Panduan Instalasi, Konfigurasi & Menjalankan Aplikasi

Pastikan Anda telah menginstal [Node.js](https://nodejs.org/) (versi LTS), [Ionic CLI](https://ionicframework.com/docs/intro/cli), serta web server **Apache/PHP & MySQL** (seperti XAMPP/Laragon atau hosting `ubaya.fun`).

### 1. Clone Repository
```bash
git clone https://github.com/eunikeobidient/HMP_TS.git
cd HMP_TS
```

### 2. Install Dependensi
```bash
npm install
```

### 3. Konfigurasi Backend PHP & Database
1. Buat database MySQL bernama **`hybrid_160424019`** dan impor skema tabel (`master_user`, `toko`, `produk`, `stok_produk_toko`, `transaksi`, `transaksi_produk`).
2. Letakkan seluruh 19 file PHP aktif ke dalam direktori web server (misalnya `htdocs/simobile/` atau `public_html/hybrid/160424019/simobile/`).
3. Pastikan folder **`images/`** tersedia di dalam direktori backend dengan izin tulis (*write permission*) untuk menyimpan hasil unggahan foto kamera (`upload_image.php`).
4. Sesuaikan kredensial database pada file **`koneksi.php`**:
   ```php
   $servername = "localhost";
   $username   = "hybrid_160424019";
   $password   = "ubaya";
   $dbname     = "hybrid_160424019";
   ```
5. Jika memindahkan lokasi server backend, perbarui URL endpoint pada empat file berikut di frontend:
   * `src/app/auth.ts` (`apiUrl`)
   * `src/app/produk.service.ts` (seluruh URL pemanggilan API produk/toko/upload)
   * `src/app/transaksi.service.ts` (seluruh URL pemanggilan API transaksi/riwayat)
   * `src/app/tambah-produk/tambah-produk.page.ts` & `src/app/edit-produk/edit-produk.page.ts` (prefix URL publik folder `images/`)

### 4. Menjalankan Server Development & Build PWA
Untuk menjalankan aplikasi pada mode pengembangan lokal:
```bash
ionic serve
```
Aplikasi akan terbuka di browser pada alamat `http://localhost:8100/`.

Untuk membangun versi produksi **Progressive Web App (PWA)** lengkap dengan *Service Worker* (`ngsw-worker.js`):
```bash
ionic build --prod
```
Hasil build pada folder `www/` siap di-deploy ke server hosting PWA.

### 5. Akun Login Default Database
* **Username**: `marni`
* **Password**: `ubaya`

---

## Tim Pengembang (Team TS)
Aplikasi ini dikembangkan untuk mata kuliah **Hybrid Mobile Programming**:
| Nama Mahasiswa | NRP |
| :--- | :--- |
| **Soen Hizkia** | 160424017 |
| **Eunike Obidient Djuwari** | 160424019 |
| **Han Christian Gunawan** | 160424041 |

---

*Toko Makmur Jaya &copy; 2026 - SIMOBILE App*

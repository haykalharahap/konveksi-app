# KonveksiPro - Aplikasi Konveksi Custom 👕

KonveksiPro adalah aplikasi Single Page Application (SPA) premium yang dibangun dengan React dan Vite untuk bisnis apparel/konveksi baju custom. Aplikasi ini memiliki Landing Page yang elegan dan memikat untuk pelanggan, serta Admin Dashboard yang lengkap untuk mengelola katalog produk.

Aplikasi ini menggunakan sistem desain premium berwarna **Hijau Emerald dan Putih**, yang sepenuhnya dibangun dengan CSS murni (Vanilla CSS).

## 🚀 Fitur Utama

### Halaman Utama / Landing Page (`/`)
* **Hero Section**: Gambar hero yang sangat memukau dengan gaya font elegan untuk menarik perhatian pengunjung.
* **Keunggulan (Value Proposition)**: Grid fitur yang menyoroti "Kualitas Premium", "Hasil Terjamin", dan "Pengiriman Tepat Waktu".
* **Katalog Produk**: Kartu produk interaktif dan cantik yang mengambil data secara langsung (*real-time*) dari penyimpanan lokal. Dilengkapi dengan gambar mockup AI berkualitas tinggi.

### Admin Dashboard (`/admin`)
* **CRUD Lengkap**: Tambah, Edit, Hapus, dan Lihat produk Anda secara instan.
* **Pencarian Cerdas**: Cari produk spesifik (berdasarkan nama atau kategori) dengan bar pencarian responsif.
* **Modal Dinamis**: Layar modal (*popup*) yang rapi dan aman untuk memasukkan detail produk (nama, kategori, harga, dan deskripsi).
* **Sinkronisasi Real-Time**: Aplikasi ini menggunakan *React Context + localStorage*. Sehingga saat Anda menambah produk di area Admin, halaman utama akan otomatis diperbarui dan data Anda tidak akan hilang meskipun browser di-refresh atau ditutup.

### Fitur Ekstra & Pengalaman Pengguna
* **Bilingual (Multi-Bahasa)**: Tombol di *navbar* (kanan atas) memungkinkan pengunjung mengganti bahasa antara **Bahasa Indonesia** dan **Bahasa Inggris** secara instan tanpa perlu memuat ulang halaman. Preferensi bahasa ini disimpan di dalam *browser* secara otomatis.
* **Keranjang Pintar (Mini Cart)**: Tombol pemesanan produk dilengkapi pengaturan interaktif `[ - ] Kuantitas [ + ]` untuk langsung menentukan jumlah pakaian yang ingin dibuat.

## 💻 Tech Stack
* **Framework**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
* **Routing**: `react-router-dom`
* **Ikon**: `lucide-react`
* **State Management**: React Context API
* **Styling**: Vanilla CSS (Variabel Global, *Glassmorphism*, Animasi CSS, Layout Sepenuhnya Responsif)

## 🎨 Sistem Desain
Aplikasi ini sudah dilengkapi sistem desain CSS kustom (di dalam `src/index.css`). Ini termasuk:
- Transisi yang halus & mikro-animasi (saat *hover* kartunya atau tombolnya).
- Opsi tombol yang fleksibel (Utama/Sekunder/Bahaya/Sukses).
- Aksen berwarna *emerald* dan struktur kode CSS yang tertata sangat bersih.

## 🛠️ Cara Menjalankan Aplikasi

Ikuti petunjuk di bawah ini untuk menjalankan proyek secara lokal di laptop/komputer Anda:

### Prasyarat
Pastikan Anda sudah menginstall `Node.js` dan `npm`.

### Instalasi & Menjalankan
1. **Buka folder aplikasi melalui terminal**
   ```bash
   cd Documents/konveksi-app
   ```
2. **Install dependensi (library/paket wajib)**
   ```bash
   npm install
   ```
3. **Jalankan *development server***
   ```bash
   npm run dev
   ```
4. **Buka aplikasi**
   Akses browser Anda lalu buka tautan yang muncul di terminal (biasanya berada di `http://localhost:5173`).

---

### Struktur Proyek Utama (Referensi Developer)
- `src/index.css`: Konfigurasi warna, animasi, dan sistem desain inti.
- `src/App.jsx`: Pengaturan alamat URL (*Router*) beserta batas layout (Navbar & Footer).
- `src/context/ProductContext.jsx`: Tempat penyimpanan status operasional fitur produk dan `localStorage`.
- `src/context/LanguageContext.jsx`: Tempat penyimpanan logika terjemahan multi-bahasa (I18N/Bilingual).
- `src/pages/LandingPage.jsx`: Skrip halaman depan khusus untuk menampilkan desain ke pelanggan.
- `src/pages/AdminDashboard.jsx`: Skrip halaman khusus untuk pihak admin memanjemen produk.
- `public/`: Folder berisi gambar *mockup* kualitas asli/resolusi nyata (tshirt, hoodie, dll).

> *Dikembangkan dengan penuh ketelitian untuk menghasilkan pengalaman (User Experience) yang luar biasa cepat dan responsif.*

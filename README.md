# FreshClean Laundry

**FreshClean Laundry** adalah aplikasi web *frontend* untuk layanan pemesanan laundry online dengan konsep modern, bersih, dan responsif. Website ini memudahkan pelanggan untuk melihat daftar layanan, mengecek harga, memilih parfum, hingga menjadwalkan penjemputan cucian dengan estimasi harga secara *real-time*.

## 👥 Tim Penyusun

* **Dhanil Maulana Khabib Khusein** (25670038)

* **Aji Nurul Paujian** (25670010)

## 🎨 Tema Sistem

* **Tema:** Layanan Jasa Laundry Online (*Clean, Modern & Minimalist*).

* **Karakteristik Visual:** Dominasi palet warna putih-biru (`#0d6efd`), sudut elemen membulat, tata letak berbasis kartu (*card-based layout*), serta tipografi **Plus Jakarta Sans** agar nyaman dibaca di berbagai ukuran layar.

## ✨ Fitur Utama

* **Status Operasional Otomatis:** Menampilkan *badge* status toko (**Buka / Tutup**) secara otomatis berdasarkan jam perangkat pengguna (07.00 – 24.00 WIB).

* **Katalog Layanan & Daftar Harga:** Informasi jenis layanan (Cuci Komplit, Express 6 Jam, Cuci Satuan, Antar-Jemput) beserta tabel harga yang transparan.

* **Alur Cara Kerja:** Penjelasan 4 langkah mudah pemesanan laundry.

* **Form Pemesanan & Estimasi Harga Real-Time:**

  * Penyesuaian otomatis satuan jumlah (`kg` untuk kiloan, `pcs` untuk bedcover/selimut).

  * *Range slider* interaktif untuk menentukan berat/jumlah cucian.

  * Pilihan **6 aroma parfum** dalam bentuk *chip radio button*.

  * Opsi layanan tambahan (**Pembersih Noda** +Rp 5.000).

  * Ringkasan pesanan yang otomatis diperbarui di sisi kanan layar.

* **Metode Pembayaran Dinamis:** Mendukung **Tunai**, **QRIS** (menampilkan kode QR), dan **Transfer Bank** (dilengkapi tombol **Salin Nomor Rekening**).

* **Validasi Form & Keamanan Input:** Memastikan kolom wajib terisi, nomor WhatsApp hanya menerima angka, dan perlindungan input teks dengan *escape HTML*.

* **Tombol Back to Top:** Navigasi cepat untuk kembali ke bagian atas halaman saat di-*scroll*.

## 📝 Pembagian Tugas

* **Aji Nurul Paujian (25670010):**

  * Membantu merancang tampilan (UI) website.

  * Menentukan alur dan cara kerja sistem.

  * Mengerjakan beberapa bagian kode awal.

* **Dhanil Maulana Khabib Khusein (25670038):**

  * Melanjutkan pengembangan website dari pekerjaan Aji.

  * Memperbaiki serta menyempurnakan beberapa bagian kode dan fitur.

  * Menuliskan laporan proyek.

## 🚀 Cara Menjalankan Website

Proyek ini tidak memerlukan server *backend* atau database:

1. Pastikan semua file (`index.html`, `style.css`, `app.js`, dan `qris.png`/`qris.jpg`) berada dalam satu folder yang sama.

2. Buka folder tersebut menggunakan **VS Code** (disarankan memakai ekstensi **Live Server**), lalu klik kanan `index.html` → **Open with Live Server**.

3. Atau langsung klik dua kali file **`index.html`** untuk membukanya melalui browser (Google Chrome, Microsoft Edge, dll.).
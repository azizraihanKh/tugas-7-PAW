# DailyFlow – Aplikasi Daftar Kegiatan Harian

DailyFlow adalah aplikasi web sederhana untuk membantu pengguna mencatat, mengelola, dan memantau kegiatan sehari-hari. Aplikasi ini dibuat menggunakan React dengan pendekatan Component-Based UI Development.

## Fitur Utama

- Menambahkan kegiatan baru.
- Mengedit informasi kegiatan.
- Menghapus kegiatan dengan konfirmasi.
- Mengubah status kegiatan menjadi selesai atau belum selesai.
- Mencari kegiatan berdasarkan nama.
- Memfilter kegiatan berdasarkan status.
- Menampilkan ringkasan jumlah seluruh kegiatan, kegiatan selesai, dan kegiatan belum selesai.

## Teknologi

- React
- Vite
- JavaScript (JSX)
- CSS

## Komponen React

Aplikasi ini menggunakan beberapa komponen yang dipisahkan ke dalam file tersendiri:

| Komponen | Fungsi |
|---|---|
| Navbar | Menampilkan navigasi aplikasi. |
| Header | Menampilkan bagian pembuka aplikasi. |
| SummaryCard | Menampilkan ringkasan kegiatan menggunakan props. |
| ActivityCard | Menampilkan informasi dan aksi pada setiap kegiatan. |
| ActivityForm | Menangani penambahan dan pengeditan kegiatan. |
| ActivityFilter | Menangani pencarian dan filter kegiatan. |

## Konsep React yang Diterapkan

- **Components:** Membagi antarmuka menjadi komponen-komponen yang terpisah dan dapat digunakan kembali.
- **Props:** Mengirimkan data dan fungsi dari komponen induk ke komponen anak.
- **State:** Menggunakan `useState` untuk mengelola data kegiatan, pencarian, filter, dan kondisi form.
- **Event Handling:** Menangani interaksi pengguna seperti klik tombol, pengisian form, dan perubahan status.
- **Conditional Rendering:** Menampilkan form, pesan kosong, dan tampilan kegiatan berdasarkan kondisi tertentu.
- **List Rendering:** Menggunakan `map()` dan `key` untuk menampilkan daftar kegiatan.

## Identitas Pengembang

- **Nama:** Raihan Khoirul Aziz
- **NIM:** 1247050006
- **Program Studi:** Teknik Informatika

## Catatan

Data kegiatan dikelola menggunakan React State dan belum disimpan ke database atau localStorage. Oleh karena itu, data akan kembali kosong ketika halaman dimuat ulang.
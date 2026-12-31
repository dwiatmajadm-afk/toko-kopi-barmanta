# Menyiapkan Supabase Barmanta

Jalankan `supabase/schema.sql` sekali di **Supabase Dashboard → SQL Editor**. Skrip membuat menu, order, item order, penjualan, profil staf, fungsi transaksi tervalidasi, dan kebijakan Row Level Security.

## Konfigurasi browser

`assets/supabase-config.js` sengaja tidak berisi credential di Git. Salin `assets/supabase-config.example.js` ke `assets/supabase-config.js` pada tahap deployment lokal/build, lalu isi Project URL dan anon/publishable key dari secret deployment. GitHub Pages statis tidak dapat melakukan secret injection sendiri; jangan commit file berisi key. Jangan pernah gunakan `service_role` key di browser atau APK.

## Membuat pemilik super admin

1. Buat user melalui **Authentication → Users → Add user**.
2. Di SQL Editor, jalankan perintah insert yang dikomentari pada bagian akhir `supabase/schema.sql`, ganti `EMAIL_PEMILIK` dengan email user tersebut.
3. Gunakan email dan kata sandi itu di halaman `/admin.html`.
4. Buat staf tambahan melalui Supabase Auth lalu tambahkan `staff_profiles` dengan role `cashier` atau `admin`. Hanya `super_admin` yang dapat mengelola profil staf lewat database.

## Pembatasan penting

Halaman login bukan pengganti RLS. Akses data dibatasi berdasarkan `staff_profiles` dan role di database. Order pelanggan hanya dapat dibuat lewat RPC `create_table_order`, yang menghitung ulang harga dari tabel menu di server. Jalankan pengujian RLS dan transaksi di proyek Supabase sebelum dipakai untuk penjualan nyata.

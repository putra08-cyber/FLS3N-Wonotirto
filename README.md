# FLS3N-Wonotirto — Starter Website

Website static untuk portal FLS3N SD Kecamatan Wonotirto Tahun 2027.

## File
- `index.html` — halaman publik (termasuk bagian Galeri)
- `public.js` — mengambil konten portal dan album/foto galeri dari Supabase
- `admin.html`, `admin.js` — panel admin
- `styles.css` — styling
- `config.js` — konfigurasi frontend Supabase (placeholder, perlu diisi)

## Konfigurasi
Sebelum deploy, ubah `config.js`:
- `SUPABASE_URL`: URL project Supabase baru
- `SUPABASE_PUBLISHABLE_KEY`: Publishable key project Supabase baru
- `DRIVE_UPLOAD_GAS_URL`: URL Web App Google Apps Script jika fitur upload Drive digunakan

Jangan memasukkan `service_role` key atau password database ke file frontend.

## Catatan
File website ini berasal dari sumber kode portal yang diberikan pada percakapan, dan konfigurasi Supabase lama sengaja diganti placeholder agar tidak tersambung ke database lama.

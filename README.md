# Kedai Salma ♡

## Taruh gambar dulu
Masukkan ke `public/assets/` dengan nama persis (huruf besar-kecil berpengaruh di Netlify):
avaama.png, headerama.png, qrisama.png, loyaltycard.jpg, youku.png, picsart.jpeg, bstation.jpeg, duolingo.png,
hbomax.jpg, wattpad.jpg, spotify.jpeg, youtube.jpeg, netflix.jpg, canva.png, capcut.png, prime-video.png,
disney.jpeg, Viu.jpg, wetv.jpg, ms365.jpeg, iqiyi.jpg, gpt.jpg, vidio.png, loklok.png

## Jalankan lokal (Node.js 18, 20, atau 22+)
    npm install
    npm run dev
    npm run build

## Deploy
1. Upload isi folder ini ke repository GitHub (tanpa node_modules).
2. Netlify: Add new project > Import from GitHub > pilih repo > Deploy. Pengaturan dibaca dari netlify.toml.

## Struktur
- src/data/products.js: produk, paket, harga, voucher eligible
- src/data/config.js: nomor WA, pembayaran, kode voucher, jam buka, bio
- src/components/: Catalog, Checkout, Sections, Img
- src/App.jsx, src/utils.js, src/styles.css
- public/assets/: gambar

## Keterbatasan (tanpa backend)
- Pesanan tidak tersimpan di server; baru sampai setelah pelanggan menekan Kirim di WhatsApp.
- Pembayaran tidak diverifikasi otomatis; cek mutasi secara manual.
- Stamp loyalty dicatat manual.
- Voucher divalidasi di browser (jam perangkat pelanggan) dan tidak bisa membatasi pemakaian antar transaksi. Admin tetap perlu mengecek total.
- Potongan voucher Rp2.000 berlaku sekali per transaksi, berapa pun jumlahnya.

# Undangan Ari & Qoir

Website undangan pernikahan Ari Limantoko dan Binti Qoirun Nikmah.
Acara: 27 Desember 2026, pukul 14.00 WIB sampai selesai.

## Menjalankan lokal

Gunakan Node.js, lalu jalankan:

```sh
node serve.cjs
```

Buka http://127.0.0.1:8081/?to=Tamu+Undangan.
Parameter `to` mengatur nama tamu pada undangan.

## Deploy Netlify

Hubungkan repository ini ke Netlify dengan production branch `main`.
Konfigurasi `netlify.toml` menjalankan `node build.cjs` dan menerbitkan folder `dist`.
Branch `dev` digunakan untuk pengembangan.

Build hanya menyertakan HTML, CSS, JavaScript, dan tujuh foto versi web.
Foto asli dan log server tidak masuk Git atau hasil build.
Video belum tersedia dan belum diaktifkan.

## RSVP

RSVP dan ucapan memakai Cloud Firestore pada proyek Firebase `ari-qoir-wedding`, koleksi `rsvp`.
Konfigurasi aplikasi web di `firebase-rsvp.js` bersifat publik; akses data dikendalikan oleh `firestore.rules`.
Pengunjung dapat mengirim data valid dan membaca maksimal 50 entri per permintaan.
Pengunjung tidak dapat mengedit atau menghapus entri.
Aturan Firestore harus diterbitkan terpisah melalui Firebase Console; deploy Netlify tidak menerbitkan aturan tersebut.

`google-apps-script.js` adalah backend Google Sheets lama dan tidak digunakan oleh form saat ini.

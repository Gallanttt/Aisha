# Kue Ulang Tahun Virtual — Aisha (Level 12) & Taman Untuk Ibu

Web app **pixel art 16-bit** berbasis **HTML, CSS, dan JavaScript murni** (tanpa framework & tanpa backend) untuk merayakan ulang tahun ke-12 **Aisha**, lengkap dengan level bonus **Hari Ibu (22 Desember) — "Taman Untuk Ibu"** dari **Gallant** untuk Ibu.

## Isi File

- `index.html` — Struktur halaman mobile-first & semua layar (Bagian 1 + Bagian 2).
- `style.css` — Gaya pixel art 16 warna pastel (tanpa gradasi & tanpa sudut membulat), bingkai TV retro, dan polaroid.
- `app.js` — Renderer `<canvas>` 8 fps, detektor tiupan mikrofon Web Audio API, melodi chiptune orisinal, pemutar `lagu.mp3` (fade-in 2 detik & fade-out), serta seluruh teks dalam satu objek `CONFIG`.

## File Media Lokal yang Perlu Ditambahkan

Letakkan file media berikut **dalam satu folder yang sama dengan `index.html`** (misalnya di `D:\Project\Aisha\`):

- `video.mp4` — Video kejutan ulang tahun untuk Aisha *(disarankan format MP4 H.264 + audio AAC agar mulus di iPhone Safari & Chrome Android)*.
- `ibu1.jpg` sampai `ibu10.jpg` — Foto kenangan Ibu bersama Gallant (kapasitas 10 foto, tetap tampil tajam dalam bingkai polaroid).
- `lagu.mp3` — Lagu latar saat layar foto polaroid & buket diputar *(otomatis fallback ke melodi lembut chiptune jika file tidak ada)*.

## Mengubah Ucapan & Isi Surat

Buka `app.js`, lalu edit objek **`CONFIG`** di bagian paling atas file. Semua teks ucapan ulang tahun, 5 kalimat bunga, isi surat dari Gallant, caption foto, dan nama file media berada di sana.

## Cara Menjalankan di HP lewat HTTPS

Browser HP (Chrome Android / Safari iPhone) **mewajibkan HTTPS** agar fitur mikrofon untuk meniup lilin bisa aktif.

1. **Uji cepat dari laptop (Cloudflare Tunnel):**
   - Buka terminal di folder `D:\Project\Aisha\`, jalankan:
     ```bash
     python -m http.server 8080
     ```
   - Di terminal lain, jalankan:
     ```bash
     cloudflared tunnel --url http://localhost:8080
     ```
   - Buka tautan `https://...trycloudflare.com` yang muncul di browser HP.

2. **Netlify Drop (link permanen paling praktis):**
   - Buka https://app.netlify.com/drop lalu seret (drag & drop) folder proyek beserta file media lokalmu.

3. **GitHub Pages:**
   - Pastikan file media sudah berada di repositori (jika ingin tetap gratis di akun personal, ubah visibilitas repo ke **Public** melalui **Settings → General → Danger Zone** jika diperlukan), lalu aktifkan **Settings → Pages → Deploy from a branch (`main` / root)**.

## Catatan

- Jika mikrofon ditolak, tidak tersedia, atau tiupan belum terdeteksi selama 10 detik, lilin otomatis dapat diketuk langsung untuk dipadamkan.
- Efek suara 8-bit otomatis senyap selama mikrofon sedang mendengarkan, dan mikrofon dimatikan sebelum layar video dibuka.

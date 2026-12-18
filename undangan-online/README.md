# Undangan Online (Fase 2: editor tersambung ke Apps Script)

Situs statis tanpa proses build. Isi:
- `index.html`  halaman undangan publik, dibuka dengan `/?u=slug&to=Nama+Tamu`
- `admin/`      halaman admin: masuk, daftar undangan, editor blok, simpan draft, terbitkan
- `shared/`     registri blok, gaya, dan pemanggil API (dipakai bersama)
- `config.js`   **isi URL aplikasi web Apps Script di sini**

## Pemasangan
1. Buka `config.js`, ganti `GANTI_DENGAN_URL_EXEC` dengan URL aplikasi web (berakhiran `/exec`).
2. Buat repo GitHub (mis. `undangan-online`) dan unggah seluruh isi folder ini, dengan struktur folder tetap sama.
3. Di Vercel: Add New, Project, pilih repo tersebut. Framework: Other. Build command dan output directory dikosongkan. Deploy.
4. Buka `https://NAMA-PROYEK.vercel.app/admin/`, masukkan kunci admin, lalu buat undangan.

## Fase 3: foto, video, musik
- Perbarui Apps Script dengan Code.gs terbaru, lalu Terapkan, Kelola deployment, Edit, Versi baru.
- Foto: di editor, pilih blok yang punya isian foto (Cover, Profil orang, Galeri, Foto), lalu Pilih/Tambah foto. Foto diperkecil otomatis dan disimpan di folder media undangan.
- Video: tempel link YouTube di blok Video. Pemutar baru dimuat saat tamu mengetuk.
- Video: bisa link YouTube atau berkas sendiri (lihat `video/README.txt`). Variasi blok `otomatis` memutar tanpa suara saat blok terlihat.
- Cover bervariasi `surat`: amplop yang terbuka dan membawa pembaca masuk ke dalam surat.
- Musik: lihat `musik/README.txt` untuk menambah lagu ke pustaka, lalu pilih di editor.

## Fase 5: klien, kuota, template
- Admin: tombol Pengguna, buat akun klien (kuota undangan dan masa aktif), salin kunci yang tampil sekali. Klien masuk di halaman admin yang sama dengan kunci itu dan hanya melihat undangannya sendiri.
- Duplikat undangan, Simpan template, dan Mulai dari template (milik sendiri atau template bersama dari admin).

## Fase 6: pemolesan
- Preview link WhatsApp/IG per undangan memakai fungsi `api/undangan.js` (judul + foto cover). Jika bermasalah, hapus bagian `rewrites` di `vercel.json`; situs tetap berfungsi tanpa preview khusus. Foto bawaan preview: `og-default.png`.
- QR undangan dan QR link personal tamu (tombol QR), unduh PNG.
- Media: tombol Media di editor untuk melihat dan menghapus foto yang tidak terpakai. Duplikat undangan ikut menyalin fotonya.
- Ekspor CSV tamu + RSVP dan CSV ucapan.
- Tombol Buka peta (isi link Google Maps di blok Acara), Simpan di kalender (.ics), dan Salin rekening kini berfungsi.
- Animasi masuk baru (kiri, kanan, zoom, buram) dan efek halaman (kelopak jatuh, kilau naik).

## Preview link WhatsApp tidak muncul?
1. Buka `https://DOMAIN-ANDA/?u=SLUG`, lihat sumber halaman (view-source), cari `og:title`. Jika tidak ada, fungsi `api/undangan.js` belum aktif: pastikan folder `api` dan `vercel.json` terunggah, lalu cek tab Functions di Vercel.
2. WhatsApp menyimpan hasil lama. Uji dengan link baru, misalnya tambahkan `&v=2`.
3. Foto cover dipakai sebagai gambar pratinjau dalam versi terpotong 1200x630 (kecil, di bawah batas WhatsApp). Jika foto tidak publik atau terlalu besar, dipakai `og-default.png`.
4. Tekan Terbitkan lebih dulu sebelum membagikan link; tombol itu juga "menghangatkan" Apps Script agar pratinjau cepat.

## Masa berlaku per undangan
- Admin: tombol **Masa berlaku** pada daftar undangan, isi tanggal terakhir tayang (YYYY-MM-DD, WITA) atau kosongkan untuk tanpa batas. Setelah lewat, link menampilkan pesan masa tayang berakhir dan RSVP/ucapan ditutup; draft dan data tamu tetap aman. Tanggal yang sama dengan hari terakhir masih tayang.

## Aturan data
- Slug: 3-60 karakter huruf kecil, angka, strip, dan wajib memuat huruf (misalnya `dwi-ayu-2026`, bukan `2026`).

## Catatan
- Kunci admin jangan dimasukkan ke repo. Kunci hanya diketik di halaman admin dan disimpan di browser Anda.
- Setelah mengubah kode Apps Script: Terapkan, Kelola deployment, Edit, Versi baru.
- Paket gratis Vercel (Hobby) untuk penggunaan non-komersial. Untuk usaha sewa undangan, pindah ke paket berbayar atau ke Netlify/Cloudflare Pages dengan repo yang sama.

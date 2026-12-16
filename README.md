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

## Catatan
- Kunci admin jangan dimasukkan ke repo. Kunci hanya diketik di halaman admin dan disimpan di browser Anda.
- Setelah mengubah kode Apps Script: Terapkan, Kelola deployment, Edit, Versi baru.
- Paket gratis Vercel (Hobby) untuk penggunaan non-komersial. Untuk usaha sewa undangan, pindah ke paket berbayar atau ke Netlify/Cloudflare Pages dengan repo yang sama.

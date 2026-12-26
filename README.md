# Publish lewat GitHub Pages

Aplikasi tetap berjalan di Google Apps Script (data di Google Sheets & Drive).
GitHub Pages dipakai sebagai alamat yang pendek dan rapi, misalnya
`https://namaanda.github.io/turnamen/`.

## Langkah

1. **Publish dulu di Apps Script** (lihat CARA_PUBLISH.txt), lalu salin URL yang berakhiran `/exec`.
2. Buka https://github.com → **New repository** → beri nama, mis. `turnamen` → pilih **Public** → **Create repository**.
3. Klik **Add file → Upload files**, lalu unggah dua file dari folder ini:
   - `index.html`
   - `config.json`
4. Sebelum atau sesudah mengunggah, edit `config.json` dan ganti `TEMPEL_LINK_/exec_DARI_APPS_SCRIPT_DI_SINI`
   dengan URL `/exec` Anda. Contoh:
   ```json
   {
     "url": "https://script.google.com/macros/s/AKfycb.../exec",
     "judul": "Turnamen BaganKita"
   }
   ```
   Lalu klik **Commit changes**.
5. Buka **Settings → Pages**. Pada **Source** pilih **Deploy from a branch**, Branch **main**, folder **/ (root)**, lalu **Save**.
6. Tunggu 1–2 menit. Alamat aplikasi akan muncul di bagian atas halaman Pages:
   `https://<username>.github.io/<nama-repo>/`

## Link bagikan per turnamen

Tombol **Bagikan** di dalam aplikasi otomatis membuat link dengan alamat GitHub Pages, misalnya:

```
https://<username>.github.io/<nama-repo>/?t=<id turnamen>
```

Orang yang membuka link ini hanya melihat turnamen tersebut, lengkap dengan temanya.

## Saat Apps Script diperbarui

- Kalau Anda memperbarui deployment yang sama (Kelola deployment → pensil → Versi baru), URL `/exec` tidak berubah, jadi GitHub tidak perlu diubah.
- Kalau Anda membuat **deployment baru**, URL `/exec` berubah. Edit `config.json` di GitHub dan ganti dengan URL yang baru.

## Domain sendiri (opsional)

Settings → Pages → **Custom domain**: isi domain Anda (mis. `turnamen.issaku.id`), lalu di pengelola domain buat
record **CNAME** yang mengarah ke `<username>.github.io`.

## Logo, ikon tab & pasang sebagai aplikasi (PWA)
Unggah **semua** file ini ke repo (struktur folder harus sama):
```
index.html
config.json
manifest.webmanifest
sw.js
icons/favicon.svg
icons/favicon-32.png
icons/favicon-48.png
icons/apple-touch-icon.png
icons/icon-192.png
icons/icon-512.png
icons/maskable-512.png
```
- Ikon BaganKita tampil di tab browser.
- **Android / Chrome / Edge (PC):** buka link, lalu menu ⋮ → *Instal aplikasi* / *Tambahkan ke layar utama*. Ikon aplikasi langsung terbuat.
- **iPhone / iPad (Safari):** tombol Bagikan → *Tambah ke Layar Utama*.
- Aplikasi yang terpasang terbuka layar penuh tanpa bilah alamat. Data turnamen tetap selalu terbaru.
- Untuk mengganti ikon, timpa file di folder `icons/` dengan nama yang sama. Lalu ubah `CACHE` di `sw.js` (mis. `bagankita-v3`) supaya ponsel memuat ikon baru.

# Portofolio — Abdurrahim

Portofolio pribadi berbasis **Next.js (App Router)** dengan desain *Obsidian Precision*, studi kasus proyek terstruktur, galeri sertifikat interaktif (lightbox), dan pengelolaan konten terpusat di `content/site.json`.

## Menjalankan di komputer
```bash
npm install
npm run dev      # buka http://localhost:3000
```

## Mengubah isi (tanpa menyentuh kode)
Edit `content/site.json`, lalu simpan.

| Ingin mengubah | Edit di |
|---|---|
| Nama, peran, status ketersediaan, tagline | `name`, `role`, `status`, `location`, `tagline` |
| Angka bukti di Hero | `metrics` (4 kartu metrik ringkas) |
| Tentang saya & prinsip kerja | `about`, `principles`, `facts` |
| Foto profil | ganti `public/images/profil.jpg` |
| CV | ganti `public/CV_Abdurrahim.pdf` |
| Pendidikan, IPK & progres IP per semester | `education` (`gpa`, `gpaScale`, `semesters`, `notes`) |
| Hard skill | `skills.hard` (`group`, `icon`: `shield`/`code`/`cpu`/`smartphone`, `items`) |
| Soft skill berbasis bukti | `skills.soft` (`title`, `proof`) |
| Proyek & studi kasus | `projects` — `featured: true` menjadi proyek unggulan; `slug` menjadi rute `/proyek/<slug>` |
| Gambar proyek | taruh file di `public/images/proyek/<slug>/`, isi `cover` atau `images` (`[{ "src": "...", "caption": "..." }]`) |
| Link repo / demo proyek | `links` (`[{ "label": "Demo Live", "url": "https://..." }, { "label": "Repository GitHub", "url": "https://..." }]`) |
| Sertifikat | `certifications` — gambar di `public/images/sertifikat/`, `url` untuk link verifikasi |
| Pencapaian non-sertifikat | `achievements` (`tag`, `title`, `detail`) |
| Kontak & tombol salin email | `email`, `contactNote`, `links` |

Field opsional yang dibiarkan kosong (`""` atau `[]`) otomatis disembunyikan.

## Deploy ke Vercel
1. Push folder ini ke repository GitHub.
2. Di vercel.com pilih **Add New → Project**, impor repository tersebut (framework terdeteksi otomatis sebagai Next.js).
3. Klik **Deploy**. Setiap kali kamu `git push`, situs diperbarui otomatis.

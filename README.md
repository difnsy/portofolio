# Portofolio mahasiswa Rekayasa Perangkat Lunak

Portofolio dwibahasa untuk mahasiswa Universitas IPWIJA. Halaman utama memuat profil, minat, teknologi, proyek pilihan, pendidikan dan kontak. Pengalaman dan sertifikat muncul setelah data tersedia. Seluruh konten disimpan di TypeScript.

[Pratinjau desktop](docs/desktop.png) · [Ponsel](docs/mobile.png) · [Tema terang](docs/light.png) · [Halaman penuh](docs/portfolio.png)

## Menjalankan proyek

Gunakan Node.js 24 dan npm. Versi yang dipakai saat pengujian adalah Node.js 24.19.0 dan npm 11.17.0. Jalankan perintah dari direktori yang memuat `package.json`.

```sh
npm install
npm run dev
```

Buka [localhost pada port 3000](http://localhost:3000) atau alamat yang ditampilkan di terminal. Tidak diperlukan akun layanan, API key, maupun database. Gunakan port berbeda jika server lain sedang aktif, misalnya `npm run dev -- --port 3210`.

| Perintah               | Fungsi                                                 |
| ---------------------- | ------------------------------------------------------ |
| `npm run lint`         | ESLint dan aturan Next.js tanpa toleransi peringatan   |
| `npm run typecheck`    | Menghasilkan tipe rute dan memeriksa TypeScript strict |
| `npm run format`       | Merapikan berkas dengan Prettier                       |
| `npm run format:check` | Memeriksa format tanpa mengubah berkas                 |
| `npm run build`        | Membuat build produksi                                 |
| `npm start`            | Menjalankan build produksi terakhir                    |

Skrip pengembangan dan produksi menggunakan Webpack karena sandbox Windows tempat proyek dibuat membatasi koneksi lokal antaraproses Turbopack. Geist diambil dari paket lokal melalui `next/font`.

## Teknologi dan struktur

Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, komponen shadcn/ui yang disesuaikan dengan Radix, Motion, next-themes, Lucide React, React Icons, Sonner dan next/image. Lockfile menyimpan versi paket yang dipakai.

```text
src/
  app/                 Layout, beranda, CSS, 404, metadata, ikon, robots dan sitemap
    projects/[slug]/   Detail proyek dan navigasi proyek berikutnya
    og/                Gambar Open Graph untuk dua bahasa
  components/
    animations/        Efek saat menggulir dan interaksi pointer
    layout/            Header dan footer
    sections/          Bagian-bagian portofolio
    shared/            Monogram, ilustrasi, dialog gambar, filter, tautan
    ui/                Button, dialog dan tooltip
  data/                Profil, pendidikan, proyek, pengalaman, sertifikat, teknologi
  hooks/               Navigasi aktif dengan Intersection Observer
  i18n/                Kamus dan pembacaan preferensi bahasa
  lib/                 Metadata, JSON-LD dan utilitas
  providers/           Tema dan animasi
  types/               Skema semua data portofolio
public/
  images/profile/      Foto dan ilustrasi lapisan kaca
  images/projects/     Sampul serta tangkapan layar
  images/certificates/ Gambar sertifikat
  icons/               Aset ikon tambahan
  documents/           CV PDF
```

Tema awal gelap. next-themes mengingat pilihan di penyimpanan lokal. Bahasa awal Indonesia. Tombol ID/EN menyimpan cookie `locale` selama satu tahun. Server membaca cookie saat merender isi, atribut bahasa dan metadata pada URL yang sama. Pengunjung baru, termasuk crawler tanpa cookie, melihat bahasa Indonesia. Label antarmuka ada di `src/i18n/dictionary.ts`. Semua teks yang bertipe `Localized` perlu nilai `id` dan `en`. Token warna dan tipografi ada di `src/app/globals.css`. Tata letak bagian di bawah hero ada di `src/app/sections.css`.

## Personalisasi

1. Edit [src/data/profile.ts](src/data/profile.ts). Isi `fullName`, `email`, `whatsapp` dengan kode negara, `linkedin` dan `github` dengan URL lengkap. Isi `location` dengan dua terjemahan. Sesuaikan biodata, tujuan, dan fokus pengembangan.
2. Monogram menggunakan huruf awal kata pertama dan terakhir nama. Isi `initials` jika ingin memakai satu hingga tiga huruf pilihan sendiri. Tanpa nama, judul memakai “Nama Anda” atau “Your Name” dan monogram NA. Nama placeholder tidak dikirim sebagai nama orang dalam JSON-LD.
3. Simpan foto, misalnya `public/images/profile/foto.webp`, lalu isi `photo: "/images/profile/foto.webp"`. Pilih foto vertikal dengan wajah di dekat tengah karena gambar dipotong mengikuti bingkai. Kosongkan `photo` untuk memakai ilustrasi monogram.
4. Simpan PDF sebagai `public/documents/cv.pdf`, lalu isi `cv: "/documents/cv.pdf"`. Tombol unduh muncul di navigasi dan hero. Jika kosong, hero menampilkan tautan ke bagian Tentang.
5. Biarkan nilai opsional `undefined` bila datanya belum ada. Periksa ejaan dan kapitalisasi setiap path sebelum publikasi. Isi path dari akar situs tanpa kata `public`. Semua berkas di `public` bisa diakses pengunjung.

Tombol email membuka aplikasi email melalui `mailto:`. Penyalinan alamat memakai Clipboard API yang memerlukan HTTPS atau localhost. Toast sukses muncul setelah browser mengonfirmasi salinan. Tautan yang kosong disembunyikan.

## Proyek

Tambahkan objek ke array [src/data/projects.ts](src/data/projects.ts). Setiap `slug` harus unik, memakai huruf kecil, angka, dan tanda hubung. Urutan menentukan proyek unggulan dan tautan berikutnya. Detail, filter, metadata, dan sitemap otomatis memakai data ini.

```ts
{
  slug: "slug-proyek",
  title: "Judul proyek",
  category: "web",
  summary: { id: "Ringkasan proyek", en: "Project summary" },
  stack: [],
  gallery: [],
}
```

| Kolom                                                              | Isi                                                                                               |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| `category`                                                         | `web`, `mobile` atau `other`                                                                      |
| `status`                                                           | Opsional. Pilih `planned`, `developing`, `completed`, `maintenance` atau `archived`               |
| `stack`                                                            | Nama teknologi yang benar-benar dipakai                                                           |
| `cover`                                                            | Objek gambar berisi `src` dan `alt` dwibahasa                                                     |
| `gallery`                                                          | Array objek gambar dalam format yang sama dengan sampul                                           |
| `artwork`                                                          | Ilustrasi pengganti `fleet`, `admission`, `meeting`, atau `task`. Jika kosong, tampil simbol kode |
| `overview`, `problem`, `solution`, `role`, `challenges`, `outcome` | Teks dwibahasa. Ringkasan dipakai bila overview kosong                                            |
| `features`                                                         | Array teks dwibahasa                                                                              |
| `github`, `demo`                                                   | URL lengkap jika boleh dibagikan                                                                  |

Letakkan gambar di `public/images/projects/`. Contoh format entri galeri adalah `{ src: "/images/projects/layar.webp", alt: { id: "Halaman utama", en: "Home page" } }`. Ilustrasi saat ini hanya penanda visual. Meeting Room Booking System dan Task Management System memakai kategori Lainnya hingga platformnya dipastikan.

Detail awal dapat dibuka di [FleetDinas](http://localhost:3000/projects/fleetdinas), [PPDB Pesantren](http://localhost:3000/projects/ppdb-pesantren), [Meeting Room](http://localhost:3000/projects/meeting-room) dan [Task Management](http://localhost:3000/projects/task-management).

## Sertifikat, pengalaman, pendidikan dan teknologi

- Simpan gambar sertifikat di `public/images/certificates/`. Tambahkan objek ke [src/data/certificates.ts](src/data/certificates.ts) dengan `title` dan `category` dwibahasa, `issuer` dan `image` dalam format gambar proyek. Tambahkan `issued` dalam format YYYY-MM-DD, `credentialId` dan `url` bila tersedia. Gunakan path gambar yang unik untuk setiap sertifikat. Filter mengikuti kategori. Klik gambar atau tekan Enter untuk membuka modal dan Escape untuk menutup.
- Tambahkan riwayat yang sudah dikonfirmasi ke [src/data/experience.ts](src/data/experience.ts). Gunakan `organization`, `position`, `period`, `description`, serta `location`, `stack` dan `contributions` jika tersedia. Bagian dan tautan navbar muncul otomatis.
- Edit [src/data/education.ts](src/data/education.ts) untuk periode, IPK, kegiatan dan pencapaian. Hanya kolom yang terisi yang terlihat.
- Di [src/data/skills.ts](src/data/skills.ts), beri `status: "learning"` untuk teknologi yang sedang dipelajari atau `status: "used"` untuk yang pernah dipakai. Jika status kosong, teknologi tampil tanpa label. Pemetaan ikon berada di `src/components/sections/skills.tsx`.
- Lihat semua bentuk data di [src/types/portfolio.ts](src/types/portfolio.ts).

## Hasil pemeriksaan lokal

Build produksi diuji pada 29 Desember 2026 di Chrome 159 headless pada Windows. ESLint, TypeScript, Prettier, dan `npm run build` lulus. Playwright memeriksa kedua bahasa pada lebar 320, 375, 425, 768, 1024, 1440 dan 1920 piksel tanpa menemukan luapan horizontal. Navigasi keyboard, filter kategori, tema, penyimpanan preferensi, empat detail proyek, animasi pointer dan mode reduced motion juga diperiksa. Console pada pengujian produksi bersih. Axe tidak menemukan pelanggaran pada beranda gelap ID, beranda terang EN, halaman FleetDinas dan menu ponsel.

Foto, pengalaman, unduhan CV, clipboard, toast, galeri dan modal sertifikat diuji dengan data sementara di salinan lokal. Pengujian tidak mengirim email atau pesan. Periksa kembali tujuan tautan setelah mengisi data asli.

Lighthouse 13.9.1 mengukur beranda produksi di localhost. Berikut hasil tiga kali pengukuran tiap profil.

| Profil  | Performa per percobaan | Median performa | Aksesibilitas | Best Practices | SEO |
| ------- | ---------------------- | --------------- | ------------- | -------------- | --- |
| Mobile  | 73, 77, 82             | 77              | 100           | 100            | 100 |
| Desktop | 88, 89, 95             | 89              | 100           | 100            | 100 |

Median performa masih di bawah target 90. Median waktu pemblokiran total (TBT) adalah 990 ms di mobile dan 280 ms di desktop. Median Largest Contentful Paint (LCP) masing-masing 2,1 detik dan 0,4 detik. Ulangi audit di domain produksi setelah aset asli tersedia. Pengujian ini menggunakan emulasi perangkat dan belum mencakup Safari atau Firefox.

## Pemeriksaan sebelum publikasi

Jalankan lint, typecheck, format:check dan build. Jalankan server produksi lalu periksa penggantian tema dan bahasa, navigasi mobile dengan keyboard, filter, modal, tautan sosial dan unduhan. Uji lagi setelah menambahkan nama, gambar, tautan dan dokumen pribadi. Periksa juga `/robots.txt`, `/sitemap.xml`, `/icon`, `/og?lang=id` dan `/og?lang=en&project=fleetdinas`.

## Deployment ke Vercel

1. Setelah siap memublikasikan, simpan proyek di repositori Git milik Anda dengan `package-lock.json`. Hindari memasukkan folder hasil build, `.qa`, kredensial, atau berkas privat.
2. Buka [New Project di Vercel](https://vercel.com/new), hubungkan penyedia Git, impor repositori dan pilih preset Next.js. Gunakan direktori yang memuat `package.json` sebagai root. Lihat [panduan deployment dari dashboard](https://vercel.com/docs/getting-started-with-vercel#deploy-from-the-dashboard).
3. Isi `NEXT_PUBLIC_SITE_URL` dengan origin HTTPS produksi jika sudah ada domain, misalnya `https://nama-domain-anda.com`. Nilai ini dipakai untuk canonical, sitemap, robots, gambar sosial dan JSON-LD. Jika kosong, aplikasi mencoba `VERCEL_PROJECT_PRODUCTION_URL`, lalu alamat localhost. Lihat [pengelolaan variabel lingkungan](https://vercel.com/docs/environment-variables/managing-environment-variables).
4. Pilih **Deploy** ketika data siap dibagikan. Jika domain baru diatur kemudian, perbarui variabel dan lakukan deployment ulang. Periksa gambar berbagi, metadata dan tautan pada URL produksi.

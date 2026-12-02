<div align="center">
  <img src="./public/logo/uialogo.png" alt="Logo Universitas Islam As-Syafi'iyah" width="330" />
  <h1>Web Teknologi · UIA</h1>
  <p>Project Web Teknologi · Pertemuan 9–11 · Dashboard dan pengelolaan invoice.</p>
  <p>Project Ini Dalam Tahap Pengembangan.</p>
  <p>
    <img alt="Dibuat oleh Dafa Ardianto" src="https://img.shields.io/badge/Dibuat_oleh-Dafa_Ardianto-173B66?style=for-the-badge">
    <img alt="NIM 3420230004" src="https://img.shields.io/badge/NIM-3420230004-2563EB?style=for-the-badge">
    <img alt="Teknik Informatika, UIA" src="https://img.shields.io/badge/Teknik_Informatika-UIA-0F9D8A?style=for-the-badge">
    <img alt="Jumlah Tayangan" src="https://komarev.com/ghpvc/?username=dafaardnto1-web-teknologi-uia&label=Jumlah+Tayangan&color=1E40AF&style=for-the-badge">
  </p>
  <p>
    <a href="#alur-aplikasi">Jelajahi alur</a> ·
    <a href="#mulai-di-lokal">Jalankan lokal</a> ·
    <a href="#status-fitur">Status fitur</a>
  </p>
</div>

<p align="center">
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-111827?logo=next.js">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white">
  <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white">
  <img alt="Auth.js" src="https://img.shields.io/badge/Auth.js-Credentials-6D5EF5">
  <img alt="PostgreSQL" src="https://img.shields.io/badge/Database-PostgreSQL-111827?logo=postgresql&logoColor=white">
</p>

<p align="center">
  <img src="./docs/auth-flow.gif" alt="Animasi alur autentikasi dari form login hingga dashboard" width="100%">
</p>

## Tentang Proyek

Project pembelajaran Web Teknologi ini dibuat dengan Next.js App Router dan mencakup materi Pertemuan 9–11: ringkasan dashboard, pencarian serta pagination invoice, dan CRUD invoice. Pengguna masuk melalui Auth.js untuk membuka dashboard yang dilindungi autentikasi.

Database PostgreSQL diakses melalui `@vercel/postgres` dan dapat menggunakan connection string Neon. Halaman Customers masih berupa kerangka tampilan; fokus pengelolaan data saat ini adalah invoice.

## Alur Aplikasi

Animasi di atas menggambarkan alur login. Diagram berikut merangkum autentikasi dan fitur yang tersedia setelah pengguna membuka dashboard:

```mermaid
flowchart LR
    A["Form login<br/>Email + password"] --> B["Server Action<br/>authenticate()"]
    B --> C["Auth.js Credentials<br/>Validasi dengan Zod"]
    C --> D[("Vercel Postgres<br/>Cari user berdasarkan email")]
    D --> E["bcrypt<br/>Bandingkan password"]
    E --> F["Auth.js<br/>Buat sesi login"]
    F --> G{"Middleware<br/>Akses dashboard"}
    G -->|Sudah login| H["Dashboard"]
    G -->|Belum login| I["Kembali ke /login"]
    H --> J["P09 · Dashboard<br/>Revenue chart · ringkasan · invoice terbaru"]
    H --> K["P10 · Invoices<br/>Pencarian · tabel · pagination"]
    K --> L["P11 · Invoice CRUD<br/>Create · Edit · Delete"]

    classDef browser fill:#eaf2ff,stroke:#4b83d1,color:#19375f
    classDef server fill:#f0edff,stroke:#8170d4,color:#322768
    classDef database fill:#e8f7f2,stroke:#39a48d,color:#155e50
    class A,H,I browser
    class J,K,L browser
    class B,C,E,F,G server
    class D database
```

<details>
  <summary><strong>01 — Form dan Server Action</strong></summary>
  <p>Form di <code>app/login/page.tsx</code> mengirim kredensial ke <code>authenticate()</code> pada <code>app/lib/actions.ts</code>. Action ini memanggil Auth.js dan menampilkan pesan untuk kegagalan login yang dikenali.</p>
</details>

<details>
  <summary><strong>02 — Validasi, database, dan password</strong></summary>
  <p>Provider Credentials memvalidasi format email dan panjang password dengan Zod, mencari pengguna di tabel <code>users</code> melalui <code>@vercel/postgres</code>, lalu memeriksa password menggunakan <code>bcrypt.compare</code>. Password di database harus berupa hash bcrypt, bukan teks biasa.</p>
</details>

<details>
  <summary><strong>03 — Sesi dan halaman terlindungi</strong></summary>
  <p>Setelah autentikasi berhasil, konfigurasi Auth.js dan middleware membatasi akses ke rute <code>/dashboard</code>. Pengguna yang belum masuk diarahkan ke halaman login.</p>
</details>

## Status Fitur

| Area | Status |
| --- | --- |
| Halaman utama dan navigasi ke login | Tersedia |
| Login credentials dengan Auth.js | Tersedia, membutuhkan konfigurasi database |
| Proteksi rute dashboard | Tersedia |
| Pertemuan 9 · Dashboard | Chart revenue, invoice terbaru, dan kartu ringkasan |
| Pertemuan 10 · Invoices | Tabel invoice, pencarian debounce, dan pagination (6 baris per halaman) |
| Pertemuan 11 · Invoice CRUD | Buat, edit, dan hapus invoice dengan validasi Zod dan Server Actions |
| Customers | Kerangka UI; belum terhubung ke data |
| Transisi halaman dashboard | Hanya konten halaman yang bertransisi; navigasi tetap stabil |

## Teknologi

| Bagian | Teknologi |
| --- | --- |
| Framework dan routing | Next.js 16 App Router |
| Antarmuka | React 19, TypeScript, Tailwind CSS 4 |
| Autentikasi | Auth.js Credentials, Zod, bcrypt |
| Database | PostgreSQL, termasuk Neon melalui `@vercel/postgres` |
| Animasi konten | Framer Motion |

## Struktur Proyek

```text
app/
├── dashboard/
│   ├── customers/page.tsx   # Kerangka halaman Customers
│   ├── invoices/             # Daftar, pencarian, pagination, create, dan edit
│   ├── layout.tsx           # Navigasi bersama dan transisi konten
│   └── page.tsx             # Dashboard P09: chart, ringkasan, invoice terbaru
├── lib/
│   ├── actions.ts           # Server Actions autentikasi dan CRUD invoice
│   ├── data.ts              # Query dashboard, customer, dan invoice
│   └── definitions.ts       # Tipe dan skema validasi
├── login/
│   └── page.tsx             # Form login
├── ui/
│   ├── invoices/            # Form, tabel, status, dan tombol invoice
│   ├── search.tsx           # Kolom pencarian invoice
│   └── page-transition.tsx  # Animasi konten halaman
├── layout.tsx               # Root layout dan metadata
└── page.tsx                 # Halaman utama
auth.config.ts               # Aturan autentikasi dan akses rute
auth.ts                      # Provider Credentials dan lookup pengguna
middleware.ts                # Proteksi rute
scripts/seed.mjs             # Membuat tabel dan mengisi data demo
```

## Mulai di Lokal

### Prasyarat

- Node.js 20.9 atau lebih baru
- npm
- Database Postgres yang dapat diakses melalui `POSTGRES_URL`

### 1. Pasang dependensi

```bash
npm install
```

### 2. Atur environment

Buat file `.env` di root proyek. File ini digunakan Next.js dan perintah seed:

```env
AUTH_SECRET="ganti-dengan-secret-acak-yang-kuat"
POSTGRES_URL="postgres://user:password@host:5432/database"
```

Jangan commit `.env` atau membagikan nilai secret dan kredensial database.

### 3. Siapkan database

Jalankan seed untuk membuat tabel `users`, `customers`, `invoices`, dan `revenue`, lalu mengisi data demo:

```bash
npm run seed
```

Seed menyiapkan akun demo dan data invoice/dashboard. Jalankan hanya pada database development; seed dapat menulis data ke database yang ditentukan oleh `POSTGRES_URL`. Aplikasi belum menyediakan registrasi pengguna.

### 4. Jalankan aplikasi

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

### Perintah lain

```bash
npm run build   # Build produksi
npm run start   # Jalankan build produksi
```

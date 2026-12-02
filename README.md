# My Watchlist: Assignment Week 14

| Nama | NRP | Kelas |
|---|---|---|
| Silfi Rochmatul A | 5027251008 | Pemweb B |

## Deskripsi Project

My Watchlist adalah aplikasi web untuk mencatat, mengelola, dan memberi ulasan pada film maupun series yang sudah ditonton.

Pada Week 14, antarmuka dibuat ulang dengan **React** dan ditata dengan **Tailwind CSS**. Frontend ini terhubung ke backend Week 10 (Express, Prisma, dan database Neon) lewat **Fetch API**.

Alur datanya:

```
React (Fetch API) → Express → Prisma → Neon (PostgreSQL)
```

## Teknologi

| Bagian | Teknologi |
|---|---|
| Frontend | React, TypeScript, Vite, Tailwind CSS v4 |
| Backend | Express 5, TypeScript |
| ORM | Prisma 7 |
| Database | Neon (PostgreSQL) |

## Fitur

- Menampilkan daftar film dan series dari API.
- Menambah ulasan lewat form.
- Mengubah ulasan, termasuk rating kelipatan 0,5.
- Menghapus ulasan dengan konfirmasi.
- Setelah tambah, ubah, atau hapus berhasil, daftar diambil ulang dari server.
- Memfilter berdasarkan tipe dan genre, mencari judul, dan mengurutkan daftar.
- Ringkasan jumlah film, jumlah series, dan rata-rata rating.
- Pesan jika permintaan gagal: banner untuk gagal memuat, teks di bawah form untuk gagal menyimpan, dan notifikasi untuk gagal menghapus.
- Tampilan responsif untuk ponsel dan desktop.

## Struktur Project

```
.
├── client/                      # Frontend React + Tailwind (Vite)
│   ├── public/images/           # Ikon dan latar
│   ├── src/
│   │   ├── components/
│   │   │   ├── ReviewForm.tsx
│   │   │   └── ui.tsx
│   │   ├── api.ts               # Fungsi Fetch API ke backend
│   │   ├── App.tsx
│   │   ├── index.css
│   │   ├── main.tsx
│   │   └── types.ts
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts           # Proxy /reviews ke backend (port 3000)
│
├── prisma/
│   ├── migrations/
│   ├── schema.prisma
│   └── seed.ts
│
├── src/                         # Backend Express
│   ├── controllers/
│   ├── data/
│   ├── generated/prisma/
│   ├── lib/prisma.ts
│   ├── middleware/
│   ├── routes/
│   ├── app.ts
│   └── index.ts
│
├── screenshots/                 # Tangkapan layar aplikasi
├── .env.example
├── .gitignore
├── package.json
├── prisma7.config.ts
├── tsconfig.json
└── README.md
```

## Prasyarat

- Node.js 20.19 atau lebih baru
- Akun Neon dengan satu project PostgreSQL

## Instalasi dan Menjalankan

Backend dan frontend adalah dua server terpisah. **Keduanya harus menyala bersamaan.**

### 1. Clone dan masuk ke project

```bash
git clone  https://github.com/seelfie/008-pweb-week14-react-tailwind.git
cd 008-pweb-week14-react-tailwind
```

### 2. Siapkan variabel lingkungan

Salin `.env.example` menjadi `.env`, lalu isi dengan connection string dari Neon.

```bash
cp .env.example .env
```

Di Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

| Variabel | Isi |
|---|---|
| `DATABASE_URL` | connection string **pooled** (host memuat `-pooler`), dipakai server saat berjalan |
| `DIRECT_URL` | connection string **langsung** (tanpa `-pooler`), dipakai untuk migrasi |

File `.env` berisi kredensial dan tidak diunggah ke repositori.

### 3. Jalankan backend (terminal 1)

```bash
npm install
npx prisma migrate deploy
npx prisma generate
npx prisma db seed      # opsional, mengisi data awal jika tabel masih kosong
npm run dev
```

Backend berjalan di `http://localhost:3000`.

### 4. Jalankan frontend (terminal 2)

```bash
cd client
npm install
npm run dev
```

Buka alamat yang tampil di terminal, biasanya `http://localhost:5173`.

Frontend memanggil `fetch('/reviews')`. Permintaan itu diteruskan oleh Vite (lihat `client/vite.config.ts`) ke backend di port 3000, jadi tidak perlu pengaturan CORS.

## API

| Method | Endpoint | Fungsi | Status |
|---|---|---|---|
| GET | `/reviews` | Semua data tontonan | 200 |
| GET | `/reviews/:id` | Satu data berdasarkan ID | 200, 404 |
| POST | `/reviews` | Menambah data | 201, 400 |
| PUT | `/reviews/:id` | Mengubah data | 200, 400, 404 |
| DELETE | `/reviews/:id` | Menghapus data | 200, 404 |

Field data:

| Field | Aturan |
|---|---|
| `judul` | wajib diisi |
| `tipe` | `film` atau `series` |
| `genre` | Horror, Komedi, Romantis, Action, Drama, atau Thriller |
| `rating` | kelipatan 0,5 antara 0,5 dan 5 |
| `ulasan` | wajib diisi, maksimal 300 karakter |
| `tanggal_nonton` | format `yyyy-mm-dd` |
| `poster` | URL gambar, boleh kosong |

## Pengujian

Alur yang diuji:

1. Menambah satu data contoh dari form React.
2. Mengubah nilainya.
3. Memuat ulang halaman, dan perubahan tetap ada karena tersimpan di Neon.
4. Menghapus data contoh itu.
5. Memuat ulang halaman lagi, dan data tetap hilang.

## Screenshots

### Halaman utama

![Halaman utama](screenshots/halaman-utama.png)

### Menambah ulasan

![Form tambah ulasan](screenshots/tambah-ulasan.png)

![Setelah ulasan ditambahkan](screenshots/setelah-ulasan-ditambahkan.png)

### Mengubah ulasan

![Form edit ulasan](screenshots/edit-ulasan.png)

![Setelah ulasan diubah](screenshots/setelah-edit-ulasan.png)

### Menghapus ulasan

![Konfirmasi hapus ulasan](screenshots/hapus-ulasan.png)

![Setelah ulasan dihapus](screenshots/setelah-hapus-ulasan.png)

### Tampilan ponsel

![Tampilan di ponsel](screenshots/tampilan-hp.png)

### Jika Backend Dihentikan

![alt text](screenshots/backend-off.png)
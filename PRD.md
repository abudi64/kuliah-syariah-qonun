# PRD — Mufakkirah (مفكرة): Portal Mind Map & Ringkasan Kuliah Syariah dan Qonun

**Versi:** 1.0  
**Target Deployment:** Vercel (Static / SSG Publik)  
**Tech Stack:** Next.js (App Router, TypeScript) + Tailwind CSS v4  

---

## 1. Visi & Latar Belakang Produk

Mahasiswa jurusan **Syariah dan Qonun** menghadapi banyak mata kuliah berbasis kitab berbahasa Arab yang padat dalil, klasifikasi hukum, pengecualian (*istitsna'*), dan jebakan ujian (*exam traps*). Menyimpan ringkasan sebagai file HTML terpisah per mata kuliah sulit dirawat dan tidak terorganisir lintas semester.

Portal ini bertujuan menjadi **pusat belajar digital pribadi (dan publik bagi sesama mahasiswa)** yang:
1. Mengelompokkan seluruh materi kuliah secara rapi per **Semester (1–8)** dan **Mata Kuliah**.
2. Memisahkan **Mesin Viewer (UI/Engine)** dari **Data Materi (JSON/TS)** sehingga menambah mind map baru cukup dengan menambahkan 1 file data terstruktur.
3. Menyajikan setiap materi secara **Bilingual (Arab + Indonesia)** dalam dua mode: **Peta Pikiran Interaktif (Mind Map)** dan **Mode Baca & Cetak PDF (Outline)**.

---

## 2. Target Pengguna & Akses

- **Pengguna Utama:** Mahasiswa Syariah & Qonun (pemilik portal) untuk persiapan UTS/UAS.
- **Pengguna Sekunder:** Rekan kuliah yang mengakses tautan publik di Vercel.
- **Model Akses (MVP):** Statis & publik tanpa login. Progres belajar (*mastery*), pilihan bahasa, dan tema (Dark/Light) disimpan secara lokal di browser masing-masing menggunakan `localStorage` (dengan fallback aman).

---

## 3. Arsitektur Informasi & Alur Navigasi

```text
/ (Portal Beranda)
├── Filter Semester (Semua | Semester 1 .. 8)
├── Pencarian Cepat Mata Kuliah
└── Kartu Mata Kuliah (Judul AR/ID, Kategori Syariah/Qonun, Kitab/Dosen, Jumlah Topik, Progress Mastery %)
      │
      └── /materi/[slug] (Interactive Mind Map & Syarah Viewer)
            ├── Mode Mind Map (Canvas Pan/Zoom RTL + Drawer Syarah)
            └── Mode Baca & Cetak PDF (Outline Lengkap AR + ID)
```

---

## 4. Fitur Inti & Standar Kualitas (Hasil Audit v1)

Setiap mind map yang dirender oleh engine **wajib** memenuhi standar berikut:

### 4.1. Portal Beranda (`/`)
- Pengelompokan materi per **Semester** dengan filter cepat.
- Menampilkan **ringkasan progres belajar** per mata kuliah (membaca `localStorage` dari masing-masing `slug`).
- Dukungan switcher bahasa antarmuka (**العربية | Indonesia**) dan **Dark/Light Mode** yang tersimpan.

### 4.2. Mind Map Viewer (`/materi/[slug]`)
1. **Layout Pohon RTL Dinamis Tanpa Overlap:**
   - Node bertumbuh dari kanan ke kiri (RTL) secara alami untuk teks Arab.
   - Tinggi node dihitung dinamis berdasarkan konten/status subtitle bilingual sehingga **tidak pernah tumpang tindih** dan garis kurva SVG selalu tersambung presisi di tengah kartu.
2. **Navigasi Canvas Responsif (Desktop & Mobile):**
   - **Zoom-to-cursor** saat scroll mouse wheel.
   - **Pinch-to-zoom** (2 jari) dan pan (1 jari) di perangkat sentuh.
   - Tombol `+`, `−`, dan `Fit Screen` (tengah layar).
   - Perubahan tinggi viewport ringan di mobile (seperti munculnya keyboard virtual) **tidak boleh** mereset posisi pan/zoom pengguna.
3. **Drawer Syarah Bilingual (4 Tab):**
   - Tab: `الشرح العربي` (Syarah Arab + الخلاصة), `الترجمة` (Terjemahan ID), `الشرح الإندونيسي` (Syarah ID + Jebakan Ujian), dan `الكل` (Semua).
   - Di desktop, posisi drawer menyesuaikan arah baca (**kiri** saat RTL agar tidak menutupi root node di kanan; **kanan** saat LTR). Di mobile, tampil sebagai *bottom sheet* dengan backdrop.
   - Offset atas drawer selalu mengikuti tinggi aktual header (via `ResizeObserver`), sehingga tidak pernah terpotong di layar tablet.
4. **Pencarian Instan Cerdas (Arab + Indonesia):**
   - Melakukan indeks teks bersih (**strip HTML tags**) pada seluruh field (`arTitle`, `idTitle`, `arSyarah`, `arSummary`, `idTrans`, `idSyarah`, `examTrap`).
   - **Normalisasi teks Arab:** mengabaikan harakat/tashkil (`َ ُ ِ ّ ْ ً ٌ ٍ`) serta menyamakan variasi huruf (`أ إ آ ← ا`, `ة ← ه`, `ى ← ي`) agar pencarian `"الافلاس"` tetap menemukan `"الإفلاس"`.
   - Otomatis membuka (*auto-expand*) cabang yang cocok dan menyorot (*highlight*) node terkait.
5. **Pelacakan Progres (*Mastery Tracking*):**
   - Setiap node bisa ditandai "Sudah Paham / تم الفهم".
   - Tersimpan di `localStorage` per mata kuliah (`kuliah_mastery_<slug>`) dengan `try/catch` agar tidak crash pada mode privasi ketat.
6. **Mode Baca & Cetak PDF (`Ctrl+P` / `Cmd+P`):**
   - Tampilan ringkasan terstruktur 2 kolom (Arab di kanan, Terjemahan + Syarah ID + Jebakan Ujian di kiri).
   - **Selalu siap cetak** bahkan jika pengguna menekan `Ctrl+P` / `Cmd+P` langsung dari Mode Mind Map.
7. **Keamanan & Aksesibilitas:**
   - Bebas XSS: input pencarian dan teks user dirender via React text nodes (tanpa raw `innerHTML` dari input user).
   - Navigasi keyboard: `Esc` menutup drawer/search, panah `←`/`→` berpindah antar node saat drawer terbuka, atribut `aria-expanded`, `role="tablist"`, `role="tab"`, dan `aria-label` lengkap.
   - Font & CSS dibundel oleh Next.js (`next/font/google` + Tailwind build) tanpa ketergantungan Tailwind Play CDN.

---

## 5. Kontrak Skema Data Mind Map (Acuan Pembuatan Materi Baru)

Setiap mata kuliah baru **wajib** dibuat dalam 1 file TypeScript/JSON di `src/data/courses/<slug>.ts` mengikuti interface `CourseData` berikut:

```ts
export interface MindMapNode {
  id: string;              // Unik dalam satu matkul, mis. 'root', 'b1', 'b1_1', 'b1_1_1'
  branch: string;          // Key cabang untuk pewarnaan, mis. 'root' | 'b1' | 'b2' | 'b3' | 'b4'
  arTitle: string;         // Judul singkat dalam Bahasa Arab
  idTitle: string;         // Judul singkat dalam Bahasa Indonesia
  arSyarah: string;        // Penjelasan detail Arab (mendukung tag aman: <p>, <ul>, <ol>, <li>, <strong>, <em>, <br>)
  arSummary?: string;      // Ringkasan 1-2 kalimat Arab (الخلاصة)
  idTrans: string;         // Terjemahan setia ke Bahasa Indonesia (HTML terbatas)
  idSyarah: string;        // Penjelasan praktis, contoh kasus, tips hafalan (HTML terbatas)
  examTrap?: string;       // Peringatan jebakan ujian / soal Benar-Salah (opsional)
  children?: MindMapNode[];
}

export interface BranchMeta {
  id: string;              // 'root' | 'b1' | 'b2' | ...
  hex: string;             // Kode warna hex kontras tinggi
  arLabel: string;         // Label cabang (Arab)
  idLabel: string;         // Label cabang (Indonesia)
  shortArLabel?: string;   // Label singkat untuk legend (Arab)
  shortIdLabel?: string;   // Label singkat untuk legend (Indonesia)
}

export interface CourseData {
  slug: string;            // URL slug unik, mis. 'hukum-dagang-saudi'
  semester: number;        // 1 s.d. 8
  category: 'Qonun' | 'Syariah' | 'Umum';
  examTag?: string;        // Mis. 'UAS', 'UTS', 'UAS & UTS'
  arTitle: string;         // Nama mata kuliah (Arab)
  idTitle: string;         // Nama mata kuliah (Indonesia)
  descriptionAr: string;   // Deskripsi singkat (Arab)
  descriptionId: string;   // Deskripsi singkat (Indonesia)
  reference?: string;      // Nama kitab / penulis / dosen
  branches: BranchMeta[];  // Daftar warna & label cabang
  tree: MindMapNode;       // Node akar (root) beserta seluruh turunannya
}
```

### Checklist Menambah Mind Map Baru
1. Buat file baru di `src/data/courses/<nama-matkul>.ts` sesuai skema `CourseData`.
2. Daftarkan di `src/data/courses/index.ts`.
3. Jalankan `npm run build` untuk memastikan validasi TypeScript dan static generation (`/materi/[slug]`) lolos tanpa error.
4. Commit & push ke GitHub → Vercel otomatis deploy.

---

## 6. Roadmap Pengembangan

- **Fase 1 (MVP — Saat Ini):**
  - Portal Semester (1–8) + Viewer Mind Map Next.js yang sudah memperbaiki seluruh temuan audit.
  - Materi pertama: **Semester 3 — Hukum Dagang Arab Saudi (القانون التجاري السعودي)** (36 node).
  - Deploy statis di Vercel.
- **Fase 2 (Pengembangan Lanjutan — Opsional):**
  - Pencarian global lintas semua mata kuliah dari halaman beranda.
  - Mode Kuis / Flashcard otomatis dari field `examTrap` dan `arSummary`.
  - Ekspor/Impor progres belajar (JSON backup) atau sinkronisasi akun jika dibutuhkan.

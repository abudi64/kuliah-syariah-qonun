# DESIGN.md — Panduan Sistem Desain Portal Syariah & Qonun

Dokumen ini menjadi acuan visual, tipografi, tata letak, dan perilaku interaksi untuk seluruh halaman Portal Kuliah serta setiap Mind Map yang akan ditambahkan ke depannya.

---

## 1. Filosofi Desain

- **Kejelasan Akademik (Academic Clarity):** Materi hukum & syariah sarat teks bilingual (Arab & Indonesia). Antarmuka harus tenang, bersih, kontras tinggi, dan minim distraksi visual.
- **Bilingual-First (RTL & LTR Seimbang):** Bahasa Arab bukan tempelan — teks Arab memiliki font, ukuran, dan `line-height` khusus agar nyaman dibaca lama menjelang ujian, berdampingan rapi dengan teks Latin Indonesia.
- **Konsistensi Kode Warna Cabang:** Setiap cabang utama (*Bab / Mihwar*) memiliki 1 warna aksen konsisten pada border node, garis konektor SVG, tombol expand/collapse, badge drawer, dan kartu mode cetak.

---

## 2. Tipografi

Seluruh font dimuat melalui `next/font/google` (terbundel & optimal, tanpa layout shift):

| Peran | Font Family | Penggunaan | Spesifikasi |
| :--- | :--- | :--- | :--- |
| **Judul Arab** | `Cairo` (`600, 700, 800`) | Judul halaman AR, judul node mind map, heading drawer | `dir="rtl"`, `leading-snug` |
| **Isi Syarah Arab** | `Noto Naskh Arabic` (`400, 500, 600, 700`) | Paragraf & poin syarah Arab, `الخلاصة` | `16.5px`, `line-height: 1.95`, `dir="rtl"` |
| **UI & Teks Indonesia** | `Plus Jakarta Sans` (`400, 500, 600, 700`) | Label UI ID, subtitle node, terjemahan, syarah ID, jebakan ujian | `14px`, `line-height: 1.65`, `dir="ltr"` |

---

## 3. Palet Warna & Tema (Light & Dark Mode)

Dark mode menggunakan strategi class (`html.dark`) yang disimpan di `localStorage` dan menghormati `prefers-color-scheme` saat kunjungan pertama.

### 3.1. Warna Permukaan (Surface)
| Token | Light Mode | Dark Mode | Penggunaan |
| :--- | :--- | :--- | :--- |
| Canvas Background | `#f8fafc` (`slate-50`) | `#0f172a` (`slate-900`) | Latar belakang kanvas mind map |
| Dot Grid | `#cbd5e1` (`slate-300`) | `#334155` (`slate-700`) | Pola titik 24×24px pada kanvas |
| Card / Surface | `#ffffff` | `#1e293b` (`slate-800`) | Kartu node, kartu matkul, panel |
| Border | `#e2e8f0` (`slate-200`) | `#334155` (`slate-700`) | Garis batas kartu & pembatas |

### 3.2. Palet Aksen Cabang Standar
Gunakan urutan warna berikut saat mendefinisikan `branches` pada mata kuliah baru (teruji kontras tinggi di Light & Dark Mode):

| Cabang | Warna Hex | Nama | Penggunaan |
| :--- | :--- | :--- | :--- |
| `root` | `#1e3a5f` | Deep Navy | Node utama / identitas portal |
| `b1` | `#0f766e` | Deep Teal | Bab / Pilar 1 |
| `b2` | `#2563eb` | Royal Blue | Bab / Pilar 2 |
| `b3` | `#b45309` | Warm Amber | Bab / Pilar 3 |
| `b4` | `#7c3aed` | Deep Violet | Bab / Pilar 4 (jika ada) |
| `b5` | `#be123c` | Crimson Rose | Bab / Pilar 5 (jika ada) |

### 3.3. Warna Semantik
- **Paham / Mastery:** Emerald (`emerald-500` / `emerald-600`).
- **Jebakan Ujian (`examTrap`):** Amber (`amber-50` + border `amber-300` di light; `amber-950/40` + border `amber-700/70` di dark).
- **Highlight Pencarian:** Ring `amber-500` dengan `box-shadow` menyala.

---

## 4. Anatomi Komponen

### 4.1. Header & Toolbar (`#top-header`)
- Sticky/fixed di atas dengan latar `backdrop-blur`.
- Tinggi header dipantau dengan `ResizeObserver` dan diekspos sebagai CSS variable `--header-h` sehingga kanvas, mode baca, dan drawer selalu berada tepat di bawah header di semua ukuran layar.
- Urutan kontrol standar:
  1. Tombol kembali ke Portal + Judul Matkul + Progress Bar Mastery.
  2. Instant Search Bar (dengan counter jumlah hasil & tombol clear).
  3. Language Pill Switcher `[ العربية | Indonesia ]`.
  4. Toggle Label Bilingual pada Node.
  5. Switch Mode (`Mode Baca` ↔ `Mind Map`).
  6. `Buka Semua` / `Tutup Semua` (desktop/tablet).
  7. Dark/Light Mode Toggle.

### 4.2. Node Mind Map
- Lebar tetap: `264px` (cukup lega untuk judul Arab tanpa terlalu banyak wrapping).
- Tinggi dinamis: dihitung dari estimasi/pengukuran baris teks + badge + subtitle bilingual (minimal `88px` saat ringkas, `114px+` saat subtitle ID aktif) dengan `V_GAP = 20px` agar tidak pernah overlap.
- Border kanan (`border-right: 5px solid <branch.hex>`) sebagai penanda cabang.
- Tombol expand/collapse (`−` atau `+N`) berbentuk lingkaran `28×28px` di sisi kiri kartu (karena aliran pohon RTL).
- Dapat diakses via keyboard (`role="button"`, `tabIndex={0}`, `Enter`/`Space`).

### 4.3. Detail Syarah Drawer
- **Mobile (`< 640px`):** Bottom sheet (`82vh`, `rounded-t-3xl`) dengan backdrop gelap.
- **Desktop (`>= 640px`):** Side panel selebar `480px` (`lg: 540px`).
  - Saat mode **Arab (RTL):** muncul dari sisi **kiri** (`left-0`) agar tidak menutupi root & cabang utama yang berada di kanan.
  - Saat mode **Indonesia (LTR):** muncul dari sisi **kanan** (`right-0`).
- **Footer Drawer:** Tombol `Sebelumnya` (arah panah sesuai RTL/LTR), tombol utama `Tandai Sudah Paham`, dan `Berikutnya`.

### 4.4. Mode Baca & Cetak (`@media print`)
- Grid 2 kolom di layar lebar (`lg:grid-cols-2`): Syarah Arab + الخلاصة di satu sisi, Terjemahan + Syarah ID + Jebakan Ujian di sisi lain.
- Saat mencetak (`window.print()` atau `Ctrl+P`), header, kanvas, kontrol zoom, dan drawer otomatis disembunyikan (`no-print`), sementara seluruh kartu materi dicetak rapi dengan `break-inside: avoid` dan latar putih bersih.

---

## 5. Aturan Responsif & Aksesibilitas

- **Touch Friendly:** Target sentuh minimal `32×32px` hingga `40×40px`; dukungan penuh *1-finger pan* dan *2-finger pinch-to-zoom*.
- **Keyboard Shortcuts:**
  - `Esc`: Menutup drawer atau dropdown pencarian.
  - `ArrowLeft` / `ArrowRight`: Pindah node sebelumnya/berikutnya saat drawer terbuka (menyesuaikan arah RTL/LTR).
  - `/`: Fokus cepat ke kotak pencarian (saat tidak sedang mengetik di input).
- **Kontras & Fokus:** Semua tombol interaktif wajib memiliki state `:focus-visible` yang jelas.

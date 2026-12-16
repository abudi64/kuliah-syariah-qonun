# DESIGN.md — Panduan Sistem Desain Mufakkirah (مفكرة)

Dokumen ini menjadi acuan visual, tipografi, tata letak, interaksi mobile-first, dan standar aksesibilitas untuk seluruh halaman Portal Kuliah serta setiap Mind Map yang ditambahkan ke depannya.

---

## 1. Filosofi Desain

- **Kejelasan Akademik (Academic Clarity):** Materi hukum & syariah sarat teks bilingual (Arab & Indonesia). Antarmuka harus tenang, bersih, kontras tinggi, dan minim distraksi visual.
- **Bilingual-First (RTL & LTR Seimbang):** Bahasa Arab bukan tempelan — teks Arab memiliki font, ukuran, dan `line-height` khusus agar nyaman dibaca lama menjelang ujian, berdampingan rapi dengan teks Latin Indonesia.
- **Mobile-First Ergonomics:** Seluruh pengalaman membaca, mencari, menggeser kanvas, dan menandai penguasaan materi wajib terasa natural di layar ponsel (`360–430px`) dengan ruang baca maksimal, gestur sentuh mulus, dan dukungan *safe area* iOS/Android.
- **Konsistensi Kode Warna Cabang:** Setiap cabang utama (*Bab / Mihwar*) memiliki 1 warna aksen konsisten pada border node, garis konektor SVG, tombol expand/collapse, badge drawer, dan kartu mode cetak.

---

## 2. Tipografi

Seluruh font dimuat melalui `next/font/google` (terbundel & optimal, tanpa layout shift):

| Peran | Font Family | Penggunaan | Spesifikasi |
| :--- | :--- | :--- | :--- |
| **Judul Arab** | `Cairo` (`500, 600, 700, 800`) | Judul halaman AR, judul node mind map, heading drawer | `dir="rtl"`, `leading-snug` |
| **Isi Syarah Arab** | `Noto Naskh Arabic` (`400, 500, 600, 700`) | Paragraf & poin syarah Arab, `الخلاصة` | `16.5px`, `line-height: 1.95`, `dir="rtl"` |
| **UI & Teks Indonesia** | `Plus Jakarta Sans` (`400, 500, 600, 700`) | Label UI ID, subtitle node, terjemahan, syarah ID, jebakan ujian | `14px`, `line-height: 1.65`, `dir="ltr"` |

### Aturan Input Mobile
- Seluruh `<input>` pencarian wajib memakai `text-base sm:text-sm` (`16px` di mobile, `14px` di desktop) agar **tidak memicu auto-zoom paksa di iOS Safari**.

---

## 3. Palet Warna, Tema & Anti-FOUC

- Dark mode menggunakan strategi class (`html.dark`) yang disimpan di `localStorage` (`kuliah_theme_v1`) dan menghormati `prefers-color-scheme` saat kunjungan pertama.
- Preferensi bahasa & arah dokumen (`lang` & `dir`, `kuliah_ui_lang_v1`) serta tema gelap diterapkan melalui **skrip sinkron di `<head>`** (`src/app/layout.tsx`) sebelum *first paint* untuk mencegah kilatan putih/RTL (FOUC).
- Export `viewport` menetapkan `viewportFit: 'cover'` serta `themeColor` adaptif (`#f8fafc` terang / `#0f172a` gelap).

### 3.1. Warna Permukaan (Surface)
| Token | Light Mode | Dark Mode | Penggunaan |
| :--- | :--- | :--- | :--- |
| Canvas Background | `#f8fafc` (`slate-50`) | `#0f172a` (`slate-900`) | Latar belakang kanvas mind map |
| Dot Grid | `#cbd5e1` (`slate-300`) | `#334155` (`slate-700`) | Pola titik 24×24px pada kanvas |
| Card / Surface | `#ffffff` | `#1e293b` (`slate-800`) / `#0f172a` (`slate-900`) | Kartu node, kartu matkul, panel |
| Border | `#e2e8f0` (`slate-200`) | `#334155` (`slate-700`) / `#1e293b` (`slate-800`) | Garis batas kartu & pembatas |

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
- **Highlight Pencarian:** Ring `amber-500` dengan `box-shadow` menyala (`.node-search-match`).

---

## 4. Anatomi Komponen

### 4.1. Portal Beranda (`PortalHome`)
- **Top Navbar:** Sticky 1 baris ringkas di semua ukuran layar (`min-w-0 flex-1` + `truncate` pada judul; subtitle tampil mulai `sm+`), dilengkapi switcher bahasa dan tombol tema berukuran minimal `36–40px`.
- **Pencarian & Filter Semester:**
  - Kotak pencarian `text-base sm:text-sm` dengan tombol clear `36×36px`.
  - Barisan pill semester menggunakan **horizontal scroll strip** di mobile (`overflow-x-auto no-scrollbar flex-nowrap`) agar daftar mata kuliah langsung terlihat *above the fold*, dan otomatis menjadi `sm:flex-wrap` di layar lebar.
  - Kontras pill semester kosong dijaga minimal WCAG AA (`text-slate-600 dark:text-slate-400`).
- **Kartu Mata Kuliah:** Judul Arab/Indonesia dapat langsung diklik menuju Mind Map selain tombol CTA utama (`min-h-[40px]`), disertai indikator progress penguasaan dan pill warna cabang.

### 4.2. Header & Toolbar Mind Map (`ViewerHeader`)
- Sticky/fixed di atas dengan latar `backdrop-blur`. Tinggi header dipantau dengan `ResizeObserver` sehingga kanvas, mode baca, dan drawer selalu berada tepat di bawah header.
- **Desktop (`>= lg`):** 1 baris penuh berisi:
  1. Tombol Kembali ke Portal + Judul Matkul + Progress Bar Mastery.
  2. Instant Search Bar (dengan counter jumlah hasil & tombol clear `36×36px`).
  3. Language Pill Switcher `[ العربية | Indonesia ]`.
  4. Toggle Label Bilingual pada Node.
  5. Switch Mode (`Mode Baca` ↔ `Peta Pikiran`).
  6. `Buka Semua` / `Tutup Semua`.
  7. Dark/Light Mode Toggle.
- **Mobile (`< lg`):** 1 baris ringkas (~58px) agar 85%+ layar tetap milik kanvas:
  1. Tombol Kembali (`40×40px`) + Judul (`truncate`) + Progress Bar ringkas.
  2. Tombol Ikon Search Toggle (`40×40px`, dengan badge counter jika query aktif) yang membuka baris pencarian lipat hanya saat dibutuhkan.
  3. Tombol Mode Baca / Peta (`min-h-[40px]`).
  4. Tombol Menu Overflow (`⋮`, `40×40px`) yang membuka popover pengaturan: Switcher Bahasa, Toggle Label Bilingual, `Buka Semua` / `Tutup Semua`, dan Dark/Light Mode.

### 4.3. Kanvas & Node Mind Map (`MindMapViewer`)
- **Pembingkaian Awal & Rotasi Adaptif:**
  - **Desktop (`>= 640px`, tinggi `> 520px`):** `fitToScreen()` menampilkan keseluruhan peta secara proporsional.
  - **Mobile Portrait (`< 640px`):** Memfokuskan tampilan awal pada node `root` dan cabang pertamanya pada skala terbaca (`0.78`) di sisi kanan viewport.
  - **Mobile Landscape (`max-height: 520px` / variant `short:`):** Memfokuskan node `root` di tengah vertikal pada skala `0.70`, serta otomatis *re-frame* saat ponsel diputar (*portrait ↔ landscape*) tanpa me-reset zoom ketika keyboard virtual muncul.
- **Gestur Sentuh & Navigasi:**
  - **1-Finger Pan dari mana saja:** Dapat digeser walau sentuhan dimulai di atas kartu node menggunakan *drag threshold* `8px` (geser `>= 8px` = pan kanvas; tap `< 8px` = buka drawer).
  - **2-Finger Pinch-to-Zoom + Pan:** Skala mengikuti jarak dua jari sekaligus menggeser titik tengah (*midpoint*) secara real-time, dengan transisi mulus bila satu jari dilepas.
  - **Kontrol Zoom & Legenda:** Kontrol zoom menghormati `env(safe-area-inset-bottom)` & `env(safe-area-inset-left)` dengan ukuran ringkas pada mode `short:`. Legenda cabang hanya tampil pada layar lebar dan tinggi (`hidden lg:flex short:hidden`) agar tidak bertabrakan dengan kontrol zoom di mobile landscape.
- **Struktur Node:**
  - Lebar tetap `264px` dengan tinggi dinamis (`estimateNodeHeight`, minimal `88px`, `V_GAP = 20px`) agar tidak pernah tumpang tindih.
  - Border kanan (`border-right: 5px solid <branch.hex>`) sebagai penanda cabang.
  - **Bebas Nested Interactive Elements:** Kartu node menggunakan `<button>` semantik dan tombol expand/collapse ditempatkan sebagai elemen *sibling* di dalam wrapper posisi absolut.
  - Tombol expand/collapse (`−` atau `+N`) berukuran visual `32×32px` dengan **hit-area sentuh `48×48px`** (`before:-inset-2`).

### 4.4. Detail Syarah Drawer (`SyarahDrawer`)
- **Mobile Portrait (`< 640px`, tinggi `> 520px`):**
  - Bottom sheet setinggi `85dvh` (`rounded-t-3xl`) dengan backdrop gelap dan `overscroll-contain` pada area scroll.
  - **Swipe-Down to Close:** Menarik *grab handle* atau header drawer ke bawah (> `90px`) menutup drawer secara langsung.
  - **4 Tab Tampilan:** Dapat di-scroll horizontal secara halus tanpa memotong label di layar `360px`, dan menjadi `sm:grid-cols-4` di layar lebih besar.
  - **Footer Aman & Lega:** Padding bawah `pb-[max(0.75rem,env(safe-area-inset-bottom))]`, seluruh tombol `min-h-[44px]`, tombol `Sebelumnya` / `Berikutnya` menggunakan ikon panah ringkas di `< 640px` agar tombol utama `Tandai Sudah Paham` selalu muat satu baris.
- **Mobile Landscape (`max-height: 520px` / `short:`):**
  - Side panel penuh dari atas ke bawah (`top-0 bottom-0`, `w-[min(460px,90vw)]`) dengan backdrop gelap agar bisa ditutup dengan tap di luar.
  - Header diringkas menjadi 1 baris tipis (4 tab + tombol tutup `✕`), sedangkan badge cabang dan judul Arab/ID ikut di-scroll di bagian atas body sehingga ~73% tinggi layar tersedia untuk membaca syarah.
  - Footer dirampingkan (`min-h-[38px]`) dengan padding *safe area* bawah dan tepi horizontal (`env(safe-area-inset-left/right)`).
- **Desktop (`>= 640px`, tinggi `> 520px`):** Side panel selebar `480px` (`lg: 540px`):
  - Saat mode **Arab (RTL):** muncul dari sisi **kiri** (`left-0`) agar tidak menutupi root & cabang utama yang berada di kanan.
  - Saat mode **Indonesia (LTR):** muncul dari sisi **kanan** (`right-0`).

### 4.5. Mode Baca & Cetak (`OutlineView` & `@media print`)
- **Normal Document Flow:** Dirender dalam aliran dokumen normal (`padding-top: var(--header-h)` dan *safe-area bottom padding*), bukan container `fixed overflow-y-auto`, sehingga address bar browser mobile dapat *auto-hide* saat scroll dan *tap status bar to scroll top* bekerja natural.
- **Kartu & Tabel Responsif:** Menggunakan `border-inline-start: 6px` yang adaptif RTL/LTR, grid 2 kolom di layar lebar (`lg:grid-cols-2`), serta tabel perbandingan dengan `overflow-x: auto`, `-webkit-overflow-scrolling: touch`, dan `min-width: 96px` per sel.
- **Cetak (`@media print`):** Header, kanvas, kontrol zoom, dan drawer disembunyikan (`.no-print`), sementara `#print-outline-view` selalu mencetak ringkasan bilingual lengkap dengan `break-inside: avoid` dan latar putih bersih dari mode mana pun.

---

## 5. Aturan Performa, Responsif & Aksesibilitas

### 5.1. Arsitektur & Performa
- Sub-komponen berat (`ViewerHeader`, `OutlineView`, `SyarahDrawer`) dipisah ke `src/components/viewer/` dan dibungkus `React.memo` agar pembaruan `transform` pan/zoom 60fps tidak memicu re-render daftar kartu outline.
- Aksi *viewport* pasca perubahan pohon (`expandAll`, `collapseAll`, lompat dari pencarian, Prev/Next) dijalankan melalui *deferred effect* setelah `layout` terhitung ulang untuk mencegah *stale closure*.

### 5.2. Target Sentuh & Safe Area
- Target sentuh mobile minimal `40–44px` (`min-h-[40px]` hingga `min-h-[44px]`).
- Seluruh kontrol dan kontainer wajib menghormati `env(safe-area-inset-bottom)` serta `env(safe-area-inset-left/right)` untuk notch/Dynamic Island pada posisi landscape.
- Menu overflow dan dropdown pencarian wajib membatasi tinggi terhadap `100dvh` (`overflow-y-auto overscroll-contain`) agar tidak terpotong di layar pendek.

### 5.3. Aksesibilitas (WCAG AA)
- **Focus Indicator:** Semua tombol, tautan, dan node interaktif wajib memiliki `:focus-visible` (`focus-visible:ring-2` / `focus-visible:ring-4`).
- **Semantik ARIA:**
  - Drawer menggunakan `role="dialog"`, `aria-modal`, `aria-labelledby`, dan `pointer-events-none` saat tertutup.
  - Tombol toggle (bahasa, filter semester, label bilingual, mode baca, tandai paham) menggunakan `aria-pressed`.
  - Tombol ikon saja wajib memiliki `aria-label`; SVG dekoratif diberi `aria-hidden="true"`.
- **Keyboard Shortcuts:**
  - `Esc`: Menutup dropdown pencarian atau drawer.
  - `ArrowLeft` / `ArrowRight`: Pindah node sebelumnya/berikutnya saat drawer terbuka (menyesuaikan arah RTL/LTR).
  - `/`: Fokus cepat ke kotak pencarian (saat tidak sedang mengetik di input).

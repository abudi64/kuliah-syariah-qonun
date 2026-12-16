import { UiLang } from '@/types/course';

export interface UiStrings {
  portalTitle: string;
  portalSubtitle: string;
  portalSearchPlaceholder: string;
  allSemesters: string;
  semesterLabel: (n: number) => string;
  topicsCount: (n: number) => string;
  openMindMap: string;
  backToPortal: string;
  emptySemester: string;
  searchPlaceholder: string;
  searchNoResults: (q: string) => string;
  progressLabel: (done: number, total: number, pct: number) => string;
  readMode: string;
  mapMode: string;
  expandAll: string;
  collapseAll: string;
  subShow: string;
  subHide: string;
  fitScreen: string;
  legTrap: string;
  trapBadge: string;
  understoodBadge: string;
  tabAr: string;
  tabTrans: string;
  tabId: string;
  tabAll: string;
  prevBtn: string;
  nextBtn: string;
  markDone: string;
  markedDone: string;
  outlineTitlePrefix: string;
  outlineSubtitle: string;
  printBtn: string;
  secArTitle: string;
  secSummary: string;
  secTransTitle: string;
  secIdTitle: string;
  secTrapTitle: string;
  closeLabel: string;
  clearSearchLabel: string;
  toggleThemeLabel: string;
  zoomInLabel: string;
  zoomOutLabel: string;
  referenceLabel: string;
  searchToggleLabel: string;
  menuLabel: string;
  settingsTitle: string;
  expandBranchLabel: string;
  collapseBranchLabel: string;
  prevAriaLabel: string;
  nextAriaLabel: string;
  scrollTableHint: string;
}

export const UI_STRINGS: Record<UiLang, UiStrings> = {
  ar: {
    portalTitle: 'مفكرة — خرائط وملخصات الشريعة والقانون',
    portalSubtitle: 'منصة تفاعلية لملخصات وخرائط المقررات الدراسية مرتبة حسب الفصول الدراسية',
    portalSearchPlaceholder: 'ابحث عن مقرر أو كتاب...',
    allSemesters: 'جميع الفصول',
    semesterLabel: (n) => `الفصل الدراسي ${n}`,
    topicsCount: (n) => `${n} محوراً`,
    openMindMap: 'فتح الخريطة الذهنية',
    backToPortal: 'المقررات',
    emptySemester: 'لا توجد مقررات مضافة في هذا الفصل بعد.',
    searchPlaceholder: 'ابحث في المقرر (بالعربية أو الإندونيسية)...',
    searchNoResults: (q) => `لا توجد نتائج مطابقة لـ "${q}"`,
    progressLabel: (done, total, pct) => `${done}/${total} تم الفهم (${pct}%)`,
    readMode: 'وضع القراءة',
    mapMode: 'الخريطة الذهنية',
    expandAll: 'فتح الكل',
    collapseAll: 'طي الكل',
    subShow: 'الترجمة: ظاهرة',
    subHide: 'الترجمة: مخفية',
    fitScreen: 'توسيط الشاشة',
    legTrap: '⚠️ تنبيه اختباري',
    trapBadge: '⚠️ تنبيه',
    understoodBadge: '✓ تم الفهم',
    tabAr: 'الشرح العربي',
    tabTrans: 'الترجمة',
    tabId: 'الشرح الإندونيسي',
    tabAll: 'الكل',
    // Fixed RTL arrow directions: in RTL prev is on the right (→) and next is on the left (←)
    prevBtn: '→ السابق',
    nextBtn: 'التالي ←',
    markDone: 'تحديد كمفهوم',
    markedDone: 'تم الفهم ✓',
    outlineTitlePrefix: 'الملخص الشامل —',
    outlineSubtitle: 'وضع القراءة والطباعة (الشرح العربي + الترجمة والشرح الإندونيسي)',
    printBtn: 'طباعة / حفظ PDF',
    secArTitle: 'الشرح العربي المفصّل',
    secSummary: '📌 الخلاصة:',
    secTransTitle: 'الترجمة الإندونيسية (Terjemahan ID)',
    secIdTitle: 'الشرح الإندونيسي (Syarah ID)',
    secTrapTitle: '⚠️ تنبيهات اختبارية / Jebakan Ujian',
    closeLabel: 'إغلاق',
    clearSearchLabel: 'مسح البحث',
    toggleThemeLabel: 'تبديل الوضع الليلي والنهاري',
    zoomInLabel: 'تكبير',
    zoomOutLabel: 'تصغير',
    referenceLabel: 'المرجع:',
    searchToggleLabel: 'بحث في المقرر',
    menuLabel: 'خيارات العرض',
    settingsTitle: 'إعدادات العرض',
    expandBranchLabel: 'فتح الفرع',
    collapseBranchLabel: 'طي الفرع',
    prevAriaLabel: 'المحور السابق',
    nextAriaLabel: 'المحور التالي',
    scrollTableHint: 'اسحب الجدول أفقياً',
  },
  id: {
    portalTitle: 'Mufakkirah — Catatan & Mind Map Syariah & Qonun',
    portalSubtitle: 'Kumpulan mind map interaktif & ringkasan bilingual per semester',
    portalSearchPlaceholder: 'Cari mata kuliah atau kitab...',
    allSemesters: 'Semua Semester',
    semesterLabel: (n) => `Semester ${n}`,
    topicsCount: (n) => `${n} topik`,
    openMindMap: 'Buka Mind Map',
    backToPortal: 'Daftar Matkul',
    emptySemester: 'Belum ada materi pada semester ini.',
    searchPlaceholder: 'Cari materi (Arab / Indonesia)...',
    searchNoResults: (q) => `Tidak ditemukan materi untuk "${q}"`,
    progressLabel: (done, total, pct) => `${done}/${total} Paham (${pct}%)`,
    readMode: 'Mode Baca',
    mapMode: 'Peta Pikiran',
    expandAll: 'Buka Semua',
    collapseAll: 'Tutup Semua',
    subShow: 'Label ID: Aktif',
    subHide: 'Label ID: Mati',
    fitScreen: 'Pas Layar',
    legTrap: '⚠️ Jebakan Ujian',
    trapBadge: '⚠️ Trap',
    understoodBadge: '✓ Paham',
    tabAr: 'الشرح العربي',
    tabTrans: 'Terjemahan ID',
    tabId: 'Syarah ID',
    tabAll: 'Semua',
    prevBtn: '← Sebelumnya',
    nextBtn: 'Berikutnya →',
    markDone: 'Tandai Sudah Paham',
    markedDone: 'Sudah Paham ✓',
    outlineTitlePrefix: 'Ringkasan Lengkap —',
    outlineSubtitle: 'Mode Baca & Cetak (Syarah Arab + Terjemahan & Syarah Indonesia)',
    printBtn: 'Cetak / Simpan PDF',
    secArTitle: 'الشرح العربي المفصّل (Syarah Arab)',
    secSummary: '📌 الخلاصة (Kesimpulan):',
    secTransTitle: 'Terjemahan Bahasa Indonesia',
    secIdTitle: 'Syarah & Pemahaman (Indonesia)',
    secTrapTitle: '⚠️ Jebakan Ujian / تنبيهات اختبارية',
    closeLabel: 'Tutup',
    clearSearchLabel: 'Hapus pencarian',
    toggleThemeLabel: 'Ganti mode gelap/terang',
    zoomInLabel: 'Perbesar',
    zoomOutLabel: 'Perkecil',
    referenceLabel: 'Referensi:',
    searchToggleLabel: 'Cari materi',
    menuLabel: 'Opsi tampilan',
    settingsTitle: 'Pengaturan Tampilan',
    expandBranchLabel: 'Buka cabang',
    collapseBranchLabel: 'Tutup cabang',
    prevAriaLabel: 'Topik sebelumnya',
    nextAriaLabel: 'Topik berikutnya',
    scrollTableHint: 'Geser tabel ke samping',
  },
};

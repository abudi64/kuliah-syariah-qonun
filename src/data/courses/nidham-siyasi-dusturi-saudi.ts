import { CourseData } from '@/types/course';

export const nidhamSiyasiDusturiSaudi: CourseData = {
  slug: 'nidham-siyasi-dusturi-saudi',
  semester: 3,
  category: 'Qonun',
  examTag: 'UAS',
  arTitle: 'النظام السياسي والدستوري للمملكة العربية السعودية',
  idTitle: 'Sistem Politik dan Konstitusi Kerajaan Arab Saudi',
  descriptionAr:
    'مراجعة شاملة للمبادئ العامة للقانون الدستوري والنظم السياسية، وبناء الدولة العربية السعودية ونظامها الأساسي للحكم وفق الأجزاء المقررة في المنهج.',
  descriptionId:
    'Ringkasan lengkap & peta pikiran: pemetaan silabus aktif, Prinsip Umum Hukum Konstitusi & Sistem Politik (Bab 1), serta Sistem Politik & Konstitusi Arab Saudi (Bab 2).',
  branches: [
    {
      id: 'root',
      hex: '#1e3a5f',
      arLabel: 'المحور الرئيسي',
      idLabel: 'Topik Utama',
    },
    {
      id: 'b0',
      hex: '#0f766e',
      arLabel: 'الأجزاء المحذوفة والمقررة في المنهج',
      idLabel: 'Bagian Dihapus & Ditetapkan (Silabus)',
      shortArLabel: 'المنهج المقرر',
      shortIdLabel: 'Cakupan Silabus',
    },
    {
      id: 'b1',
      hex: '#2563eb',
      arLabel: 'الباب الأول: المبادئ العامة للقانون الدستوري والنظم السياسية',
      idLabel: 'Bab 1: Prinsip Umum Hukum Konstitusi & Sistem Politik',
      shortArLabel: 'المبادئ العامة',
      shortIdLabel: 'Prinsip Umum',
    },
    {
      id: 'b2',
      hex: '#b45309',
      arLabel: 'الباب الثاني: بناء الدولة العربية السعودية ونظامها السياسي والدستوري',
      idLabel: 'Bab 2: Pembangunan Negara & Konstitusi Arab Saudi',
      shortArLabel: 'النظام السعودي',
      shortIdLabel: 'Konstitusi Saudi',
    },
  ],
  tree: {
    id: 'root',
    branch: 'root',
    arTitle: 'النظام السياسي والدستوري للمملكة العربية السعودية',
    idTitle: 'Sistem Politik dan Konstitusi Kerajaan Arab Saudi',
    arSyarah: `
      <p>يتناول هذا المقرر دراسة الإطار النظري العام لـ<strong>القانون الدستوري والنظم السياسية</strong>، ثم تطبيقه على <strong>المملكة العربية السعودية</strong> من حيث نشأة قانونها الدستوري، ومقومات قيامها كدولة حديثة، وسمات ومبادئ <strong>النظام الأساسي للحكم</strong> الصادر عام 1412هـ.</p>
      <p>تتوزع خريطة المراجعة على ثلاثة محاور رئيسة وفق المنهج المقرر:</p>
      <ul>
        <li><strong>تحديد الأجزاء المحذوفة والمقررة:</strong> لضبط نطاق المذاكرة بدقة واستبعاد الفصول غير المشمولة في الاختبار (الفصل السادس، العاشر، والثالث عشر، ومقدمتي السابع والتاسع).</li>
        <li><strong>الباب الأول – المبادئ العامة للقانون الدستوري والنظم السياسية:</strong> الفصول من الأول إلى الخامس كاملةً.</li>
        <li><strong>الباب الثاني – بناء الدولة العربية السعودية ونظامها السياسي والدستوري:</strong> الفصول السابع (بدءاً من ص 157)، والثامن، والتاسع (بدءاً من ص 206).</li>
      </ul>
    `,
    arSummary:
      'يجمع المقرر بين التأصيل النظري للقانون الدستوري والنظم السياسية المعاصرة، وتطبيقه على الخصوصية الدستورية للمملكة العربية السعودية القائمة على مرجعية الشريعة الإسلامية والأنظمة الأساسية.',
    idTrans: `
      <p>Mata kuliah ini mengkaji kerangka teori umum <strong>Hukum Konstitusi dan Sistem Politik</strong>, lalu menerapkannya pada <strong>Kerajaan Arab Saudi</strong> mencakup sejarah perkembangan hukum konstitusinya, syarat hukum berdirinya negara Saudi modern, serta karakteristik dan prinsip <strong>Sistem Dasar Pemerintahan (UUD Arab Saudi)</strong> tahun 1412 H.</p>
      <p>Peta belajar terbagi menjadi tiga cabang utama sesuai silabus aktif: (1) Pemetaan Bagian Dihapus & Ditetapkan, (2) Bab 1: Prinsip Umum Hukum Konstitusi dan Sistem Politik (Fashl 1–5), dan (3) Bab 2: Pembangunan Negara Arab Saudi serta Sistem Politik dan Konstitusinya (Fashl 7 mulai hal. 157, Fashl 8, dan Fashl 9 mulai hal. 206).</p>
    `,
    idSyarah: `
      <p>Peta pikiran ini merangkum seluruh materi yang diujikan pada mata kuliah <em>An-Nidham as-Siyasi wad-Dusturi lil Mamlakah al-'Arabiyyah as-Su'udiyyah</em>. Mulai dari pemetaan halaman yang dihapus agar belajar efisien, dilanjutkan teori tata negara umum (Bab 1), hingga penerapan khasnya di Arab Saudi (Bab 2).</p>
      <p>Klik setiap cabang untuk membuka <strong>Syarah Arab</strong>, <strong>Terjemahan Indonesia</strong>, <strong>Syarah Indonesia</strong>, dan <strong>Jebakan Ujian</strong> secara lengkap.</p>
    `,
    examTrap:
      'ID: Fokus pada bab yang ditetapkan saja (Bab 1 utuh; Bab 2 hanya Fashl 7 mulai hal. 157, Fashl 8, dan Fashl 9 mulai hal. 206). | AR: ركّز على الفصول المقررة فقط (الباب الأول كاملاً، ومن الباب الثاني: السابع من ص 157، والثامن، والتاسع من ص 206).',
    children: [
      // ==================== BRANCH 0: SILABUS ====================
      {
        id: 'b0',
        branch: 'b0',
        arTitle: 'الأجزاء المحذوفة والمقررة في المنهج',
        idTitle: 'Bagian yang Dihapus dan Ditetapkan dalam Silabus',
        arSyarah: `
          <p>بناءً على توجيهات المنهج الدراسي الحالي لكتاب «النظام السياسي والدستوري للمملكة العربية السعودية»، تنقسم موضوعات الكتاب إلى أجزاء محذوفة وأجزاء مقررة على النحو الآتي:</p>
          <table>
            <thead>
              <tr>
                <th>النطاق (الصفحات)</th>
                <th>الحالة</th>
                <th>الموضوعات المشمولة</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>من ص 124 إلى أول ص 157</td>
                <td><strong>محذوف</strong></td>
                <td>الفصل السادس: الجذور التاريخية والسياسية للدولة العربية السعودية (الأولى، الثانية، الثالثة) + مقدمة الفصل السابع.</td>
              </tr>
              <tr>
                <td>ابتداءً من ص 157</td>
                <td><strong>مقرر</strong></td>
                <td>المبحث الأول من الفصل السابع: نشأة وتطور القانون الدستوري السعودي وما يليه.</td>
              </tr>
              <tr>
                <td>من ص 201 إلى أول ص 206</td>
                <td><strong>محذوف</strong></td>
                <td>مقدمة الفصل التاسع: النظام الأساسي للحكم + المبحث الأول: نشأة النظام الأساسي للحكم.</td>
              </tr>
              <tr>
                <td>ابتداءً من ص 206</td>
                <td><strong>مقرر</strong></td>
                <td>المبحث الثاني من الفصل التاسع: السمات العامة للنظام الأساسي للحكم وما يليه.</td>
              </tr>
              <tr>
                <td>من ص 247 إلى ص 288</td>
                <td><strong>محذوف</strong></td>
                <td>الفصل العاشر: السلطة القضائية بكافة مباحثه (التنظيم القضائي، المحاكم، المجلس الأعلى للقضاء).</td>
              </tr>
              <tr>
                <td>من ص 358 إلى ص 380</td>
                <td><strong>محذوف</strong></td>
                <td>الفصل الثالث عشر: العلاقة بين السلطات في النظام السياسي والدستوري السعودي ودورها في تحديد هويته.</td>
              </tr>
            </tbody>
          </table>
        `,
        arSummary:
          'يقتصر المنهج المقرر في البابين الأول والثاني على الفصول من الأول إلى الخامس، ثم الفصول السابع (بدءاً من المبحث الأول)، والثامن، والتاسع (بدءاً من المبحث الثاني)، مع استبعاد الفصل السادس والعاشر والثالث عشر.',
        idTrans: `
          <p>Berdasarkan pedoman silabus semester berjalan untuk buku <em>Sistem Politik dan Konstitusi Kerajaan Arab Saudi</em>, materi buku terbagi menjadi bagian yang dihapus dan bagian yang ditetapkan:</p>
          <ul>
            <li><strong>Halaman 124 hingga awal 157 (Dihapus):</strong> Bab 6 (<em>Akar Sejarah dan Politik Negara Arab Saudi</em> — Negara Saudi Pertama, Kedua, dan Ketiga) serta pengantar Bab 7.</li>
            <li><strong>Mulai halaman 157 (Ditetapkan/Aktif):</strong> Pembahasan 1 Bab 7 (<em>Sejarah Pertumbuhan dan Perkembangan Hukum Konstitusi Saudi</em>) dan seterusnya.</li>
            <li><strong>Halaman 201 hingga awal 206 (Dihapus):</strong> Pengantar Bab 9 (<em>Sistem Dasar Pemerintahan</em>) serta Pembahasan 1 (<em>Sejarah Lahirnya Sistem Dasar Pemerintahan</em>).</li>
            <li><strong>Mulai halaman 206 (Ditetapkan/Aktif):</strong> Pembahasan 2 Bab 9 (<em>Karakteristik Umum Sistem Dasar Pemerintahan</em>) dan seterusnya.</li>
            <li><strong>Halaman 247 hingga 288 (Dihapus):</strong> Bab 10 (<em>Kekuasaan Yudikatif</em>) dengan seluruh pembahasannya.</li>
            <li><strong>Halaman 358 hingga 380 (Dihapus):</strong> Bab 13 (<em>Hubungan antar Kekuasaan dalam Sistem Politik dan Konstitusi Saudi</em>).</li>
          </ul>
        `,
        idSyarah: `
          <p>Pemetaan ini sangat penting sebagai langkah awal sebelum belajar agar waktu tidak terbuang untuk membaca halaman yang tidak diujikan. Untuk Bab 2, fokus kita langsung melompati Bab 6 dan masuk ke Bab 7 (mulai hal. 157), Bab 8, lalu Bab 9 (mulai hal. 206).</p>
        `,
        examTrap:
          'ID: Jangan sampai keliru melewatkan seluruh Bab 7 atau seluruh Bab 9; yang dihapus di Bab 7 hanyalah pengantar sebelum hal. 157, dan di Bab 9 hanyalah hal. 201–205 (pengantar & Mabhath 1). | AR: انتبه إلى أن المبحث الأول في الفصل السابع (ص 157) والمبحث الثاني في الفصل التاسع (ص 206) غير مشمولين بالحذف ومقرران في الاختبار.',
      },

      // ==================== BRANCH 1: BAB 1 ====================
      {
        id: 'b1',
        branch: 'b1',
        arTitle: 'الباب الأول: المبادئ العامة للقانون الدستوري والنظم السياسية',
        idTitle: 'Bab 1: Prinsip Umum Hukum Konstitusi dan Sistem Politik',
        arSyarah: `
          <p>يمثل الباب الأول المدخل النظري والتأسيسي لفهم القانون الدستوري والنظم السياسية بوجه عام، ويتكون من خمسة فصول رئيسة:</p>
          <ul>
            <li><strong>الفصل الأول:</strong> القانون الدستوري (النشأة، المفهوم، المصادر).</li>
            <li><strong>الفصل الثاني:</strong> المقومات القانونية لقيام الدولة الوطنية.</li>
            <li><strong>الفصل الثالث:</strong> أشكال الدول والحكومات.</li>
            <li><strong>الفصل الرابع:</strong> الأنظمة السياسية المعاصرة.</li>
            <li><strong>الفصل الخامس:</strong> الدستور والرقابة على دستورية القوانين.</li>
          </ul>
        `,
        arSummary:
          'يضع الباب الأول القواعد والمفاهيم الدستورية العامة التي تُبنى عليها دراسة النظام السياسي والدستوري لأي دولة معاصرة.',
        idTrans: `
          <p>Bab Pertama merupakan pengantar teoritis dan fondasi untuk memahami Hukum Konstitusi dan Sistem Politik secara umum, yang terdiri dari lima <em>fashl</em> utama: Hukum Konstitusi, Syarat Hukum Berdirinya Negara Nasional, Bentuk Negara dan Pemerintahan, Sistem Politik Kontemporer, serta Konstitusi.</p>
        `,
        idSyarah: `
          <p>Anggap Bab 1 ini sebagai "kamus dan teori dasar" ilmu tata negara dunia. Memahami istilah di Bab 1 (seperti negara kesatuan vs federal, sistem parlementer vs presidensial, hingga arti konstitusi) akan sangat memudahkan kita saat masuk ke Bab 2 yang membahas penerapan spesifiknya di Kerajaan Arab Saudi.</p>
        `,
        examTrap:
          'ID: Seluruh isi Bab 1 (Fashl 1 sampai Fashl 5) masuk dalam materi ujian tanpa ada bagian yang dihapus. | AR: جميع فصول الباب الأول (من الفصل الأول إلى الخامس) مقررة بالكامل ولا يوجد فيها أي حذف.',
        children: [
          {
            id: 'b1_1',
            branch: 'b1',
            arTitle: 'الفصل الأول: القانون الدستوري: النشأة، المفهوم، المصادر',
            idTitle: 'Bab 1.1: Hukum Konstitusi: Sejarah, Konsep, dan Sumber',
            arSyarah: `
              <ul>
                <li>
                  <strong>المبحث الأول: نشأة وتطور القانون الدستوري:</strong>
                  <ul>
                    <li>تطور الفكر السياسي الأوروبي منذ العصور اليونانية والرومانية والوسطى وصولاً إلى عصر النهضة.</li>
                    <li>برز القانون الدستوري كفرع مستقل عن العلوم القانونية في القرنين الثامن عشر والتاسع عشر بفضل <strong>الثورة الفرنسية (1830م)</strong> وتأسيس أول كرسي تدريسي للقانون الدستوري بجامعة باريس <strong>(1834م)</strong>.</li>
                    <li>تأثر كذلك بـ <strong>الثورة الأمريكية (1776م)</strong> وأفكار الفلاسفة السياسيين مثل: <strong>جون لوك</strong>، و<strong>مونتسكيو</strong>، و<strong>جان جاك روسو</strong>.</li>
                  </ul>
                </li>
                <li>
                  <strong>المبحث الثاني: مفهوم وتعريف القانون الدستوري (تعريفات هامة):</strong>
                  <ul>
                    <li><strong>تعريف الدستور:</strong> وثيقة أو مجموعة وثائق رسمية تحدد شكل الدولة، وتنظيم السلطات العامة، والعلاقات بينها، وحقوق الأفراد وحرياتهم.</li>
                    <li><strong>تعريف النظام الدستوري:</strong> الممارسة الفعلية والواقعية للسلطة السياسية وفقاً للقواعد والأحكام الدستورية المقررة.</li>
                    <li><strong>تعريف القانون الدستوري:</strong> مجموعة القواعد القانونية التي تبين نظام الحكم في الدولة، وتنظيم السلطات العامة وصلاحياتها، وتحدد العلاقة بين السلطة والحريات العامة (تنسيق التوازن بين السلطة والحرية).</li>
                  </ul>
                </li>
                <li>
                  <strong>المبحث الثالث: مصادر القانون الدستوري:</strong>
                  <ol>
                    <li>
                      <strong>المصادر المباشرة:</strong>
                      <ul>
                        <li><strong>العرف الدستوري:</strong> يتكون من ركنين أساسيين: <strong>الركن المادي</strong> (التكرار والاستمرار في الممارسة) و<strong>الركن المعنوي</strong> (الشعور بالإلزام القانوني).</li>
                        <li><strong>الوثيقة الدستورية (الدستور المكتوب):</strong> النص الرسمي المكتوب للدستور.</li>
                        <li><strong>الأنظمة / القوانين الأساسية:</strong> القوانين التنظيمية ذات القيمة الدستورية التي تصدر لتنظيم سلطات الدولة أو الحقوق العامة.</li>
                      </ul>
                    </li>
                    <li><strong>المصادر غير المباشرة:</strong> القضاء، والقواعد الفقهية الدستورية.</li>
                    <li><strong>القانون الدولي العام:</strong> المعاهدات والقواعد الدولية المؤثرة في النظام الداخلي.</li>
                  </ol>
                </li>
              </ul>
            `,
            arSummary:
              'نشأ القانون الدستوري كأداة قانونية لتقييد سلطة الحاكم وحماية حقوق الأفراد، وتتنوع مصادره بين مدونة مكتوبة وأعراف مستقرة وقوانين أساسية تكفل التوازن بين السلطة والحرية.',
            idTrans: `
              <ul>
                <li><strong>Sejarah Pertumbuhan:</strong> Pemikiran politik Eropa berkembang dari era Yunani, Romawi, dan Abad Pertengahan hingga era Renaisans. Hukum Konstitusi berdiri mandiri pada abad ke-18 dan ke-19 berkat Revolusi Prancis (1830) dan pendirian kursi pengajaran pertama di Universitas Paris (1834), serta dipengaruhi Revolusi Amerika (1776) dan pemikir seperti John Locke, Montesquieu, dan Jean-Jacques Rousseau.</li>
                <li><strong>Definisi Penting:</strong> <em>Konstitusi</em> adalah dokumen resmi yang menentukan bentuk negara, lembaga kekuasaan, dan hak individu. <em>Sistem Konstitusional</em> adalah praktik nyata kekuasaan politik sesuai konstitusi. <em>Hukum Konstitusi</em> adalah kumpulan kaidah hukum yang menjelaskan sistem pemerintahan, wewenang kekuasaan, serta menyeimbangkan kekuasaan dan kebebasan.</li>
                <li><strong>Sumber-sumber:</strong> Sumber Langsung (Kebiasaan Konstitusional dengan unsur materiil dan moril, Dokumen Konstitusi, dan UU Dasar/Organik), Sumber Tidak Langsung (Peradilan dan doktrin fikih konstitusi), serta Hukum Internasional Umum (perjanjian internasional).</li>
              </ul>
            `,
            idSyarah: `
              <p>Untuk menghafal 3 definisi penting di atas dengan cepat, pegang kata kuncinya:</p>
              <ul>
                <li><strong>الدستور (Konstitusi)</strong> = <em>Watsiqah</em> (Dokumen fisiknya).</li>
                <li><strong>النظام الدستوري (Sistem Konstitusional)</strong> = <em>Mumarasah Fi'liyyah</em> (Praktik nyatanya di lapangan).</li>
                <li><strong>القانون الدستوري (Hukum Konstitusi)</strong> = <em>Qawa'id Qanuniyyah</em> (Kaidah hukumnya yang bertujuan menciptakan <em>tawazun</em>/keseimbangan antara kekuasaan penguasa dan kebebasan rakyat).</li>
              </ul>
              <p>Adapun <em>'Urf</em> (kebiasaan) tidak bisa menjadi sumber hukum jika baru dilakukan sekali; ia wajib punya <em>Rukn Maddi</em> (dilakukan berulang-ulang) dan <em>Rukn Ma'nawi</em> (diyakini wajib/mengikat).</p>
            `,
            examTrap:
              "ID: Sering tertukar antara definisi Ad-Dustur (dokumen), An-Nidham ad-Dusturi (praktik nyata), dan Al-Qanun ad-Dusturi (kaidah hukum). Ingat juga dua rukun 'Urf: Maddi (pengulangan) dan Ma'nawi (rasa mengikat). | AR: يكثر الخلط في الاختبارات بين تعريف (الدستور = وثيقة)، و(النظام الدستوري = ممارسة فعلية)، و(القانون الدستوري = قواعد قانونية)، كما يجب التمييز الدقيق بين الركن المادي والركن المعنوي للعرف الدستوري.",
          },
          {
            id: 'b1_2',
            branch: 'b1',
            arTitle: 'الفصل الثاني: المقومات القانونية لقيام الدولة الوطنية',
            idTitle: 'Bab 1.2: Syarat Hukum Berdirinya Negara Nasional',
            arSyarah: `
              <ul>
                <li>
                  <strong>المبحث الأول: نظريات نشأة الدولة:</strong>
                  <ol>
                    <li><strong>نظرية القوة والشوكة:</strong> نشأة الدولة عن طريق الغلبة والقسر من القوي على الضعيف.</li>
                    <li><strong>النظريات الثيوقراطية (الدينية):</strong> إرجاع السلطة ونشأة الدولة إلى الإرادة الإلهية.</li>
                    <li><strong>نظرية العقد الاجتماعي:</strong> نشأة الدولة بناءً على اتفاق وعقد بين الأفراد أو بين الأفراد والحاكم.</li>
                    <li><strong>نظرية تطور الأسرة:</strong> تطور الدولة تدريجياً من الأسرة إلى العشيرة ثم القبيلة فالدولة.</li>
                    <li><strong>نظرية التطور التاريخي / الطبيعي:</strong> نشأة الدولة نتيجة تفاعل عوامل تاريخية واجتماعية واقتصادية متعددة بشكل طبيعي.</li>
                  </ol>
                </li>
                <li>
                  <strong>المبحث الثاني: مفهوم وتعريف الدولة الوطنية:</strong>
                  <ul>
                    <li><strong>تعريف الدولة:</strong> مجموعة من الأفراد يقطنون على وجه الدوام والاستقرار إقليماً جغرافياً معيناً، وخاضعون لسلطة سياسية ذات سيادة، وتتمتع بالشخصية المعنوية المستقلة.</li>
                  </ul>
                </li>
                <li>
                  <strong>المبحث الثالث: أركان الدولة الوطنية:</strong>
                  <ol>
                    <li><strong>الشعب:</strong> العنصر البشري المرتبط بالدولة برابطة الجنسية.</li>
                    <li><strong>الإقليم:</strong> النطاق الجغرافي المخصص للدولة، ويشمل: <strong>الإقليم الأرضي</strong>، و<strong>الإقليم المائي</strong>، و<strong>الإقليم الجوي</strong>.</li>
                    <li><strong>السلطة السياسية (الحكومة):</strong> الهيئة الحاكمة ذات السيادة التي تمارس الحكم وتنظم الشؤون العامة.</li>
                  </ol>
                </li>
                <li>
                  <strong>المبحث الرابع: الاعتراف بالدولة:</strong>
                  <table>
                    <thead>
                      <tr>
                        <th>النظرية</th>
                        <th>المفهوم والأثر القانوني</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>النظرية المنشئة</strong></td>
                        <td>الاعتراف شرط أساسي ومُنشِئ لوجود الدولة القانوني في المجتمع الدولي.</td>
                      </tr>
                      <tr>
                        <td><strong>النظرية المقررة (الإعلانية)</strong></td>
                        <td>وجود الدولة يثبت بمجرد اكتمال أركانها الثلاثة، والاعتراف مجرد كشف وإعلان لوجودها بصفة رسمية.</td>
                      </tr>
                    </tbody>
                  </table>
                </li>
              </ul>
            `,
            arSummary:
              'تقوم الدولة الوطنية على ثلاثة أركان جوهرية (الشعب، الإقليم، والسلطة الحاكمة)، ويسهم الاعتراف الدولي في تمكينها من ممارسة دورها القانوني على الساحة الدولية.',
            idTrans: `
              <ul>
                <li><strong>Teori Lahirnya Negara:</strong> Teori Kekuatan (penaklukan), Teori Teokrasi (kehendak Ilahi), Teori Kontrak Sosial (kesepakatan), Teori Evolusi Keluarga (keluarga → klan → suku → negara), dan Teori Evolusi Sejarah/Alami (interaksi berbagai faktor).</li>
                <li><strong>Definisi Negara:</strong> Kumpulan individu yang menetap secara permanen di wilayah geografis tertentu, tunduk pada otoritas politik yang berdaulat, dan memiliki kepribadian hukum mandiri.</li>
                <li><strong>3 Rukun Negara:</strong> Rakyat (terikat kewarganegaraan), Wilayah (darat, laut/perairan, udara), dan Otoritas Politik/Pemerintah.</li>
                <li><strong>Pengakuan Negara:</strong> Teori Konstitutif (<em>Al-Munsyi'ah</em>) menganggap pengakuan menciptakan status hukum negara; sedangkan Teori Deklaratif (<em>Al-Muqarrirah/Al-I'laniyyah</em>) menganggap negara sudah sah begitu 3 rukunnya lengkap, dan pengakuan hanyalah pengumuman resmi.</li>
              </ul>
            `,
            idSyarah: `
              <p>Cara mudah memahami dua teori pengakuan negara: Bayangkan bayi yang baru lahir. Menurut <strong>Teori Deklaratif (المقررة)</strong>, bayi itu sudah sah ada di dunia sejak ia lahir (3 rukun terpenuhi), dan akta kelahiran (pengakuan internasional) hanyalah catatan resmi. Sedangkan menurut <strong>Teori Konstitutif (المنشئة)</strong>, bayi itu dianggap belum eksis secara hukum sebelum akta kelahirannya diterbitkan.</p>
            `,
            examTrap:
              "ID: Jangan tertukar antara Al-Munsyi'ah (menciptakan eksistensi hukum) dan Al-Muqarrirah/Al-I'laniyyah (sekadar mengumumkan eksistensi yang sudah ada). Ingat pula 3 dimensi wilayah: Ardi (darat), Ma'i (air), Jawwi (udara). | AR: فرّق جيداً بين النظرية المنشئة (الاعتراف ينشئ الدولة قانونياً) والنظرية المقررة/الإعلانية (الاعتراف يكشف فقط عن وجودها بعد اكتمال الأركان الثلاثة).",
          },
          {
            id: 'b1_3',
            branch: 'b1',
            arTitle: 'الفصل الثالث: أشكال الدول والحكومات',
            idTitle: 'Bab 1.3: Bentuk-bentuk Negara dan Pemerintahan',
            arSyarah: `
              <ul>
                <li>
                  <strong>المبحث الأول والثاني: أشكال الدول:</strong>
                  <ul>
                    <li><strong>الدولة الموحدة (البسيطة):</strong> الدولة التي تتمركز فيها السلطة السياسية في هيئة حاكمة واحدة، ولها دستور واحد وحكومة مركزية واحدة، وتتوحد فيها مظاهر السيادة الداخلية والخارجية دون تجزئة.</li>
                    <li>
                      <strong>الدولة المركبة:</strong> اتحاد عدة دول أو أقاليم، وتتخذ أربع صور:
                      <table>
                        <thead>
                          <tr>
                            <th>نوع الاتحاد</th>
                            <th>الخصائص الأساسية</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td><strong>الاتحاد الشخصي</strong></td>
                            <td>رئيس واحد لدولتين أو أكثر مع احتفاظ كل دولة بسيادتها ودستورها المستقل (يزول بزوال الرئيس).</td>
                          </tr>
                          <tr>
                            <td><strong>الاتحاد الحقيقي (الفعلي)</strong></td>
                            <td>اندماج المظهر الخارجي للسيادة تحت رئيس واحد مع بقاء القوانين والدساتير الداخلية مستقلة.</td>
                          </tr>
                          <tr>
                            <td><strong>الاتحاد التعاهدي (الكونفدرالي)</strong></td>
                            <td>معاهدة بين دول ذات سيادة دون خلق دولة جديدة، مع احتفاظ كل دولة بسيادتها الكاملة.</td>
                          </tr>
                          <tr>
                            <td><strong>الاتحاد المركزي (الفيدرالي)</strong></td>
                            <td>اندماج دائم ينشئ دولة فيدرالية جديدة ذات دستور مركزي وسلطات مشتركة، مع احتفاظ الولايات باستقلال داخلي.</td>
                          </tr>
                        </tbody>
                      </table>
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>المبحث الثالث: أشكال تصنيف الحكومات:</strong>
                  <table>
                    <thead>
                      <tr>
                        <th>معيار التصنيف</th>
                        <th>أنواع الحكومات</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>من حيث طريقة اختيار رئيس الدولة</strong></td>
                        <td><strong>حكومة ملكية</strong> (بالوراثة) / <strong>حكومة جمهورية</strong> (بالانتخاب).</td>
                      </tr>
                      <tr>
                        <td><strong>من حيث مصدر السيادة</strong></td>
                        <td><strong>حكومة فردية (أوتوقراطية)</strong> / <strong>حكومة أقلية (أوليغاركية)</strong> / <strong>حكومة ديمقراطية</strong> (الشعب).</td>
                      </tr>
                      <tr>
                        <td><strong>من حيث الخضوع للقانون</strong></td>
                        <td><strong>حكومة استبدادية</strong> (لا تتقيد بالقانون) / <strong>حكومة قانونية (دستورية)</strong> (تخضع لسيادة القانون).</td>
                      </tr>
                    </tbody>
                  </table>
                </li>
              </ul>
            `,
            arSummary:
              'تتنوع أشكال الدول بين موحدة ومركبة بحسب توزيع السيادة والسلطة فيها، وتتعدد أشكال الحكومات وفقاً لمعايير اختيار القيادة ومصدر السيادة ومدى الالتزام بسيادة القانون.',
            idTrans: `
              <ul>
                <li><strong>Bentuk Negara:</strong> <em>Negara Kesatuan (Sederhana)</em> memiliki kekuasaan terpusat pada satu lembaga, satu konstitusi, dan satu pemerintahan pusat dengan kedaulatan utuh. <em>Negara Gabungan (Serikat)</em> terdiri dari: Perserikatan Personal (satu kepala negara, masing-masing berdaulat penuh), Perserikatan Riil (urusan luar negeri bersatu, dalam negeri terpisah), Konfederasi (berdasarkan traktat tanpa melahirkan negara baru), dan Federal (melebur membentuk negara baru dengan UUD pusat dan otonomi negara bagian).</li>
                <li><strong>Klasifikasi Pemerintahan:</strong> Berdasarkan pemilihan kepala negara (Monarki vs Republik), sumber kedaulatan (Otokrasi, Oligarki, Demokrasi), dan kepatuhan hukum (Otoriter vs Konstitusional).</li>
              </ul>
            `,
            idSyarah: `
              <p>Kunci membedakan <em>Bentuk Negara</em> dan <em>Bentuk Pemerintahan</em>:</p>
              <ul>
                <li><strong>Bentuk Negara (أشكال الدول)</strong> menjawab: <em>"Bagaimana wilayah dan kedaulatannya disusun?"</em> (Kesatuan atau Serikat).</li>
                <li><strong>Bentuk Pemerintahan (أشكال الحكومات)</strong> menjawab: <em>"Siapa yang memimpin dan bagaimana cara ia berkuasa?"</em> (Monarki/Republik, Otokrasi/Demokrasi, Otoriter/Konstitusional).</li>
              </ul>
            `,
            examTrap:
              'ID: Pembeda paling tajam antara Konfederasi (التعاهدي) dan Federal (المركزي): Konfederasi lahir dari perjanjian (معاهدة) dan tidak melahirkan negara baru; sedangkan Federal melahirkan negara baru di atas negara-negara bagian. | AR: الفرق الجوهري بين الاتحاد التعاهدي (الكونفدرالي) والفيدرالي هو أن التعاهدي يقوم على معاهدة ولا ينشئ دولة جديدة، بينما الفيدرالي ينشئ دولة جديدة ذات شخصية دولية واحدة.',
          },
          {
            id: 'b1_4',
            branch: 'b1',
            arTitle: 'الفصل الرابع: الأنظمة السياسية المعاصرة',
            idTitle: 'Bab 1.4: Sistem-sistem Politik Kontemporer',
            arSyarah: `
              <ul>
                <li>
                  <strong>المبحث الأول والثاني: مفهوم النظام السياسي والعلاقة بين السلطات:</strong>
                  <ul>
                    <li>يشمل النظام السياسي مجموعة المؤسسات والأجهزة والقواعد التي تمارس السلطة السياسية.</li>
                    <li>يقوم على مبدأين أساسيين: <strong>مبدأ الفصل بين السلطات</strong> و<strong>مبدأ التعاون والتوازن بين السلطات</strong>.</li>
                  </ul>
                </li>
                <li>
                  <strong>المبحث الثالث إلى السادس: أنواع الأنظمة السياسية المعاصرة:</strong>
                  <table>
                    <thead>
                      <tr>
                        <th>النظام السياسي</th>
                        <th>طبيعة العلاقة بين السلطات</th>
                        <th>أبرز الخصائص</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>النظام البرلماني</strong></td>
                        <td><strong>فصل مرن</strong> بين التنفيذية والتشريعية</td>
                        <td>ثنائية السلطة التنفيذية (رئيس دولة شرفي + رئيس وزراء فعلي)، ومسؤولية الوزارة سياسياً أمام البرلمان.</td>
                      </tr>
                      <tr>
                        <td><strong>النظام المجلسي (حكومة الجمعية)</strong></td>
                        <td><strong>هيمنة تشريعية</strong> مطلقة</td>
                        <td>تتركز السلطة بيد المجلس التشريعي، والسلطة التنفيذية مجرد أداة منفذة لرغبات المجلس.</td>
                      </tr>
                      <tr>
                        <td><strong>النظام الرئاسي</strong></td>
                        <td><strong>فصل صلب</strong> بين السلطات</td>
                        <td>أحادية السلطة التنفيذية (الرئيس يجمع بين رئاسة الدولة والحكومة)، ولا يخضع للمسؤولية السياسية أمام البرلمان.</td>
                      </tr>
                      <tr>
                        <td><strong>النظام المختلط (شبه الرئاسي)</strong></td>
                        <td><strong>مزيج</strong> بين الرئاسي والبرلماني</td>
                        <td>رئيس دولة منتخب شعبياً بصلاحيات فعلية، مع وجود رئيس وزراء وحكومة مسؤولة أمام البرلمان.</td>
                      </tr>
                    </tbody>
                  </table>
                </li>
              </ul>
            `,
            arSummary:
              'تتصنف الأنظمة السياسية المعاصرة بحسب نمط العلاقة بين السلطتين التنفيذية والتشريعية؛ إما فصل مرن (برلماني)، أو فصل صلب (رئاسي)، أو هيمنة تشريعية (مجلسي)، أو نظام يجمع بينهما (مختلط).',
            idTrans: `
              <p>Sistem politik mencakup seluruh lembaga dan aturan pelaksanaan kekuasaan yang bertumpu pada prinsip pemisahan kekuasaan serta kerja sama dan keseimbangan. Jenisnya ada empat: Parlementer (pemisahan lentur, eksekutif ganda, kabinet bertanggung jawab pada parlemen), Majelis (dominasi penuh parlemen, eksekutif hanya alat pelaksana), Presidensial (pemisahan kaku, presiden sekaligus kepala negara dan pemerintahan, tidak bertanggung jawab secara politik pada parlemen), dan Campuran/Semi-Presidensial (presiden dipilih rakyat dengan kekuasaan nyata, berdampingan dengan perdana menteri yang bertanggung jawab pada parlemen).</p>
            `,
            idSyarah: `
              <p>Rumus cepat menghafal 4 sistem politik:</p>
              <ul>
                <li><strong>Parlementer</strong> = Lentur (<em>Marin</em>) + Eksekutif Ganda + Parlemen bisa jatuhkan kabinet.</li>
                <li><strong>Presidensial</strong> = Kaku (<em>Shulb</em>) + Eksekutif Tunggal + Saling independen.</li>
                <li><strong>Majelis</strong> = Parlemen "bos besar", Eksekutif hanya "pegawai".</li>
                <li><strong>Campuran</strong> = Presiden kuat (seperti Presidensial) + Perdana Menteri (seperti Parlementer).</li>
              </ul>
            `,
            examTrap:
              'ID: Jangan terbalik: Fashl Marin (pemisahan lentur) adalah ciri Parlementer, sedangkan Fashl Shulb (pemisahan kaku) adalah ciri Presidensial. | AR: انتبه للتمييز: الفصل المرن سمة النظام البرلماني، أما الفصل الصلب وعدم مسؤولية الرئيس أمام البرلمان فسمة النظام الرئاسي.',
          },
          {
            id: 'b1_5',
            branch: 'b1',
            arTitle: 'الفصل الخامس: الدستور',
            idTitle: 'Bab 1.5: Konstitusi',
            arSyarah: `
              <ul>
                <li>
                  <strong>المبحث الأول: تعريف الدستور ومفهومه:</strong>
                  <ul>
                    <li><strong>تعريف الدستور:</strong> القانون الأعلى في الدولة الذي يحدد شكل الدولة ونظام الحكم فيها، وينظم السلطات العامة ويبين صلاحياتها، ويكفل حقوق وحريات الأفراد.</li>
                  </ul>
                </li>
                <li>
                  <strong>المبحث الثاني: أنواع الدساتير وطرق وضعها ومزاياها:</strong>
                  <ul>
                    <li><strong>من حيث الشكل:</strong> دستور عرفي (غير مكتوب) ودستور مكتوب (مدوّن).</li>
                    <li>
                      <strong>مزايا الدساتير المكتوبة:</strong>
                      <ol>
                        <li><strong>الدقة والوضوح:</strong> يُصاغ بلغة سهلة ومفهومة تحدد بوضوح اختصاصات السلطات في مواجهة حقوق الأفراد.</li>
                        <li><strong>مواكبة التطورات:</strong> إمكانية تعديل نصوصه أو إلغائها واستبدالها لمواكبة الظروف الطارئة وتحقيق التجديد.</li>
                      </ol>
                    </li>
                    <li>
                      <strong>طرق وضع الدساتير المكتوبة:</strong>
                      <ol>
                        <li><strong>طريقة المنحة:</strong> يصدر الدستور بإرادة منفردة من الحاكم.</li>
                        <li><strong>طريقة العقد:</strong> اتفاق وعقد بين الحاكم والشعب.</li>
                        <li><strong>طريقة الجمعية التأسيسية:</strong> وضع الدستور عن طريق هيئة منتخبة من الشعب.</li>
                        <li><strong>طريقة الاستفتاء الشعبي:</strong> وضع مشروع الدستور ثم عرضه على الشعب للتصويت عليه.</li>
                      </ol>
                    </li>
                    <li><strong>من حيث طرق التعديل:</strong> دستور <strong>مرن</strong> (يُعدّل بإجراءات القوانين العادية) ودستور <strong>جامد</strong> (يتطلب إجراءات خاصة ومعقدة للتعديل).</li>
                  </ul>
                </li>
                <li>
                  <strong>المبحث الثالث: الرقابة على دستورية القوانين:</strong>
                  <table>
                    <thead>
                      <tr>
                        <th>نوع الرقابة</th>
                        <th>الجهة والتوقيت والآلية</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>الرقابة السياسية</strong></td>
                        <td>تتولاها هيئة سياسية <strong>قبل</strong> إصدار القانون (رقابة وقائية).</td>
                      </tr>
                      <tr>
                        <td><strong>الرقابة القضائية</strong></td>
                        <td>تتولاها المحاكم والجهات القضائية <strong>بعد</strong> صدور القانون، عبر طريقين: (1) <strong>دعوى الإلغاء الأصلية</strong> (الطعن المباشر لبطلان القانون)، و(2) <strong>الدفع بعدم الدستورية / الامتناع</strong> (إثارة الدفع أثناء نظر قضية فرعية أمام المحكمة).</td>
                      </tr>
                    </tbody>
                  </table>
                </li>
              </ul>
            `,
            arSummary:
              'الدستور هو الوثيقة القانونية الأسمى في الدولة، وتضمن الرقابة على دستورية القوانين عدم صدور أي تشريع عادي يخالف أحكامه وقواعده السامية.',
            idTrans: `
              <p>Konstitusi adalah hukum tertinggi negara yang mengatur bentuk negara, sistem pemerintahan, wewenang kekuasaan, serta hak dan kebebasan individu. Berdasarkan bentuknya ada konstitusi tidak tertulis (<em>'urfi</em>) dan tertulis (<em>maktub</em>). Keunggulan konstitusi tertulis adalah ketepatan/kejelasan (<em>ad-diqqah wal wudhuh</em>) serta kemampuan mengikuti perkembangan zaman (<em>muwakabah at-tathawwurat</em>). Empat cara penyusunannya: Pemberian/Hibah (<em>Minhah</em>), Kontrak (<em>'Aqd</em>), Dewan Konstituante (<em>Jam'iyyah Ta'sisiyyah</em>), dan Referendum (<em>Istifta' Sya'bi</em>). Berdasarkan cara amandemennya ada yang fleksibel (<em>marin</em>) dan kaku (<em>jamid</em>). Pengawasan konstitusionalitas UU terbagi menjadi Pengawasan Politik (sebelum UU disahkan) dan Pengawasan Yudikatif (melalui gugatan pembatalan langsung atau eksepsi inkonstitusionalitas dalam sidang).</p>
            `,
            idSyarah: `
              <p>Empat cara penyusunan konstitusi sebenarnya mencerminkan tingkat demokrasi: dari yang paling otoriter (<strong>المنحة</strong> — murni pemberian raja), kompromi (<strong>العقد</strong> — raja dan rakyat), perwakilan (<strong>الجمعية التأسيسية</strong> — dewan terpilih), hingga demokrasi langsung (<strong>الاستفتاء الشعبي</strong> — rakyat voting langsung).</p>
            `,
            examTrap:
              "ID: Bedakan waktu pengawasan: الرقابة السياسية terjadi sebelum UU disahkan, sedangkan الرقابة القضائية terjadi setelah UU berlaku (via Da'wa al-Ilgha' atau Ad-Daf' bi 'Adam ad-Dusturiyyah). | AR: الرقابة السياسية تكون سابقة (قبل إصدار القانون)، أما الرقابة القضائية فتكون لاحقة، ولها صورتان: دعوى الإلغاء الأصلية، والدفع بعدم الدستورية (الامتناع).",
          },
        ],
      },

      // ==================== BRANCH 2: BAB 2 ====================
      {
        id: 'b2',
        branch: 'b2',
        arTitle: 'الباب الثاني: بناء الدولة العربية السعودية ونظامها السياسي والدستوري',
        idTitle: 'Bab 2: Pembangunan Negara Arab Saudi serta Sistem Politik dan Konstitusinya',
        arSyarah: `
          <p>يتناول هذا الباب الخصوصية السياسية والدستورية للمملكة العربية السعودية عبر ثلاثة فصول مقررة (بعد حذف الفصل السادس بالكامل):</p>
          <ul>
            <li><strong>الفصل السابع:</strong> القانون الدستوري السعودي (النشأة والتطور والمصادر، ص 157–172).</li>
            <li><strong>الفصل الثامن:</strong> المقومات القانونية (الدستورية) لقيام المملكة العربية السعودية (ص 173–200).</li>
            <li><strong>الفصل التاسع:</strong> النظام الأساسي للحكم (بدءاً من المبحث الثاني، ص 206–243).</li>
          </ul>
        `,
        arSummary:
          'يجمع النظام السياسي والدستوري السعودي بين الأصالة الإسلامية المتمثلة في حاكمية الشريعة، والمعاصرة المتمثلة في البناء المؤسسي والأنظمة الأساسية الحديثة.',
        idTrans: `
          <p>Bab ini membahas kekhususan politik dan konstitusi Kerajaan Arab Saudi melalui tiga <em>fashl</em> aktif (setelah penghapusan penuh Bab 6): Hukum Konstitusi Saudi (Bab 7), Syarat Hukum Berdirinya Kerajaan Arab Saudi (Bab 8), dan Sistem Dasar Pemerintahan (Bab 9, mulai Mabhath 2).</p>
        `,
        idSyarah: `
          <p>Jika Bab 1 adalah teori umum, maka Bab 2 adalah "studi kasus" langsung pada Kerajaan Arab Saudi. Benang merah seluruh Bab 2 adalah bagaimana Syariat Islam menjadi konstitusi tertinggi yang dipadukan dengan lembaga negara modern.</p>
        `,
        examTrap:
          'ID: Kunci jawaban untuk setiap pertanyaan tentang perbedaan sistem Saudi dengan sistem Barat adalah: المرجعية العليا للشريعة الإسلامية (Rujukan tertinggi adalah Syariat Islam). | AR: تذكّر دائماً أن الفصل السادس محذوف بالكامل، وأن خصوصية النظام السعودي تنبع من المرجعية العليا للشريعة الإسلامية.',
        children: [
          {
            id: 'b2_1',
            branch: 'b2',
            arTitle: 'الفصل السابع: القانون الدستوري السعودي',
            idTitle: 'Bab 2.1: Hukum Konstitusi Arab Saudi',
            arSyarah: `
              <ul>
                <li>
                  <strong>المبحث الأول: نشأة وتطور القانون الدستوري السعودي (بدءاً من ص 157):</strong>
                  <ul>
                    <li><strong>الدولتان الأولى والثانية:</strong> قامت الدولة على <strong>اتفاق الدرعية</strong> التاريخي بين <strong>الإمام محمد بن سعود</strong> و<strong>الشيخ محمد بن عبدالوهاب</strong>، واعتمدت المرجعية على القرآن والسنة والأعراف السائدة ونظام الإمامة.</li>
                    <li>
                      <strong>القانون الدستوري السعودي المعاصر (عهد الملك عبدالعزيز وما بعده):</strong>
                      <ul>
                        <li><strong>1345هـ / 1926م:</strong> صدور <strong>التعليمات الأساسية للمملكة الحجازية</strong>.</li>
                        <li><strong>1350هـ / 1931م:</strong> تأسيس <strong>النيابة العامة</strong> و<strong>مجلس الوكلاء</strong>.</li>
                        <li><strong>1373هـ / 1953م:</strong> إنشاء <strong>مجلس الوزراء</strong>.</li>
                        <li><strong>1412هـ / 1992م:</strong> إصدار <strong>الأنظمة الأساسية</strong>.</li>
                      </ul>
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>المبحث الثاني: مصادر القانون الدستوري السعودي:</strong>
                  <ul>
                    <li><strong>تعريف القانون الدستوري السعودي:</strong> مجموعة القواعد القانونية التي تحدد شكل الدولة السعودية، ونظام الحكم فيها، وطريقة ممارسة السلطة، والعلاقة بين الدولة والأفراد، والحقوق والحريات العامة، <strong>والمستمدة من الشريعة الإسلامية والأنظمة الوطنية</strong>.</li>
                    <li>
                      <strong>المصادر الرئيسية الخمسة:</strong>
                      <ol>
                        <li><strong>الشريعة الإسلامية:</strong> المرجعية العليا والأساسية لكل الأنظمة (القرآن الكريم والسنة النبوية).</li>
                        <li><strong>الأعراف الدستورية المحلية:</strong> مثل مبدأ الشورى، والمجلس المفتوح، ونظام الملازمة والبيعة.</li>
                        <li>
                          <strong>الأنظمة (القوانين) الدستورية الوطنية:</strong>
                          <ul>
                            <li><strong>تعريف النظام:</strong> القواعد التنظيمية المكتوبة الصادرة من السلطة المختصة (<strong>أمر ملكي</strong> أو <strong>مرسوم ملكي</strong>).</li>
                            <li>تشمل <strong>الأنظمة الأساسية الخمسة:</strong> (1) النظام الأساسي للحكم، (2) نظام مجلس الوزراء، (3) نظام مجلس الشورى، (4) نظام المناطق، (5) نظام هيئة البيعة.</li>
                          </ul>
                        </li>
                        <li><strong>أحكام وقواعد القانون الدستوري العام:</strong> المبادئ المستقرة التي لا تتصادم مع الشريعة.</li>
                        <li><strong>المعاهدات والاتفاقيات الدولية:</strong> التي انضمت إليها المملكة وصادقت عليها بمرسوم ملكي.</li>
                      </ol>
                    </li>
                  </ul>
                </li>
              </ul>
            `,
            arSummary:
              'يستمد القانون الدستوري السعودي خصوصيته من جعل الشريعة الإسلامية حاكمة على جميع الأنظمة، مع الجمع بين الأعراف المستقرة والتنظيمات الحديثة المتمثلة في الأنظمة الأساسية الصادرة عن ولي الأمر.',
            idTrans: `
              <ul>
                <li><strong>Sejarah &amp; Perkembangan:</strong> Pada Negara Saudi Pertama dan Kedua, negara berdiri di atas <em>Perjanjian Dir'iyyah</em> antara Imam Muhammad bin Saud dan Syekh Muhammad bin Abdul Wahhab dengan rujukan Al-Qur'an, Sunnah, kebiasaan lokal, dan sistem Imamah. Di era modern (Raja Abdulaziz dst.), lahir <em>Instruksi Dasar Kerajaan Hijaz</em> (1345 H/1926 M), <em>Perwakilan Umum</em> &amp; <em>Dewan Agen</em> (1350 H/1931 M), <em>Dewan Menteri</em> (1373 H/1953 M), hingga <em>Peraturan-peraturan Dasar</em> (1412 H/1992 M).</li>
                <li><strong>Definisi &amp; Sumber:</strong> Hukum Konstitusi Saudi adalah kaidah hukum penentu bentuk negara, pemerintahan, kekuasaan, dan hak warga yang bersumber dari Syariat Islam dan peraturan nasional. Lima sumbernya: (1) Syariat Islam, (2) Kebiasaan konstitusional lokal (Syura, Majelis Terbuka, Baiat), (3) Peraturan Nasional (<em>Nidham</em>, dikeluarkan via <em>Amr Malaki</em> atau <em>Marsum Malaki</em>, mencakup 5 Peraturan Dasar), (4) Prinsip Hukum Konstitusi Umum yang selaras Syariat, dan (5) Perjanjian Internasional yang diratifikasi via Dekrit Raja.</li>
              </ul>
            `,
            idSyarah: `
              <p>Hafalkan 4 tahun emas evolusi kelembagaan Saudi: <strong>1345 H</strong> (Instruksi Dasar Hijaz) → <strong>1350 H</strong> (Dewan Agen) → <strong>1373 H</strong> (Dewan Menteri) → <strong>1412 H</strong> (5 Peraturan Dasar/UUD). Perhatikan pula mengapa Saudi tidak memakai kata <em>Qanun</em>: karena <em>Qanun</em> berkonotasi hukum buatan manusia yang lepas dari wahyu, sehingga mereka memakai kata <strong>النظام (An-Nidham)</strong> yang tunduk di bawah Syariat.</p>
            `,
            examTrap:
              'ID: Di Arab Saudi, istilah resmi untuk undang-undang adalah النظام (An-Nidham), bukan Al-Qanun. Hafalkan juga daftar 5 Peraturan Dasar (الأنظمة الأساسية الخمسة). | AR: يُستخدم في المملكة مصطلح (النظام) بدلاً من (القانون)، ويصدر بأمر ملكي أو مرسوم ملكي، والأنظمة الأساسية خمسة: الحكم، مجلس الوزراء، مجلس الشورى، المناطق، وهيئة البيعة.',
          },
          {
            id: 'b2_2',
            branch: 'b2',
            arTitle: 'الفصل الثامن: المقومات القانونية لقيام المملكة العربية السعودية',
            idTitle: 'Bab 2.2: Syarat Hukum Berdirinya Kerajaan Arab Saudi',
            arSyarah: `
              <ul>
                <li><strong>المبحث الأول: الشعب:</strong> العنصر البشري الأساسي للدولة، وينظمه قانوناً <strong>نظام الجنسية السعودية</strong> الذي يحدد شروط التمتع بالجنسية وحقوق المواطنة والالتزامات المترتبة عليها.</li>
                <li>
                  <strong>المبحث الثاني: الإقليم:</strong> النطاق الجغرافي الذي تمارس عليه الدولة سيادتها الكاملة، ويشمل:
                  <ul>
                    <li><strong>الإقليم الأرضي:</strong> الحدود البرية المحددة بموجب معاهدات دولية.</li>
                    <li><strong>الإقليم المائي:</strong> البحر الإقليمي الممتد لـ <strong>12 ميلاً بحرياً</strong> وفق قواعد قانون البحار الدولي.</li>
                    <li><strong>الإقليم الجوي:</strong> الطبقات الهوائية التي تعلو الإقليمين البري والمائي.</li>
                  </ul>
                </li>
                <li>
                  <strong>المبحث الثالث: الهيئة الحاكمة (التطور المؤسسي للسلطة):</strong>
                  <ul>
                    <li><strong>المجلس الأهلي (1343هـ / 1924م)</strong> و<strong>الهيئة التأسيسية (1344هـ / 1926م)</strong>.</li>
                    <li><strong>النيابة العامة (1344هـ)</strong> التي تطورت لاحقاً لتصبح <strong>وزارة الداخلية</strong>.</li>
                    <li><strong>مجلس الوكلاء (1350هـ / 1931م)</strong>.</li>
                    <li><strong>مجلس الوزراء (1373هـ / 1953م)</strong> كجهة مركزية للممارسة التنفيذية والإدارية.</li>
                  </ul>
                </li>
                <li>
                  <strong>المبحث الرابع: إعلان توحيد المملكة العربية السعودية:</strong>
                  <ul>
                    <li>صدر <strong>الأمر الملكي رقم (2716)</strong> بتاريخ <strong>17 جمادى الأولى 1351هـ (23 سبتمبر 1932م)</strong> بتغيير اسم الدولة من <em>«المملكة الحجازية والنجدية وملحقاتها»</em> إلى <strong>«المملكة العربية السعودية»</strong>.</li>
                    <li><strong>الأثر القانوني:</strong> ترتب على هذا الإعلان <strong>استمرار الشخصية القانونية الدولية</strong> للدولة والالتزام بالمعاهدات والاتفاقيات الدولية السابقة.</li>
                  </ul>
                </li>
              </ul>
            `,
            arSummary:
              'اكتملت للمملكة العربية السعودية كافة الأركان القانونية للدولة الحديثة (شعب، إقليم، سلطة حاكمة)، وتوج ذلك بالأمر الملكي لتوحيد المملكة عام 1932م الذي أقر كينونتها القانونية والسياسية المستقلة.',
            idTrans: `
              <ul>
                <li><strong>Rakyat:</strong> Diatur secara hukum melalui <em>Sistem Kewarganegaraan Saudi</em>.</li>
                <li><strong>Wilayah:</strong> Mencakup daratan (berdasarkan perjanjian internasional), perairan (laut teritorial sepanjang 12 mil laut sesuai hukum laut internasional), dan ruang udara di atas keduanya.</li>
                <li><strong>Otoritas Pemerintahan:</strong> Berevolusi dari <em>Dewan Rakyat</em> (1343 H/1924 M) dan <em>Dewan Konstituante</em> (1344 H/1926 M), <em>Perwakilan Umum</em> (1344 H, cikal bakal Kemendagri), <em>Dewan Agen</em> (1350 H/1931 M), hingga <em>Dewan Menteri</em> (1373 H/1953 M).</li>
                <li><strong>Deklarasi Penyatuan:</strong> Melalui <em>Perintah Raja No. 2716</em> tanggal 17 Jumadil Awal 1351 H (23 September 1932 M), nama negara berubah dari "Kerajaan Hijaz, Najd, dan Wilayah Taklukannya" menjadi "Kerajaan Arab Saudi". Dampak hukumnya adalah berlanjutnya kepribadian hukum internasional negara tersebut beserta seluruh perjanjian internasional sebelumnya.</li>
              </ul>
            `,
            idSyarah: `
              <p>Bab 8 ini membuktikan bahwa Arab Saudi memenuhi seluruh syarat negara modern dari Bab 2. Poin penting yang sering ditanyakan adalah efek hukum dari Deklarasi Penyatuan 1932: perubahan nama negara <strong>tidak membatalkan</strong> perjanjian-perjanjian internasional yang sudah diteken sebelumnya, karena kepribadian hukum negaranya tetap berlanjut (<em>istimrar asy-syakhshiyyah al-qanuniyyah</em>).</p>
            `,
            examTrap:
              'ID: Hafalkan angka-angka kunci: Laut teritorial = 12 mil laut; Nomor Perintah Raja Penyatuan = 2716; Tanggal = 17 Jumadil Awal 1351 H / 23 September 1932 M (Hari Nasional Saudi). | AR: احفظ الأرقام المحورية: البحر الإقليمي (12 ميلاً بحرياً)، الأمر الملكي للتوحيد رقم (2716) بتاريخ (17 جمادى الأولى 1351هـ / 23 سبتمبر 1932م)، والأثر المترتب عليه (استمرار الشخصية القانونية الدولية).',
          },
          {
            id: 'b2_3',
            branch: 'b2',
            arTitle: 'الفصل التاسع: النظام الأساسي للحكم',
            idTitle: 'Bab 2.3: Sistem Dasar Pemerintahan (UUD Arab Saudi)',
            arSyarah: `
              <p><em>(ملاحظة: ص 201 إلى ص 205 محذوفة، والبداية المقررة من المبحث الثاني ص 206)</em></p>
              <ul>
                <li>
                  <strong>المبحث الثاني: السمات العامة للنظام الأساسي للحكم:</strong>
                  <ul>
                    <li><strong>تعريف النظام الأساسي للحكم:</strong> الوثيقة الدستورية المكتوبة الصادرة بـ <strong>الأمر الملكي رقم (أ/90)</strong> بتاريخ <strong>27/8/1412هـ (1992م)</strong>، والتي تحدد شكل الدولة ونظام الحكم والسلطات العامة وحقوق الأفراد وواجباتهم وفق الشريعة الإسلامية.</li>
                    <li>
                      <strong>أبرز السمات:</strong>
                      <ol>
                        <li><strong>الانتماء العربي والإسلامي:</strong> (المادة الأولى: المملكة دولة عربية إسلامية ذات سيادة تامة، دينها الإسلام، <strong>ودستورها كتاب الله وسنة رسوله</strong>).</li>
                        <li><strong>كفالة الحقوق والحريات:</strong> حماية الملكية الخاصة، وحرمة المساكن، وتوفير الرعاية الصحية والتعليم.</li>
                        <li><strong>المرونة:</strong> إمكانية تعديل أحكامه بأمر ملكي، <strong>مع عدم جواز تعديل القواعد الثابتة المستمدة من قطعية الشريعة</strong>.</li>
                        <li><strong>التطوير والتحديث:</strong> الجمع بين الأصالة الإسلامية والمعاصرة في إدارة الدولة.</li>
                      </ol>
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>المبحث الثالث والرابع: مقومات المجتمع والحكم:</strong>
                  <ul>
                    <li><strong>مقومات المجتمع:</strong> <strong>الأسرة</strong> هي نواة المجتمع السعودي، وتُربى على العقيدة الإسلامية والولاء للطاعة وحب الوطن.</li>
                    <li><strong>مقومات الحكم:</strong> يقوم الحكم على ثلاثة مبادئ رئيسية: <strong>العدل</strong>، و<strong>الشورى</strong>، و<strong>المساواة</strong> وفق الشريعة الإسلامية.</li>
                  </ul>
                </li>
                <li>
                  <strong>المبحث الخامس إلى الثامن: نظام الحكم ورئاسة الدولة وولاية العهد:</strong>
                  <ul>
                    <li><strong>نظام الحكم:</strong> ملكي في أبناء الملك المؤسس عبدالعزيز بن عبدالرحمن الفيصل آل سعود وأبناء الأبناء.</li>
                    <li><strong>هيئة البيعة:</strong> هيئة تتولى اختيار الملك وولي العهد لضمان استقرار وانتقال الحكم بسلاسة وشرعية.</li>
                    <li><strong>صلاحيات الملك:</strong> رئيس الدولة، ورئيس مجلس الوزراء، والقائد الأعلى للقوات المسلحة، والمرجع الرئيسي للسلطات الثلاث.</li>
                  </ul>
                </li>
                <li>
                  <strong>المبحث التاسع: سلطات الدولة (تتكامل وتتعاون تحت مظلة قيادة الملك):</strong>
                  <ol>
                    <li><strong>السلطة القضائية:</strong> تتولاها المحاكم المستقلة وتطبق أحكام الشريعة الإسلامية.</li>
                    <li><strong>السلطة التنفيذية:</strong> يتولاها مجلس الوزراء والوزارات والهيئات الحكومية.</li>
                    <li><strong>السلطة التنظيمية:</strong> يتولاها <strong>مجلس الوزراء</strong> و<strong>مجلس الشورى</strong> لإصدار الأنظمة واللوائح.</li>
                  </ol>
                </li>
                <li>
                  <strong>المبحث العاشر إلى الرابع عشر: الحقوق والواجبات والتنظيم المالي:</strong>
                  <ul>
                    <li><strong>الحقوق والواجبات:</strong> حماية حقوق الإنسان، وتوفير الأمن والعمل والرعاية الاجتماعية؛ مقابل التزام المواطن بالدفاع عن الوطن والدين والحفاظ على الوحدة الوطنية.</li>
                    <li><strong>الشؤون المالية والإدارية:</strong> تنظيم الميزانية العامة، جباية الزكاة والضرائب وفق الأنظمة، وخضوع التصرفات المالية للرقابة المالية والإدارية.</li>
                  </ul>
                </li>
              </ul>
            `,
            arSummary:
              'يمثل النظام الأساسي للحكم (1412هـ) الدستور المكتوب للمملكة العربية السعودية، حيث ينظم هيكلية السلطات وتوزيع الاختصاصات، ويؤكد مرجعية الشريعة الإسلامية، ويكفل الحقوق والواجبات وفق مبادئ العدل والشورى والمساواة.',
            idTrans: `
              <p><em>Sistem Dasar Pemerintahan</em> adalah dokumen konstitusi tertulis Arab Saudi yang diterbitkan melalui Perintah Raja No. (A/90) tanggal 27/8/1412 H (1992 M). Empat ciri utamanya: Identitas Arab-Islam (Pasal 1: konstitusinya adalah Kitabullah dan Sunnah Rasul-Nya), jaminan hak dan kebebasan, fleksibilitas amandemen via Perintah Raja (kecuali aturan <em>qath'i</em> dari Syariat), serta modernisasi. Pilar masyarakatnya adalah keluarga, sedangkan tiga pilar pemerintahannya adalah Keadilan, Musyawarah (<em>Syura</em>), dan Kesetaraan. Sistem pemerintahannya monarki pada keturunan Raja Abdulaziz dengan <em>Dewan Baiat</em> sebagai pengatur suksesi. Tiga kekuasaan negara di bawah naungan Raja adalah Yudikatif (Pengadilan), Eksekutif (Dewan Menteri), dan Regulasi/Organisasional (<em>Tandhimiyyah</em> — Dewan Menteri &amp; Majelis Syura). Bab ini juga mengatur hak/kewajiban warga serta pengelolaan APBN, zakat, pajak, dan audit keuangan.</p>
            `,
            idSyarah: `
              <p>Ada dua hal yang sangat unik di <em>Nidham Asasi lil Hukm</em> ini:</p>
              <ol>
                <li>Sifat <strong>Fleksibel (المرونة)</strong> di sini bersyarat: pasal-pasal administratif bisa diubah dengan <em>Amr Malaki</em>, tetapi aturan yang berasal dari hukum pasti (<em>qath'i</em>) dalam Al-Qur'an dan Sunnah bersifat permanen dan tidak boleh diubah.</li>
                <li>Untuk lembaga pembuat aturan, Saudi sengaja menyebutnya <strong>السلطة التنظيمية (Kekuasaan Regulasi/Penataan)</strong>, bukan <em>As-Sulthah at-Tasyri'iyyah</em> (Legislatif/Pembuat Syariat), karena dalam keyakinan Islam pembuat syariat mutlak hanyalah Allah SWT.</li>
              </ol>
            `,
            examTrap:
              'ID: Jangan terkecoh oleh istilah السلطة التشريعية; istilah resmi di UUD Arab Saudi adalah السلطة التنظيمية (dipegang bersama oleh Dewan Menteri dan Majelis Syura). Ingat juga nomor Perintah Raja: (أ/90) tanggal 27/8/1412 H. | AR: يُستخدم مصطلح (السلطة التنظيمية) بدلاً من (التشريعية)، ومرونة النظام الأساسي للحكم لا تشمل القواعد الثابتة المستمدة من قطعية الشريعة الإسلامية.',
          },
        ],
      },
    ],
  },
};

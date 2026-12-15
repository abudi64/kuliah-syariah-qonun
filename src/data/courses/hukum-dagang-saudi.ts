import { CourseData } from "@/types/course";

export const hukumDagangSaudi: CourseData = {
  slug: "hukum-dagang-saudi",
  semester: 3,
  category: "Qonun",
  examTag: "UAS",
  arTitle: "القانون التجاري السعودي",
  idTitle: "Hukum Dagang Arab Saudi",
  descriptionAr: "مراجعة شاملة للمدخل إلى النظام التجاري، ونظرية الأعمال التجارية، ونظرية التاجر والتزاماته النظامية.",
  descriptionId: "Ringkasan lengkap & peta pikiran UAS: Pengantar Hukum Dagang, Teori Perbuatan Dagang, serta Teori Pedagang dan Kewajibannya.",
  reference: "د. زياد بن أحمد القرشي (Dr. Ziyad bin Ahmad Al-Qurashi)",
  branches: [
    {
      id: "root",
      hex: "#1e3a5f",
      arLabel: "المحور الرئيسي",
      idLabel: "Topik Utama",
    },
    {
      id: "b1",
      hex: "#0f766e",
      arLabel: "أولاً: المدخل إلى النظام التجاري",
      idLabel: "I. Pengantar Hukum Dagang",
      shortArLabel: "المدخل",
      shortIdLabel: "Pengantar",
    },
    {
      id: "b2",
      hex: "#2563eb",
      arLabel: "ثانياً: الباب الأول – الأعمال التجارية",
      idLabel: "II. Bab I: Perbuatan Dagang",
      shortArLabel: "الأعمال التجارية",
      shortIdLabel: "Perbuatan Dagang",
    },
    {
      id: "b3",
      hex: "#b45309",
      arLabel: "ثالثاً: الباب الثاني – التاجر والتزاماته",
      idLabel: "III. Bab II: Pedagang & Kewajibannya",
      shortArLabel: "التاجر والتزاماته",
      shortIdLabel: "Pedagang & Kewajiban",
    },
  ],
  tree: {
      id: 'root',
      branch: 'root',
      arTitle: 'القانون التجاري السعودي',
      idTitle: 'Hukum Dagang Arab Saudi (Kisi-kisi UAS)',
      arSyarah: `
        <p>يُعرَّف <strong>القانون التجاري</strong> بأنه فرع من فروع القانون الخاص يختص بتنظيم <strong>الأعمال التجارية</strong>، ونشاط <strong>التجار</strong> المتعلق بممارسة التجارة. وهو أضيق نطاقاً من القانون المدني، مع اعتبار <strong>الشريعة الإسلامية</strong> في المملكة العربية السعودية هي الشريعة العامة التي يُرجع إليها فيما لم يرد فيه نص تنظيمي.</p>
        <p>يرتكز مقرر الاختبار النهائي على ثلاثة محاور كبرى مترابطة:</p>
        <ul>
          <li><strong>أولاً: المدخل إلى النظام التجاري</strong> (خصائصه، نطاق تطبيقه، والآثار النظامية للتفرقة بين العمل التجاري والمدني).</li>
          <li><strong>ثانياً: الباب الأول – نظرية الأعمال التجارية</strong> (الأصلية المنفردة، بطريق المقاولة، بالتبعية، والأعمال المختلطة).</li>
          <li><strong>ثالثاً: الباب الثاني – نظرية التاجر والتزاماته</strong> (شروط اكتساب الصفة وموانعها، والالتزامات النظامية الأربعة للتاجر).</li>
        </ul>
      `,
      arSummary: 'القانون التجاري السعودي فرع مستقل من القانون الخاص ينظم الأعمال التجارية والتجار، وتُعد الشريعة الإسلامية مرجعه العام، ويقوم الاختبار النهائي على المدخل، ونظرية الأعمال التجارية، ونظرية التاجر والتزاماته.',
      idTrans: `
        <p><strong>Hukum Dagang (القانون التجاري)</strong> didefinisikan sebagai cabang dari hukum privat (القانون الخاص) yang khusus mengatur <strong>perbuatan-perbuatan dagang (الأعمال التجارية)</strong> dan aktivitas <strong>para pedagang (التجار)</strong> yang berkaitan dengan praktik perdagangan. Cakupannya lebih sempit dari Hukum Perdata, dengan <strong>Syariat Islam (الشريعة الإسلامية)</strong> sebagai hukum umum di Arab Saudi yang menjadi rujukan bila tidak ada teks regulasi.</p>
        <p>Materi UAS bertumpu pada tiga pilar besar: (1) Pengantar Sistem Hukum Dagang, (2) Bab I: Teori Perbuatan Dagang, dan (3) Bab II: Teori Pedagang dan Kewajibannya.</p>
      `,
      idSyarah: `
        <p>Peta pikiran ini dirancang khusus mengikuti kisi-kisi UAS dari buku Dr. Ziyad bin Ahmad Al-Qurashi. Klik setiap cabang untuk membaca <strong>Syarah Arab</strong>, <strong>Terjemahan Indonesia</strong>, dan <strong>Syarah Indonesia</strong> secara lengkap.</p>
        <p>Secara garis besar, logika hukum dagang Saudi terbagi menjadi: <em>mengapa hukum dagang dipisah dari perdata</em> (Cabang 1), <em>perbuatan apa saja yang masuk ranah dagang</em> (Cabang 2), dan <em>siapa yang disebut pedagang serta apa kewajibannya</em> (Cabang 3).</p>
      `,
      examTrap: 'Ingat! Di Arab Saudi, jika tidak ada teks dalam UU Dagang, hakim merujuk ke Syariat Islam sebagai الشريعة العامة (bukan langsung ke KUH Perdata sekuler).',
      children: [
        // ==================== BRANCH 1 ====================
        {
          id: 'b1',
          branch: 'b1',
          arTitle: 'أولاً: المدخل إلى النظام التجاري',
          idTitle: 'I. Pengantar Sistem Hukum Dagang',
          arSyarah: `
            <p>يتناول هذا المحور الأسس التي استقل بها القانون التجاري عن القانون المدني، وهي:</p>
            <ul>
              <li><strong>خصائص النظام التجاري:</strong> السرعة، والمرونة، وتعزيز الائتمان، ومبدأ حرية الإثبات.</li>
              <li><strong>نطاق تطبيق النظام التجاري السعودي:</strong> الجمع بين النظرية الموضوعية والنظرية الشخصية.</li>
              <li><strong>الآثار النظامية للتفرقة بين العمل التجاري والمدني:</strong> التضامن، الإثبات، الاختصاص القضائي، والإفلاس مقابل الإعسار.</li>
            </ul>
          `,
          arSummary: 'استقل النظام التجاري لطبيعة السوق المتسارعة، وجمع المنظم السعودي بين المعيار الموضوعي والشخصي، ورتب آثاراً جوهرية على التمييز بين العمل التجاري والمدني.',
          idTrans: `<p>Bagian ini membahas dasar kemandirian Hukum Dagang dari Hukum Perdata: (1) Karakteristik Hukum Dagang, (2) Ruang lingkup penerapan Hukum Dagang Saudi, dan (3) Konsekuensi hukum pembedaan antara perbuatan dagang dan perdata.</p>`,
          idSyarah: `<p>Pilar pertama ini adalah fondasi sebelum masuk ke detail akad. Pertanyaan UAS di bagian ini biasanya meminta perbandingan (مقارنة) antara hukum dagang dan perdata, serta sikap sistem Saudi terhadap teori objektif & subjektif.</p>`,
          examTrap: '',
          children: [
            {
              id: 'b1_1',
              branch: 'b1',
              arTitle: 'خصائص النظام التجاري ومقارنتها بالمدني',
              idTitle: 'Karakteristik Hukum Dagang vs Perdata',
              arSyarah: `
                <p>استقل القانون التجاري بقواعد خاصة تلائم طبيعة المعاملات في الأسواق، وتقوم ذاتيته على أربع ركائز تميزه عن النظام المدني:</p>
                <ul>
                  <li><strong>السرعة والمرونة:</strong> المعاملات التجارية متلاحقة وعرضة لتقلب الأسعار وتلف البضائع؛ لذا تتسم قواعدها بالسرعة والمرونة (مثل تداول الأوراق التجارية بالتسليم أو التظهير دون إجراءات حوالة الحق المدنية، واللجوء للتحكيم، وتخصيص قضاء تجاري سريع)، بخلاف القانون المدني الذي يتسم بالبطء والتأني والشكلية.</li>
                  <li><strong>تعزيز الائتمان:</strong> أغلب المعاملات التجارية تتم بالأجل؛ لذا يُشدد النظام ضمانات الوفاء لحماية الثقة (مثل افتراض التضامن، وتطبيق نظام الإفلاس، والتشدد في منح المهلة القضائية)، بينما لا يُفترض التضامن في المدني ويُمنح المدين حسن النية مهلة قضائية.</li>
                  <li><strong>مبدأ حرية الإثبات:</strong> الأصل تجارياً هو حرية الإثبات بكافة الطرق (بما فيها الدفاتر التجارية) لملاءمة سرعة السوق؛ مع مراعاة ما قرره <strong>نظام الإثبات السعودي</strong> من توحيد أدوات الإثبات، واشتراط الكتابة للتصرفات التي تزيد قيمتها على <strong>100 ألف ريال</strong> أو غير محددة القيمة وبعض العقود كعقد الشركة، وقصر حجية الدفاتر التجارية على المنازعات بين التجار.</li>
                </ul>
              `,
              arSummary: 'يقوم النظام التجاري على السرعة والمرونة والائتمان وحرية الإثبات، بينما يغلب على المدني التأني والشكلية ومراعاة المدين المعسر.',
              idTrans: `
                <p>Hukum Dagang berdiri mandiri di atas 4 pilar utama dibanding Hukum Perdata:</p>
                <ul>
                  <li><strong>Kecepatan & Fleksibilitas (السرعة والمرونة):</strong> Transaksi cepat dan rentan fluktuasi harga/kerusakan barang (misalnya peredaran surat berharga via penyerahan/endosemen, arbitrase, peradilan khusus), berbeda dengan perdata yang lambat dan formalistis.</li>
                  <li><strong>Penguatan Kredit (تعزيز الائتمان):</strong> Mayoritas transaksi bertempo (بالأجل), sehingga jaminan pelunasan diperketat (asumsi tanggung renteng, kepailitan, ketat soal tenggang waktu).</li>
                  <li><strong>Kebebasan Pembuktian (حرية الإثبات):</strong> Bebas dengan segala cara, dengan catatan <strong>UU Pembuktian Saudi (نظام الإثبات)</strong> menyeragamkan alat bukti, mensyaratkan tulisan untuk transaksi > 100.000 SAR atau nilai tak tentu serta akad perusahaan, dan membatasi kekuatan buku dagang khusus sengketa antar pedagang.</li>
                </ul>
              `,
              idSyarah: `
                <p>Bayangkan pedagang buah atau importir: mereka tidak mungkin menunggu proses administrasi berbelit seperti jual beli tanah di hukum perdata. Karena itulah hukum dagang dibuat <strong>cepat, fleksibel, dan tegas</strong>.</p>
                <p>Poin penting untuk sistem Saudi modern: jangan hanya hafal teori klasik "dagang = bebas, perdata = tertulis", tapi tambahkan catatan <strong>نظام الإثبات السعودي</strong> yang menyeragamkan alat bukti dan mematok batas <strong>100.000 Riyal</strong> untuk kewajiban bukti tertulis.</p>
              `,
              examTrap: 'Hati-hati! Di Saudi, نظام الإثبات menyeragamkan pembuktian perdata & dagang, tetapi الدفاتر التجارية (buku dagang) HANYA berlaku sebagai bukti dalam sengketa antar sesama pedagang.'
            },
            {
              id: 'b1_2',
              branch: 'b1',
              arTitle: 'نطاق تطبيق النظام التجاري السعودي',
              idTitle: 'Ruang Lingkup: Teori Objektif & Subjektif',
              arSyarah: `
                <p>تنازعت الفقه نظريتان في تحديد نطاق القانون التجاري، وقد جمع المنظم السعودي بينهما:</p>
                <ul>
                  <li><strong>النظرية الموضوعية:</strong> تجعل القانون التجاري <em>قانون الأعمال التجارية</em>؛ فالعبرة بطبيعة العمل لا بصفة القائم به، فيخضع له كل من يقوم بعمل تجاري تاجراً كان أم غير تاجر. وتمتاز بتوسيع نطاق القانون، لكنها تُنتقد لصعوبة حصر الأعمال التجارية وتجددها المستمر.</li>
                  <li><strong>النظرية الشخصية:</strong> تجعل القانون التجاري <em>قانون التجار</em>؛ فلا يُطبق إلا على من يحترف التجارة. وتُنتقد لصعوبة حصر الحرف التجارية، وحرمان غير المحترفين الذين يمارسون أعمالاً تجارية عرضية من مزايا النظام التجاري.</li>
                  <li><strong>موقف المنظم السعودي (الجمع بين النظريتين):</strong> أخذ بـ<strong>النظرية الموضوعية</strong> في المادة (2) من نظام المحكمة التجارية حين عدّد أعمالاً تجارية ولو وقعت لمرة واحدة وبغض النظر عن صفة القائم بها، وأخذ بـ<strong>النظرية الشخصية</strong> في المادة (1) وما بعدها حين عرّف التاجر وفرض عليه التزامات وأحكاماً خاصة لا تنطبق إلا على من تثبت له الصفة التجارية.</li>
                </ul>
              `,
              arSummary: 'جمع المنظم السعودي بين النظرية الموضوعية (المادة 2: طبيعة العمل) والنظرية الشخصية (المادة 1: صفة التاجر والتزاماته).',
              idTrans: `
                <ul>
                  <li><strong>Teori Objektif (النظرية الموضوعية):</strong> Hukum dagang adalah hukum perbuatan dagang; patokannya jenis perbuatan, bukan status pelakunya. Kritiknya: sulit membatasi daftar perbuatan yang terus berkembang.</li>
                  <li><strong>Teori Subjektif (النظرية الشخصية):</strong> Hukum dagang adalah hukum para pedagang; hanya berlaku bagi yang berprofesi dagang. Kritiknya: sulit membatasi profesi dan merugikan non-pedagang.</li>
                  <li><strong>Sikap Regulator Saudi:</strong> Menggabungkan <strong>keduanya</strong> — Objektif di Pasal 2 UU Pengadilan Dagang, dan Subjektif di Pasal 1 dst.</li>
                </ul>
              `,
              idSyarah: `
                <p>Cara mudah menghafal: <strong>الموضوعية = الأعمال</strong> (fokus pada objek/perbuatannya), sedangkan <strong>الشخصية = التجار</strong> (fokus pada subjek/orangnya).</p>
                <p>Jika di soal ditanya: "Apakah sistem Saudi menganut teori objektif saja atau subjektif saja?" Jawabannya tegas: <strong>أخذ بالنظريتين معاً</strong> (mengambil keduanya sekaligus), lalu sebutkan buktinya: Pasal 2 (Objektif) dan Pasal 1 (Subjektif).</p>
              `,
              examTrap: 'Jangan terkecoh soal Benar/Salah yang menyebut "المنظم السعودي أخذ بالنظرية الموضوعية فقط" — itu SALAH! Yang benar adalah menggabungkan keduanya.'
            },
            {
              id: 'b1_3',
              branch: 'b1',
              arTitle: 'الآثار النظامية للتفرقة بين التجاري والمدني',
              idTitle: 'Konsekuensi Hukum Pembedaan Dagang & Perdata',
              arSyarah: `<p>تظهر الأهمية العملية للتمييز بين العمل التجاري والعمل المدني في أربعة آثار نظامية رئيسية: افتراض التضامن، قواعد الإثبات، الاختصاص النوعي للمحاكم التجارية، والتمييز بين الإفلاس التجاري والإعسار المدني.</p>`,
              arSummary: 'تثمر التفرقة بين العمل التجاري والمدني أربعة آثار حاسمة في التضامن والإثبات والقضاء والإفلاس.',
              idTrans: `<p>Urgensi praktis membedakan perbuatan dagang dan perdata tampak pada 4 konsekuensi hukum: asumsi tanggung renteng, pembuktian, kompetensi pengadilan dagang, serta kepailitan vs ketidakmampuan bayar perdata.</p>`,
              idSyarah: `<p>Klik 4 sub-cabang di sebelah kiri untuk mempelajari detail masing-masing konsekuensi hukum secara mendalam.</p>`,
              examTrap: '',
              children: [
                {
                  id: 'b1_3_1',
                  branch: 'b1',
                  arTitle: 'افتراض التضامن بين المدينين',
                  idTitle: 'Asumsi Tanggung Renteng (التضامن)',
                  arSyarah: `
                    <p><strong>في الالتزامات التجارية:</strong> التضامن بين المدينين <strong>مفترض</strong> بمقتضى العرف التجاري عند تعدد المدينين بدين تجاري واحد، دعماً للائتمان؛ فيحق للدائن مطالبة أي مدين بكامل الدين دون أن يدفع بالرجوع على غيره أولاً، ثم يرجع الموفي على بقية المدينين بنسبة حصتهم. ولا يُنفى التضامن تجارياً إلا بنص قانوني أو اتفاق صريح.</p>
                    <p><strong>في الالتزامات المدنية:</strong> التضامن <strong>لا يُفترض</strong>، بل يُشترط للتمسك به وجود نص صريح في القانون أو اتفاق واضح بين الأطراف.</p>
                  `,
                  arSummary: 'التضامن مفترض في الديون التجارية ولا يُنفى إلا بنص أو اتفاق، بينما لا يُفترض في المدنية إلا بنص أو اتفاق.',
                  idTrans: `<p><strong>Dalam Utang Dagang:</strong> Tanggung renteng (التضامن) <strong>diasumsikan otomatis</strong> berdasarkan kebiasaan dagang bila debitur lebih dari satu (kreditur berhak menagih penuh ke salah satu debitur, lalu yang membayar menagih bagian debitur lain), kecuali ditiadakan oleh teks hukum atau perjanjian. <strong>Dalam Utang Perdata:</strong> Tidak diasumsikan, wajib ada teks hukum atau perjanjian.</p>`,
                  idSyarah: `<p>Misalnya A, B, dan C berutang bersama sebesar 300.000 SAR untuk membeli stok barang dagangan. Karena ini utang dagang, kreditur boleh langsung menagih 300.000 SAR penuh kepada A saja! Setelah A lunas, baru A menagih 100.000 masing-masing ke B dan C. Di hukum perdata, kreditur hanya boleh menagih 100.000 per orang kecuali ada perjanjian tanggung renteng.</p>`,
                  examTrap: 'Ingat kebalikannya: di dagang, "اتفاق صريح" dibutuhkan untuk MENIADAKAN (لنفي) tanggung renteng; di perdata, dibutuhkan untuk MENETAPKANNYA.'
                },
                {
                  id: 'b1_3_2',
                  branch: 'b1',
                  arTitle: 'قواعد الإثبات وحرية الإثبات',
                  idTitle: 'Aturan Pembuktian (الإثبات الحر)',
                  arSyarah: `
                    <p><strong>تجارياً:</strong> يتسع نطاق الإثبات ليشمل كافة الطرق التجارية (كالدفاتر التجارية، والفواتير، والمراسلات، والقرائن، والشهادة) دعماً للسرعة والمرونة.</p>
                    <p><strong>مدنياً (في الفقه المقارن):</strong> يتقيد الإثبات في الأصل بوسائل محددة كالكتابة، ولا يُحتج فيه بالدفاتر التجارية ضد الطرف المدني.</p>
                    <p><strong>موقف النظام السعودي:</strong> أخذ بنظام إثبات موحد (نظام الإثبات) أمام المحاكم المدنية والتجارية، مع خصوصية قصر حجية <strong>الدفاتر التجارية</strong> على المنازعات بين التجار بخصوص عمل تجاري.</p>
                  `,
                  arSummary: 'الأصل تجارياً اتساع وحرية الإثبات، وفي المملكة يتوحد نظام الإثبات مع قصر حجية الدفاتر التجارية على النزاعات بين التجار.',
                  idTrans: `<p>Secara komersial, alat bukti sangat luas (termasuk buku dagang) demi kecepatan, sedangkan di hukum perdata komparatif lebih terikat pada tulisan. Di Arab Saudi berlaku UU Pembuktian seragam, dengan kekhususan bahwa buku dagang hanya menjadi bukti antar pedagang.</p>`,
                  idSyarah: `<p>Poin ini sering muncul di soal perbandingan. Pastikan kamu menyebut dua hal: (1) Prinsip umumnya adalah حرية الإثبات تجارياً, dan (2) Di Saudi ada نظام الإثبات موحد dengan pengecualian الدفاتر التجارية khusus antar pedagang.</p>`,
                  examTrap: ''
                },
                {
                  id: 'b1_3_3',
                  branch: 'b1',
                  arTitle: 'الاختصاص النوعي للمحاكم التجارية',
                  idTitle: 'Kompetensi Absolut Pengadilan Dagang',
                  arSyarah: `
                    <p>تقوم المملكة على القضاء المزدوج، وتتقاسم نظر المنازعات التجارية اليوم <strong>المحاكم التجارية</strong> و<strong>اللجان القضائية المتخصصة</strong> (مثل لجان الأوراق المالية والمنازعات المصرفية).</p>
                    <p><strong>أبرز اختصاصات المحكمة التجارية (المادة 16):</strong></p>
                    <ul>
                      <li>المنازعات التي تنشأ بين التجار بسبب أعمالهم التجارية الأصلية أو التبعية.</li>
                      <li>الدعاوى المقامة على التاجر في منازعات العقود التجارية متى زادت قيمة المطالبة الأصلية على <strong>500,000 ريال</strong>.</li>
                      <li>منازعات الشركاء في <strong>شركة المضاربة</strong>.</li>
                      <li>الدعاوى والمخالفات الناشئة عن تطبيق أنظمة <strong>الشركات، والإفلاس، والملكية الفكرية</strong>، والأنظمة التجارية الأخرى.</li>
                    </ul>
                    <p><strong>شرط الإخطار قبل الدعوى:</strong> يجب إخطار المدعى عليه كتابةً بأداء الحق قبل رفع الدعوى بـ <strong>15 يوماً على الأقل</strong> (وتُستثنى الدعاوى اليسيرة والمستعجلة وما تكون الجهة الإدارية طرفاً فيه)، وهو إجراء غير مشروط في المحاكم العامة (المدنية).</p>
                  `,
                  arSummary: 'تختص المحاكم التجارية بمنازعات التجار والدعاوى على التاجر فوق 500 ألف ريال وأنظمة الشركات والإفلاس والملكية الفكرية، مع وجوب الإخطار قبل الدعوى بـ 15 يوماً.',
                  idTrans: `<p>Sengketa dagang ditangani <strong>Pengadilan Dagang (المحاكم التجارية)</strong> dan Komite Khusus (Pasar Modal, Perbankan). Wewenangnya meliputi: sengketa antar pedagang (asli/ikutan), gugatan kontrak dagang terhadap pedagang bernilai <strong>> 500.000 Riyal</strong>, sengketa syirkah mudharabah, serta perkara UU Perusahaan, Kepailitan, dan HKI. Wajib ada <strong>somasi tertulis (الإخطار) minimal 15 hari</strong> sebelum gugatan.</p>`,
                  idSyarah: `<p>Hafalkan dua angka sakti di sini: <strong>500.000 Riyal</strong> (batas minimal nilai gugatan kontrak dagang terhadap pedagang) dan <strong>15 hari</strong> (batas minimal somasi tertulis sebelum menggugat di Pengadilan Dagang).</p>`,
                  examTrap: 'Angka 500.000 Riyal adalah batas kompetensi Mahkamah Tijariyah untuk gugatan kontrak dagang terhadap pedagang, sedangkan 100.000 Riyal adalah batas wajib pembukuan/daftar dagang & bukti tertulis. Jangan tertukar!'
                },
                {
                  id: 'b1_3_4',
                  branch: 'b1',
                  arTitle: 'الإفلاس التجاري مقابل الإعسار المدني',
                  idTitle: 'Kepailitan Dagang vs Ketidakmampuan Bayar Perdata',
                  arSyarah: `
                    <p><strong>الإفلاس التجاري:</strong> يخضع التاجر والمهني المتعثر لـ<strong>نظام الإفلاس (1439هـ)</strong> الذي يتسم بالصرامة وتنظيم إجراءات جماعية تحت إشراف لجنة الإفلاس، وهي: <strong>التسوية الوقائية، إعادة التنظيم المالي، التصفية، والتصفية الإدارية</strong>. كما يتشدد القضاء التجاري في منح <strong>المهلة القضائية</strong> للمدين دعماً للائتمان.</p>
                    <p><strong>الإعسار المدني:</strong> يخضع المدين المدني غير التاجر لأحكام الإعسار المدني الأخف وطأة، ويجوز للقاضي المدني منح المدين حسن النية مهلة قضائية أو تقسيطاً استناداً لقوله تعالى: ﴿وَإِنْ كَانَ ذُو عُسْرَةٍ فَنَظِرَةٌ إِلَى مَيْسَرَةٍ﴾.</p>
                    <p><em>ملحوظة نظامية:</em> أجازت اللائحة التنفيذية لنظام التنفيذ لقاضي التنفيذ منح مهلة أو تقسيط بقرار مسبب قابل للاستئناف دون تفريق بين المدني والتجاري.</p>
                  `,
                  arSummary: 'يخضع التاجر لنظام الإفلاس الصارم وإجراءاته الجماعية ويتشدد في منحه مهلة، بينما يخضع المدني للإعسار الأخف وطأة وجواز المهلة القضائية.',
                  idTrans: `<p><strong>Kepailitan (الإفلاس):</strong> Berlaku bagi pedagang & profesional di bawah UU Kepailitan 1439H (4 prosedur: Perdamaian Preventif, Restrukturisasi Finansial, Likuidasi, Likuidasi Administratif) serta ketat dalam pemberian tenggang waktu. <strong>Ketidakmampuan Bayar Perdata (الإعسار):</strong> Lebih ringan dan hakim boleh memberi masa tenggang (المهلة القضائية) bagi debitur beritikad baik.</p>`,
                  idSyarah: `<p>Kenapa kepailitan dagang lebih keras? Karena jika satu pedagang gagal bayar, efek dominonya bisa menjatuhkan banyak pedagang lain di pasar. Maka UU Kepailitan mengatur mekanisme kolektif agar usaha yang masih bisa diselamatkan dibantu bangkit, atau asetnya dibagi adil ke semua kreditur.</p>`,
                  examTrap: 'Ingat 4 prosedur UU Kepailitan 1439H: التسوية الوقائية، إعادة التنظيم المالي، التصفية، التصفية الإدارية.'
                }
              ]
            }
          ]
        },

        // ==================== BRANCH 2 ====================
        {
          id: 'b2',
          branch: 'b2',
          arTitle: 'ثانياً: الباب الأول – نظرية الأعمال التجارية',
          idTitle: 'II. Bab I: Teori Perbuatan Dagang',
          arSyarah: `
            <p>لم يضع المنظم السعودي تعريفاً عاماً للعمل التجاري، بل اكتفى في <strong>المادة (2) من نظام المحكمة التجارية</strong> بسرد طائفة من الأعمال الأصلية، وتنقسم الأعمال التجارية إلى أربعة محاور:</p>
            <ol>
              <li>الأعمال التجارية الأصلية المنفردة.</li>
              <li>الأعمال التجارية بطريق المقاولة (المشروع).</li>
              <li>الأعمال التجارية بالتبعية.</li>
              <li>الأعمال التجارية المختلطة.</li>
            </ol>
          `,
          arSummary: 'لم يعرّف المنظم العمل التجاري بل عدّده في المادة (2)، وتنتظم دراسته في الأعمال المنفردة، والمقاولات، والتبعية، والمختلطة.',
          idTrans: `<p>Regulator Saudi tidak membuat definisi abstrak untuk perbuatan dagang, melainkan mendaftarnya dalam Pasal 2 UU Pengadilan Dagang. Pembahasannya mencakup: Perbuatan Tunggal, Proyek/Usaha (المقاولة), Ikutan (بالتبعية), dan Campuran (المختلطة).</p>`,
          idSyarah: `<p>Bab I adalah bagian paling padat di ujian UAS. Fokuslah pada syarat-syarat, pengecualian, dan contoh kasus nyata (seperti petani, dokter, properti, cek, dan pengangkutan).</p>`,
          examTrap: '',
          children: [
            {
              id: 'b2_1',
              branch: 'b2',
              arTitle: '1. الأعمال التجارية الأصلية المنفردة',
              idTitle: '1. Perbuatan Dagang Asli Tunggal',
              arSyarah: `<p>هي الأعمال التي اعتبرها المنظم تجارية لذاتها وبحسب طبيعتها <strong>ولو وقعت لمرة واحدة</strong> وبصرف النظر عن صفة القائم بها تاجراً كان أم غير تاجر. وتشمل: الشراء لأجل البيع أو التأجير، الأوراق التجارية، الصرف والبنوك، السمسرة، وأعمال الملاحة البحرية.</p>`,
              arSummary: 'تكتسب الأعمال المنفردة الصفة التجارية ولو وقعت مرة واحدة دون اشتراط صفة التاجر أو وجود مشروع.',
              idTrans: `<p>Perbuatan yang dianggap dagang berdasarkan sifat aslinya <strong>meskipun dilakukan hanya sekali</strong> dan tanpa memandang apakah pelakunya pedagang atau bukan.</p>`,
              idSyarah: `<p>Kata kuncinya: <strong>ولو وقعت لمرة واحدة</strong> (meski hanya sekali). Tidak perlu punya toko atau perusahaan.</p>`,
              examTrap: '',
              children: [
                {
                  id: 'b2_1_1',
                  branch: 'b2',
                  arTitle: 'الشراء لأجل البيع أو التأجير (الشروط الأربعة)',
                  idTitle: 'Pembelian untuk Dijual/Disewakan (4 Syarat)',
                  arSyarah: `
                    <p>يُعد العمود الفقري للأعمال التجارية (المادة 2/أ)، ويشترط لاعتباره تجارياً توافر <strong>أربعة شروط متلازمة</strong>:</p>
                    <ol>
                      <li><strong>وقوع شراء مسبق:</strong> أي اكتساب الملكية بمقابل مادي (نقداً) أو عيني (مقايضة). فمن باع شيئاً حصل عليه بإرث أو هبة أو وصية فعمله مدني.</li>
                      <li><strong>أن يقع الشراء على منقول:</strong> سواء كان منقولاً مادياً (كالبضائع والمأكولات) أم معنوياً (كالأسهم وبراءات الاختراع). وتُستبعد <strong>العقارات</strong> في الأصل وتُعد مدنية، إلا في حالات <strong>الاستثمار والتطوير والتقسيم العقاري</strong> أو <strong>التأجير المقترن بخدمات تجارية</strong> (كالفنادق والشقق الفندقية) فتُعد تجارية.</li>
                      <li><strong>قصد إعادة البيع أو التأجير:</strong> العبرة بتوافر هذه النية هي <strong>وقت إبرام عقد الشراء</strong>، ويقع عبء إثباتها على من يدعي تجارية العمل (وتقوم قرينة عليها إذا كان الشراء بكميات كبيرة تزيد على حاجة الشخص). فمن اشترى منقولاً بنية بيعه ثم عدل واحتفظ به ظل عمله <strong>تجارياً</strong>، والعكس بالعكس.</li>
                      <li><strong>قصد تحقيق الربح:</strong> يكفي توافر نية المضاربة والربح وقت الشراء ولو انتهى البيع الفعلي بخسارة (كالبيع بخسارة تلافياً لفساد السلعة). وبذلك تخرج <strong>الجمعيات التعاونية</strong> التي تبيع لأعضائها بسعر التكلفة وتُعد أعمالها مدنية.</li>
                    </ol>
                  `,
                  arSummary: 'يشترط لتجارية الشراء لأجل البيع أربعة شروط متلازمة: شراء مسبق، على منقول، بنية إعادة البيع أو التأجير وقت الشراء، وقصد تحقيق الربح.',
                  idTrans: `
                    <p>Tulang punggung perbuatan dagang (Pasal 2/أ) dengan <strong>4 syarat kumulatif</strong>:</p>
                    <ol>
                      <li><strong>Ada pembelian sebelumnya (وقوع شراء):</strong> Memperoleh kepemilikan dengan imbalan uang atau barang.</li>
                      <li><strong>Objeknya benda bergerak (منقول):</strong> Materiil (barang) atau immateriil (saham, paten). Properti (العقار) asalnya perdata, KECUALI investasi/pengembangan properti atau sewa disertai layanan komersial (hotel).</li>
                      <li><strong>Niat menjual/menyewakan kembali:</strong> Patokannya <strong>saat akad pembelian (وقت الشراء)</strong>. Beban pembuktian pada yang mengklaim dagang (indikasinya: beli dalam jumlah besar).</li>
                      <li><strong>Niat meraih keuntungan (قصد الربح):</strong> Cukup ada niat untung saat membeli meski realisasinya rugi. Koperasi yang menjual harga modal keluar dari kategori ini (perdata).</li>
                    </ol>
                  `,
                  idSyarah: `
                    <p>Keempat syarat ini bersifat <strong>kumulatif (متلازمة)</strong> — artinya jika satu saja tidak terpenuhi, maka perbuatan tersebut keluar dari kategori ini dan menjadi perdata.</p>
                    <p><strong>Contoh kasus populer:</strong> Ahmad membeli 100 kardus kurma untuk dijual lagi, tapi akhirnya ia batal menjualnya dan dibagi-bagikan ke keluarga. Apakah pembelian Ahmad tetap dianggap perbuatan dagang? <strong>YA!</strong> Karena patokannya adalah niat <em>pada saat membeli</em>.</p>
                  `,
                  examTrap: 'Beli barang niat dijual lagi lalu batal dan dipakai sendiri = TETAP DAGANG (تجاري). Beli mobil untuk keluarga lalu dijual lagi dan untung = TETAP PERDATA (مدني).'
                },
                {
                  id: 'b2_1_2',
                  branch: 'b2',
                  arTitle: 'الاستثناءات الخارجة عن الشراء لأجل البيع',
                  idTitle: 'Pengecualian (Masuk Ranah Perdata)',
                  arSyarah: `
                    <p>بناءً على اشتراط الشراء المسبق ونية البيع والربح، تخرج ثلاث طوائف وتُعد <strong>أعمالاً مدنية</strong>:</p>
                    <ul>
                      <li><strong>الاستغلال الزراعي:</strong> بيع المزارع لمحصول أرضه، وشراؤه البذور والآلات، وتربية الماشية، وتحويل إنتاجه الزراعي (كالقمح لدقيق والحليب لجبن) أعمال <strong>مدنية</strong> لانتفاء الشراء المسبق. <em>وتتحول إلى تجارية</em> إذا غلب شراء محاصيل الغير لتحويلها، أو اتخذت شكل مشروع زراعي ضخم برؤوس أموال وإدارة فنية، أو بشراء مواشٍ خصيصاً لبيعها بربح.</li>
                      <li><strong>المشتريات بقصد الاستهلاك الشخصي:</strong> كشراء شخص سيارة لاستعماله العائلي ثم بيعها لاحقاً بربح يُعد عملاً <strong>مدنياً</strong> لانتفاء نية البيع والربح وقت الشراء.</li>
                      <li><strong>الإنتاج الذهني والابتكار الفني (والمهن الحرة):</strong> بيع المؤلف لكتابه أو الرسام للوحته أو المخترع لاختراعه، وكذلك عمل أصحاب المهن الحرة (الطبيب والمحامي والمهندس والمحاسب) أعمال <strong>مدنية</strong> لانتفاء الشراء واعتمادها على الجهد الذهني والبدني (ويتقاضون أتعاباً لا ربحاً). <em>بخلاف</em> عمل <strong>دور النشر والطباعة</strong> و<strong>الصيدلي</strong> فهي أعمال <strong>تجارية</strong> لقيامها على الشراء لأجل البيع.</li>
                    </ul>
                  `,
                  arSummary: 'يخرج الاستغلال الزراعي والاستهلاك الشخصي والإنتاج الذهني والمهن الحرة إلى الدائرة المدنية، بخلاف دور النشر والصيدلي.',
                  idTrans: `
                    <p>Tiga aktivitas utama yang keluar dari konsep pembelian untuk dijual kembali (menjadi <strong>Perdata</strong>):</p>
                    <ul>
                      <li><strong>Pertanian (الاستغلال الزراعي):</strong> Menjual panen sendiri & mengolahnya = perdata. Berubah dagang jika dominan membeli panen orang lain, proyek agrobisnis besar, atau membeli ternak khusus untuk dijual lagi.</li>
                      <li><strong>Konsumsi Pribadi (الاستهلاك الشخصي):</strong> Membeli mobil untuk keluarga lalu dijual untung = perdata.</li>
                      <li><strong>Karya Intelektual & Profesi Bebas (الإنتاج الذهني والمهن الحرة):</strong> Penulis, pelukis, dokter, pengacara, insinyur, akuntan = perdata. KECUALI penerbit/percetakan dan apoteker (الصيدلي) = dagang.</li>
                    </ul>
                  `,
                  idSyarah: `
                    <p>Perhatikan perbedaan halus ini: <strong>Dokter</strong> yang menjual obat di kliniknya kepada pasien = <em>Madani bi al-Taba'iyyah</em> (perdata ikutan). Tapi <strong>Apoteker (الصيدلي)</strong> yang membuka apotek = <em>Tijari</em> (dagang) karena murni membeli obat lalu menjualnya kembali!</p>
                  `,
                  examTrap: 'Dokter/Pengacara/Penulis = مدني. Apoteker (الصيدلي) & Penerbit (دور النشر) = تجاري!'
                },
                {
                  id: 'b2_1_3',
                  branch: 'b2',
                  arTitle: 'الأوراق التجارية (الكمبيالة، السند لأمر، الشيك)',
                  idTitle: 'Surat Berharga Dagang (Wesel, Promes, Cek)',
                  arSyarah: `
                    <p>هي محررات مكتوبة وفق أشكال حددها النظام، قابلة للتداول بالطرق التجارية، وتمثل حقاً محله مبلغاً نقدياً واجب الدفع بمجرد الاطلاع أو في ميعاد معين أو قابل للتعيين. وأنواعها ثلاثة:</p>
                    <ul>
                      <li><strong>الكمبيالة (تجارية مطلقاً):</strong> أمر من <strong>الساحب (الدائن)</strong> إلى <strong>المسحوب عليه (المدين)</strong> بدفع مبلغ معين في تاريخ معين أو لدى الاطلاع لشخص ثالث هو <strong>المستفيد</strong> أو لأمره. وهي أداة ائتمان ووفاء معاً، وتُعد <strong>تجارية بصورة مطلقة</strong> في جميع عملياتها (سحباً وتظهيراً وضماناً وقبولاً) حتى لو حُررت بمناسبة عمل مدني ومن شخص مدني (كطبيب يسحب كمبيالة على مريضه بأجرة العملية) وفق المادة (2/ج).</li>
                      <li><strong>السند لأمر:</strong> تعهد غير معلق على شرط من <strong>مصدر السند (المدين)</strong> بالوفاء بمبلغ من النقود في تاريخ معين أو لدى الاطلاع لـ<strong>المستفيد (الدائن)</strong>، وهو أداة ائتمان ووفاء معاً.</li>
                      <li><strong>الشيك:</strong> أمر غير معلق على شرط من <strong>الساحب</strong> إلى <strong>بنك (المسحوب عليه)</strong> بدفع مبلغ نقدي بمجرد الاطلاع للمستفيد أو لحامله أو لأمر الساحب نفسه. وهو <strong>أداة وفاء فقط وليس أداة ضمان</strong>، وهناك عقوبة قاسية لاستخدامه كورقة ضمان.</li>
                    </ul>
                    <p><strong>حدود تجارية السند لأمر والشيك:</strong> انقسم الفقه السعودي إلى رأيين: (1) رأي يرى أنهما تجاريان فقط إذا حررهما تاجر ولعمل تجاري، (2) ورأي آخر <strong>(وهو الراجح في الكتاب المقرر)</strong> يرى أنهما تجاريان <strong>في جميع الأحوال</strong> كالكمبيالة استناداً لعموم المادة (2/ج) ووحدة قواعد نظام الأوراق التجارية.</p>
                  `,
                  arSummary: 'الكمبيالة (3 أطراف) تجارية مطلقاً وأداة وفاء وائتمان، والسند لأمر (طرفان) أداة وفاء وائتمان، والشيك أداة وفاء فقط لا ضمان، والراجح في الكتاب تجارية الثلاثة مطلقاً.',
                  idTrans: `
                    <ul>
                      <li><strong>Wesel (الكمبيالة):</strong> 3 pihak (Penarik/الساحب, Tertarik/المسحوب عليه, Penerima/المستفيد). Alat kredit & pembayaran, <strong>mutlak dagang</strong> meski dibuat dokter untuk pasiennya.</li>
                      <li><strong>Surat Sanggup (السند لأمر):</strong> 2 pihak (Penerbit/مصدر السند & Penerima/المستفيد). Alat kredit & pembayaran.</li>
                      <li><strong>Cek (الشيك):</strong> Perintah ke <strong>bank</strong> dibayar saat diperlihatkan. <strong>Hanya alat pembayaran (أداة وفاء فقط) bukan alat jaminan</strong> (ada sanksi berat jika dipakai jaminan).</li>
                      <li><strong>Batas sifat dagang Promes & Cek:</strong> Pendapat terkuat di buku (الراجح) menyatakan keduanya juga bersifat dagang dalam segala kondisi seperti Wesel.</li>
                    </ul>
                  `,
                  idSyarah: `
                    <p>Cara cepat membedakan ketiganya: <strong>Wesel</strong> = 3 pihak (ada perintah bayar), <strong>Promes</strong> = 2 pihak (janji bayar sendiri), <strong>Cek</strong> = tertariknya PASTI BANK dan tidak boleh bertempo/dijadikan jaminan.</p>
                  `,
                  examTrap: 'Ingat! الشيك أداة وفاء فقط وليس أداة ضمان (Cek hanya alat bayar, bukan jaminan). Sedangkan الكمبيالة و السند لأمر adalah alat bayar DAN kredit (أداتا وفاء وائتمان).'
                },
                {
                  id: 'b2_1_4',
                  branch: 'b2',
                  arTitle: 'أعمال الملاحة البحرية والسمسرة والصرف والبنوك',
                  idTitle: 'Pelayaran Laut, Pialang, Valas & Perbankan',
                  arSyarah: `
                    <ul>
                      <li><strong>أعمال الملاحة (التجارة) البحرية:</strong> ينظمها <em>النظام البحري التجاري</em>، وتشمل بناء السفن التجارية أو الشراعية، وملكيتها، وإصلاحها، وبيعها وشرائها، واستئجارها وتأجيرها، واستغلالها، وشراء آلاتها، وأجور ملاحيها، والحجز عليها، والتأمين البحري. وهي تجارية منفردة لصاحب السفينة أو مجهزها ولو لمرة واحدة. <strong>الاستثناء:</strong> شراء أو بيع أو استئجار <strong>اليخوت ومراكب النزهة الخاصة</strong> للتنزه العائلي يُعد عملاً <strong>مدنياً</strong> لانتفاء نية المضاربة والربح.</li>
                      <li><strong>السمسرة (الدلالة):</strong> وساطة للتقريب بين طرفين لإبرام صفقة مقابل عمولة دون أن يكون السمسار طرفاً أو وكيلاً ولا يُسأل عن التنفيذ (المادة 30). وتُعد <strong>تجارية دائماً للسمسار</strong> ولو وقعت مرة واحدة.</li>
                      <li><strong>الصرف والبنوك:</strong> مبادلة العملات بقصد الربح، وعمليات البنوك (ودائع، قروض، اعتمادات) تجارية دائماً للبنك، <strong>باستثناء البنوك الحكومية</strong> التي تقدم قروضاً دون فوائد (كالبنك الزراعي والعقاري) فأعمالها مدنية.</li>
                    </ul>
                  `,
                  arSummary: 'الملاحة البحرية تجارية منفردة لصاحب السفينة باستثناء مراكب النزهة الخاصة، والسمسرة تجارية دائماً للسمسار، وأعمال البنوك تجارية باستثناء البنوك الحكومية غير الربحية.',
                  idTrans: `<p><strong>Pelayaran Laut (النظام البحري التجاري):</strong> Pembuatan, jual-beli, sewa, operasional kapal niaga, gaji awak, asuransi laut = dagang tunggal bagi pemilik/pengelola kapal. <strong>Pengecualian:</strong> Yacht/kapal pesiar pribadi = perdata. <strong>Pialang (السمسرة):</strong> Selalu dagang bagi broker meski sekali. <strong>Bank & Valas:</strong> Dagang bagi bank, kecuali bank pemerintah tanpa bunga (pertanian/properti) = perdata.</p>`,
                  idSyarah: `<p>Di bagian pelayaran laut, pengecualian yang paling sering keluar di soal adalah <strong>اليخوت ومراكب النزهة الخاصة</strong> (yacht/kapal pesiar keluarga). Karena tujuannya rekreasi bukan mencari untung, maka statusnya <strong>مدني</strong>.</p>`,
                  examTrap: 'Yacht/kapal pesiar pribadi (مراكب النزهة الخاصة) = مدني. Bank pemerintah tanpa bunga (البنك الزراعي والعقاري) = مدني.'
                }
              ]
            },
            {
              id: 'b2_2',
              branch: 'b2',
              arTitle: '2. الأعمال التجارية بطريق المقاولة (المشروع)',
              idTitle: '2. Perbuatan Dagang Melalui Proyek (المقاولة)',
              arSyarah: `<p>هي طائفة من الأعمال الأصلية لا تكتسب الصفة التجارية إذا وقعت منفردة لمرة واحدة، بل يشترط لمباشرتها أن تتم في صورة <strong>مقاولة (مشروع)</strong> يستند إلى التكرار المتصل والتنظيم المادي والقانوني السابق والوساطة الاحترافية.</p>`,
              arSummary: 'لا تكفي المرة الواحدة في المقاولات التجارية، بل لا بد من التكرار والتنظيم المادي والقانوني.',
              idTrans: `<p>Kelompok perbuatan dagang asli yang tidak dianggap dagang bila dilakukan sekali saja, melainkan harus dalam bentuk <strong>proyek/usaha (المقاولة)</strong> yang berulang dan terorganisir.</p>`,
              idSyarah: `<p>Beda utama dengan bagian sebelumnya: di sini harus ada <strong>التكرار</strong> (pengulangan) dan <strong>التنظيم</strong> (organisasi/proyek).</p>`,
              examTrap: '',
              children: [
                {
                  id: 'b2_2_1',
                  branch: 'b2',
                  arTitle: 'مفهوم المقاولة والتمييز عن العمل المنفرد',
                  idTitle: 'Konsep Proyek & Perbedaan dengan Tunggal',
                  arSyarah: `
                    <p><strong>مفهوم المقاولة:</strong> تكرار القيام بالعمل على نحو متصل في إطار <strong>تنظيم مادي وقانوني سابق</strong> (كمحل مجهز وآلات وعمال ورأس مال) يستند إلى الوساطة الاحترافية. وتقوم على عنصرين جوهريين لا ينفكان: <strong>(1) التكرار والاستمرار</strong>، و<strong>(2) وجود التنظيم (المشروع)</strong>.</p>
                    <p><strong>التمييز المنهجي بينهما:</strong></p>
                    <ul>
                      <li><strong>العمل التجاري المنفرد:</strong> يُعد تجارياً <em>ولو وقع لمرة واحدة</em> دون حاجة لمشروع منظم (كالشراء لأجل البيع، والأوراق التجارية، والسمسرة).</li>
                      <li><strong>العمل بطريق المقاولة:</strong> لا يُعد تجارياً إلا إذا مورس على سبيل <em>التكرار والاحتراف</em> عبر <em>تنظيم مادي وقانوني سابق</em> (كالصناعة، والتوريد، والنقل، والوكالة بالعمولة).</li>
                    </ul>
                  `,
                  arSummary: 'تقوم المقاولة على عنصري التكرار والتنظيم المسبق، وهو ما يميزها جوهرياً عن العمل المنفرد الذي يكفي فيه الوقوع مرة واحدة.',
                  idTrans: `<p><strong>Konsep Proyek (المقاولة):</strong> Pengulangan aktivitas secara berkesinambungan dalam kerangka organisasi materiil & hukum (tempat, alat, pekerja, modal). Dua unsurnya: <strong>التكرار</strong> (pengulangan) & <strong>التنظيم</strong> (organisasi). Bedanya dengan perbuatan tunggal: perbuatan tunggal cukup 1 kali, sedangkan proyek wajib berulang dan terorganisir.</p>`,
                  idSyarah: `<p>Contoh gampang: Jika kamu mengantar teman ke bandara sekali lalu diberi ongkos 50 Riyal, itu bukan proyek pengangkutan (مدني). Tapi jika kamu mendirikan usaha travel dengan armada mobil dan sopir yang rutin mengantar penumpang, barulah itu menjadi <strong>مقاولة نقل (تجاري)</strong>.</p>`,
                  examTrap: ''
                },
                {
                  id: 'b2_2_2',
                  branch: 'b2',
                  arTitle: 'التطبيقات العملية للمقاولات السبعة',
                  idTitle: '7 Penerapan Praktis Proyek Dagang',
                  arSyarah: `
                    <p>أوردت المادة (2/ب و د) سبع صور للمقاولات التجارية:</p>
                    <ol>
                      <li><strong>مقاولة الصناعة:</strong> تحويل المواد الأولية أو نصف المصنوعة مع المضاربة على الآلات وجهد العمال. أما <strong>الحرفي البسيط</strong> (كالخياط والنجار والسباك) فعمله <strong>مدني</strong> ما لم يتحول لمشروع يضارب فيه على العمال والآلات.</li>
                      <li><strong>مقاولة التوريد:</strong> تعهد بتسليم أشياء دورياً أو لمدة معينة، والراجح عدم اشتراط سبق الشراء.</li>
                      <li><strong>مقاولة الوكالة بالعمولة:</strong> يتعاقد الوكيل <strong>باسمه الشخصي لحساب موكله</strong> مقابل عمولة ويكون مسؤولاً أمام الغير، بخلاف <strong>السمسار</strong> الذي يقتصر على التقريب ولا يُسأل عن التنفيذ.</li>
                      <li><strong>مقاولة النقل:</strong> نقل البضائع أو الأشخاص بمقابل (مفصلة في الفرع التالي).</li>
                      <li><strong>مقاولة المحلات والمكاتب التجارية:</strong> كمكاتب الاستقدام والتخليص الجمركي والسياحة والدعاية والإعلان.</li>
                      <li><strong>مقاولة البيع بالمزاد العلني (الحراج):</strong> تجارية لصاحب محل المزاد، أما <strong>المحرج التابع له</strong> فعمله مدني.</li>
                      <li><strong>مقاولة إنشاء المباني:</strong> تجارية إذا قدم المقاول المؤن (المواد) أو العمال، ومدنية إن اقتصر على <strong>الإشراف الهندسي</strong> فقط.</li>
                    </ol>
                  `,
                  arSummary: 'تشمل المقاولات الصناعة والتوريد والوكالة بالعمولة والنقل والمكاتب التجارية والحراج وإنشاء المباني، وتخرج الحرف البسيطة والإشراف الهندسي للدائرة المدنية.',
                  idTrans: `<p>7 jenis proyek dagang (Pasal 2/ب & د): (1) Industri (perajin sederhana = perdata), (2) Suplai/Pemasokan, (3) Agen Komisi (berakad atas nama sendiri untuk prinsipal, beda dengan pialang), (4) Pengangkutan, (5) Kantor Layanan Komersial, (6) Balai Lelang (juru lelang karyawan = perdata), (7) Konstruksi (dagang jika suplai bahan/pekerja; pengawasan teknik saja = perdata).</p>`,
                  idSyarah: `<p>Perhatikan 3 jebakan klasik dari daftar ini: (1) Penjahit/tukang kayu tunggal = <strong>مدني</strong>, (2) Juru lelang yang berstatus pegawai (المحرج التابع) = <strong>مدني</strong>, (3) Konsultan pengawas bangunan tanpa bahan/pekerja (الإشراف الهندسي) = <strong>مدني</strong>.</p>`,
                  examTrap: 'Perbedaan الوكيل بالعمولة vs السمسار: الوكيل بالعمولة berakad atas nama sendiri & bertanggung jawab ke pihak ketiga (مقاولة); السمسار hanya mempertemukan & tidak bertanggung jawab (منفردة).'
                },
                {
                  id: 'b2_2_3',
                  branch: 'b2',
                  arTitle: 'تنظيم مقاولات النقل (تركيز خاص)',
                  idTitle: 'Pengaturan Proyek Pengangkutan (Fokus Khusus)',
                  arSyarah: `
                    <p><strong>التعريف:</strong> عقد يلتزم بمقتضاه الناقل بنقل بضائع أو أشخاص من مكان إلى مكان آخر بمقابل.</p>
                    <p><strong>النطاق والوسيلة:</strong> نصت المادة (2/ب) صراحةً على تجارية مقاولة النقل <strong>البري والبحري</strong>، وأجمع الفقه على تجارية <strong>النقل الجوي قياساً</strong> عليهما (وسبب عدم النص على الجوي في نظام المحكمة التجارية أنه مأخوذ عن المجموعة الفرنسية التي وُضعت قبل ظهور الطيران).</p>
                    <p><strong>شروط وصفة الناقل:</strong> يُعد النقل تجارياً متى تم <strong>بطريق المقاولة</strong>، أياً كانت وسيلته (برية، بحرية، جوية)، وأياً كانت صفة الناقل: فرداً، أم مؤسسة، أم شركة، بل وحتى لو قامت به <strong>مؤسسة عامة تابعة للدولة</strong> كالخطوط السعودية أو المؤسسة العامة للسكك الحديدية.</p>
                  `,
                  arSummary: 'مقاولة النقل تشمل نقل الأشخاص والبضائع براً وبحراً وجواً بالقياس، وتُعد تجارية أياً كانت صفة الناقل ولو كان مؤسسة عامة.',
                  idTrans: `<p><strong>Definisi:</strong> Akad di mana pengangkut berkewajiban mengangkut barang atau penumpang dari satu tempat ke tempat lain dengan imbalan. Mencakup <strong>darat & laut</strong> (teks Pasal 2/ب) serta <strong>udara secara qiyas</strong> (karena UU mengadopsi kode Prancis sebelum era penerbangan). Tetap dagang baik pelakunya individu, perusahaan, maupun <strong>lembaga publik negara</strong> (seperti Saudia Airlines / Kereta Api Saudi).</p>`,
                  idSyarah: `<p>Pertanyaan UAS sering menanyakan: "Mengapa transportasi udara (النقل الجوي) tidak disebut secara eksplisit dalam teks Pasal 2/ب?" Jawabannya: karena UU Pengadilan Dagang Saudi (1350H) mengadopsi kode dagang Prancis yang disusun sebelum pesawat terbang ditemukan, sehingga para ahli hukum memasukkannya lewat <strong>القياس (qiyas)</strong>.</p>`,
                  examTrap: 'Meski pelakunya BUMN/lembaga publik negara (مؤسسة عامة) seperti Saudia Airlines, proyek pengangkutan tetap bersifat DAGANG (تجاري)!'
                }
              ]
            },
            {
              id: 'b2_3',
              branch: 'b2',
              arTitle: '3. الأعمال التجارية بالتبعية',
              idTitle: '3. Perbuatan Dagang Ikutan (بالتبعية)',
              arSyarah: `<p>هي أعمال <strong>مدنية بطبيعتها</strong>، لكنها تكتسب الصفة التجارية (تبعية نسبية) لصدورها من تاجر لحاجات تجارته، توحيداً للنظام القانوني لنشاط التاجر وحمايةً للمتعاملين معه.</p>`,
              arSummary: 'تكتسب الأعمال المدنية الصفة التجارية بالتبعية لصدورها من تاجر لخدمة متجره.',
              idTrans: `<p>Perbuatan yang asalnya <strong>perdata</strong>, namun memperoleh sifat dagang (secara relatif) karena dilakukan oleh pedagang untuk kebutuhan bisnisnya.</p>`,
              idSyarah: `<p>Bayangkan pedagang membeli AC untuk tokonya. Beli AC untuk dipakai sendiri (bukan dijual lagi) asalnya perdata, tapi karena untuk tokonya, ia ikut menjadi dagang (تجاري بالتبعية).</p>`,
              examTrap: '',
              children: [
                {
                  id: 'b2_3_1',
                  branch: 'b2',
                  arTitle: 'مفهوم التبعية النسبية وأساسها وشرطاها',
                  idTitle: 'Konsep, Dasar, & 2 Syarat Taba’iyyah',
                  arSyarah: `
                    <p><strong>أساس النظرية:</strong></p>
                    <ul>
                      <li><strong>الأساس العملي:</strong> قاعدة <strong>"الفرع يتبع الأصل"</strong> لتحقيق وحدة النظام القانوني لنشاط التاجر وحماية الغير المتعامل معه.</li>
                      <li><strong>الأساس القانوني:</strong> التوسع في تفسير المادة (2/د) من نظام المحكمة التجارية، ونص المادة (16) من نظام المحاكم التجارية.</li>
                    </ul>
                    <p><strong>شرطا تطبيقها:</strong> (1) أن يكون القائم بالعمل <strong>تاجراً</strong>، و(2) أن يكون العمل <strong>متعلقاً بحاجات تجارته أو ناشئاً عنها</strong>.</p>
                    <p><strong>مقابلها المدني (الأعمال المدنية بالتبعية):</strong> العمل التجاري بطبيعته يصبح مدنياً بالتبعية إذا قام به مدني لخدمة حرفته المدنية (كشراء الطبيب أدوية لبيعها لمرضاه في عيادته، أو شراء صاحب المدرسة كتباً لبيعها للطلاب).</p>
                  `,
                  arSummary: 'تقوم التبعية على قاعدة الفرع يتبع الأصل وتشترط صفة التاجر وارتباط العمل بالتجارة، وتقابلها الأعمال المدنية بالتبعية.',
                  idTrans: `<p>Dasar praktisnya kaidah <strong>"cabang mengikuti induk" (الفرع يتبع الأصل)</strong>; dasar hukumnya Pasal 2/د dan Pasal 16 UU Pengadilan Dagang. <strong>2 Syaratnya:</strong> (1) Pelakunya pedagang, (2) Terkait/timbul dari kebutuhan bisnisnya. Kebalikannya: <strong>Perbuatan Perdata Ikutan</strong> (dokter beli obat untuk pasiennya).</p>`,
                  idSyarah: `<p>Jangan sampai terbalik antara <em>الأعمال التجارية بالتبعية</em> (asalnya perdata, jadi dagang karena pedagang) dan <em>الأعمال المدنية بالتبعية</em> (asalnya dagang, jadi perdata karena profesi sipil seperti dokter/sekolah).</p>`,
                  examTrap: ''
                },
                {
                  id: 'b2_3_2',
                  branch: 'b2',
                  arTitle: 'المعيار بين النشاط المهني والتصرفات الخاصة',
                  idTitle: 'Kriteria Bisnis vs Urusan Pribadi & Pengecualian',
                  arSyarah: `
                    <ul>
                      <li><strong>الأعمال المرتبطة بالنشاط المهني (تجارية بالتبعية):</strong>
                        <br>• <em>الالتزامات التعاقدية:</em> شراء الأثاث للمكتب أو مكيف للمعرض، عقود النقل والتأمين على المتجر، عقود العمال، الدعاية والإعلان، <strong>استئجار عقار</strong> لمزاولة التجارة، و<strong>الكفالة</strong> متى كانت للتاجر الكفيل مصلحة مالية مرتبطة بتجارته.
                        <br>• <em>الالتزامات غير التعاقدية:</em> المسؤولية التقصيرية (كتقليد علامة تجارية أو أضرار سيارات التوصيل أثناء العمل، مع استثناء دعاوى حوادث السير والعقار من الاختصاص الإجرائي التجاري)، والإثراء بلا سبب (كرد شركة نقل لما قبضته زيادة على الأجرة).</li>
                      <li><strong>التصرفات الشخصية والعائلية والمستثناة (تظل مدنية):</strong> كل تصرف لا يتصل بالتجارة كالزواج، والسفر للنزهة، وشراء سيارة لاستعمال أبناء التاجر، وأثاث منزله؛ كما تخرج العقود المتعلقة <strong>بملكية العقار</strong> (كشراء أو بناء عقار للتجارة) عن نطاق التبعية.</li>
                    </ul>
                  `,
                  arSummary: 'تشمل التبعية عقود المتجر واستئجار العقار والمسؤولية التقصيرية والإثراء بلا سبب، وتستبعد التصرفات العائلية وعقود ملكية العقار.',
                  idTrans: `<p><strong>Masuk Taba'iyyah (Dagang):</strong> Kontrak furnitur kantor, AC toko, asuransi, iklan, <strong>sewa properti untuk usaha (استئجار عقار)</strong>, jaminan (الكفالة) jika ada kepentingan bisnis, serta perbuatan melawan hukum (peniruan merek, kerusakan saat operasional) & pengayaan tanpa sebab. <strong>Tetap Perdata:</strong> Urusan keluarga/pribadi (nikah, mobil anak, furnitur rumah) dan <strong>pembelian/pembangunan properti (ملكية العقار)</strong>.</p>`,
                  idSyarah: `<p>Ini adalah <strong>jebakan nomor 1</strong> di Bab I: Bedakan antara <strong>menyewa</strong> ruko untuk usaha (استئجار عقار = تجاري بالتبعية) dengan <strong>membeli/membangun</strong> ruko untuk usaha (شراء/بناء عقار = مدني, tidak masuk taba'iyyah)!</p>`,
                  examTrap: 'JEBAKAN KLASIK: استئجار عقار للتجارة = تجاري بالتبعية ✓ | شراء أو بناء عقار للتجارة = مدني (خارج التبعية) ✗.'
                }
              ]
            },
            {
              id: 'b2_4',
              branch: 'b2',
              arTitle: '4. الأعمال التجارية المختلطة',
              idTitle: '4. Perbuatan Dagang Campuran (المختلطة)',
              arSyarah: `<p>هو العمل الذي يجمع في صفقة واحدة بين طبيعتين مختلفتين: تجاري بالنسبة لأحد طرفيه، ومدني بالنسبة للطرف الآخر.</p>`,
              arSummary: 'العمل المختلط صفقة واحدة ذات وجهين (تجاري لطرف ومدني للآخر) وله أحكام خاصة في الإثبات والقضاء.',
              idTrans: `<p>Satu transaksi yang bersifat dagang bagi satu pihak dan perdata bagi pihak lainnya.</p>`,
              idSyarah: `<p>Hampir setiap hari kita melakukan perbuatan campuran: saat kita membeli makanan di restoran atau buku di toko buku, bagi pemilik toko itu dagang, bagi kita konsumen itu perdata.</p>`,
              examTrap: '',
              children: [
                {
                  id: 'b2_4_1',
                  branch: 'b2',
                  arTitle: 'التعريف والطبيعة المزدوجة',
                  idTitle: 'Definisi & Sifat Ganda',
                  arSyarah: `
                    <p><strong>التعريف:</strong> هو العمل الذي يُعد <strong>تجارياً بالنسبة لأحد طرفيه، ومدنياً بالنسبة للطرف الآخر</strong> (مثل بيع تاجر التجزئة سلعة لمستهلك، أو بيع المزارع محصوله لتاجر).</p>
                    <p><strong>طبيعته:</strong> لا يُعد العمل المختلط طائفة رابعة مستقلة من الأعمال التجارية، بل يعكس ازدواج الطبيعة في صفقة واحدة. كما <strong>لا يُشترط</strong> أن يكون أحد طرفيه تاجراً والآخر مدنياً؛ فقد يقع بين <strong>تاجرين</strong> (تاجر يشتري سيارة لابنه من تاجر سيارات) أو بين <strong>مدنيين</strong> (مدني يشتري سيارة من جاره بنية بيعها بربح).</p>
                  `,
                  arSummary: 'العمل المختلط ليس طائفة رابعة مستقلة، وقد يقع بين تاجر ومدني أو بين تاجرين أو بين مدنيين.',
                  idTrans: `<p>Bukan kategori keempat yang berdiri sendiri, melainkan sifat ganda dalam satu transaksi. <strong>Tidak disyaratkan</strong> satu pihak pedagang dan satu sipil: bisa terjadi antar 2 pedagang (pedagang beli mobil untuk anaknya) atau antar 2 orang sipil (orang sipil beli mobil tetangga untuk dijual lagi).</p>`,
                  idSyarah: `<p>Poin penting untuk soal Benar/Salah: Jika ada pernyataan "العمل المختلط لا يقع إلا بين تاجر ومدني", jawabannya <strong>SALAH (خطأ)</strong> karena bisa terjadi antar 2 pedagang atau 2 non-pedagang.</p>`,
                  examTrap: 'العمل المختلط TIDAK harus antara pedagang dan non-pedagang; bisa antar 2 pedagang atau 2 non-pedagang!'
                },
                {
                  id: 'b2_4_2',
                  branch: 'b2',
                  arTitle: 'قواعد الإثبات والاختصاص القضائي',
                  idTitle: 'Aturan Pembuktian & Pengadilan Berwenang',
                  arSyarah: `
                    <p><strong>1. تكييف قواعد الإثبات:</strong></p>
                    <ul>
                      <li><em>في الفقه المقارن:</em> يُطبق نظام مزدوج (إثبات حر في مواجهة التاجر، ومقيد بالكتابة في مواجهة الطرف المدني).</li>
                      <li><em>في النظام السعودي:</em> نظام الإثبات <strong>موحد</strong> (إثبات حر لكلا الطرفين)، <strong>باستثناء واحد</strong> هو <strong>الدفاتر التجارية</strong> التي لا يُحتج بها إلا بين تاجرين بخصوص عمل تجاري، ولا تُستخدم ضد الطرف المدني.</li>
                    </ul>
                    <p><strong>2. تحديد المحكمة المختصة:</strong></p>
                    <ul>
                      <li><em>في الفقه المقارن:</em> إذا كان المدعي مدنياً خُيّر بين المدنية والتجارية، وإذا كان المدعي تاجراً رفعها أمام المدنية فقط.</li>
                      <li><em>في النظام السعودي (الكتاب المقرر):</em> العبرة بصفة <strong>المدعى عليه</strong> وطبيعة العمل بالنسبة له: فإن كان <strong>المدعى عليه تاجراً</strong> والعمل تجارياً له (ولو كان المدعي مدنياً) ← تختص <strong>المحكمة التجارية</strong>؛ وإن كان المدعي تاجراً والعمل مدنياً للمدعى عليه ← تختص <strong>المحكمة المدنية</strong>.</li>
                    </ul>
                  `,
                  arSummary: 'في النظام السعودي يتوحد الإثبات مع قصر الدفاتر على التجار، ويتحدد الاختصاص القضائي بصفة المدعى عليه وطبيعة العمل بالنسبة له.',
                  idTrans: `<p><strong>Di Arab Saudi:</strong> (1) Pembuktian <strong>seragam (موحد)</strong> kecuali buku dagang yang hanya berlaku antar pedagang. (2) Pengadilan berwenang melihat status <strong>TERGUGAT (المدعى عليه)</strong>: jika tergugat pedagang & transaksinya dagang (walau penggugat sipil) → <strong>Pengadilan Dagang</strong>; jika tergugat transaksinya perdata → <strong>Pengadilan Perdata</strong>.</p>`,
                  idSyarah: `<p>Rumus cepat untuk sistem Saudi: Lihat siapa yang <strong>DIGUGAT (المدعى عليه)</strong>! Jika yang digugat adalah pedagang atas bisnisnya, langsung ke Mahkamah Tijariyah. Jika yang digugat adalah konsumen sipil, langsung ke Mahkamah Madaniyah (Umum).</p>`,
                  examTrap: 'Bedakan Fikih Komparatif (penggugat sipil boleh memilih pengadilan) dengan Sistem Saudi (patokannya status المدعى عليه: tergugat pedagang → langsung المحكمة التجارية).'
                }
              ]
            }
          ]
        },

        // ==================== BRANCH 3 ====================
        {
          id: 'b3',
          branch: 'b3',
          arTitle: 'ثالثاً: الباب الثاني – نظرية التاجر والتزاماته',
          idTitle: 'III. Bab II: Teori Pedagang & Kewajibannya',
          arSyarah: `
            <p>عرّفت <strong>المادة (1)</strong> من نظام المحكمة التجارية التاجر بأنه: <strong>"كل من اشتغل بالمعاملات التجارية واتخذها مهنة له"</strong>، وأضافت <strong>المادة (4)</strong> شرط الأهلية (الرشد).</p>
            <p>ينقسم هذا الباب إلى فصلين: <strong>شروط اكتساب صفة التاجر وموانعها</strong>، و<strong>الالتزامات النظامية الأربعة المترتبة على التاجر</strong>.</p>
          `,
          arSummary: 'التاجر هو من يحترف الأعمال التجارية باستقلالية وأهلية كاملة، وتترتب على صفته أربعة التزامات نظامية.',
          idTrans: `<p>Pasal 1 mendefinisikan pedagang sebagai setiap orang yang menyibukkan diri dengan transaksi dagang dan menjadikannya sebagai profesi, ditambah syarat kecakapan (Pasal 4). Terbagi menjadi: Syarat & Larangan Pedagang, serta 4 Kewajiban Hukum Pedagang.</p>`,
          idSyarah: `<p>Bab II ini sangat terstruktur. Ingat catatan penting dari buku: <strong>Memiliki atau tidak memiliki izin usaha (الترخيص الإداري) TIDAK memengaruhi perolehan status pedagang!</strong></p>`,
          examTrap: 'Izin usaha (الترخيص الإداري) dan pendaftaran di Daftar Dagang (القيد في السجل التجاري) TIDAK menentukan seseorang jadi pedagang atau bukan—patokannya adalah praktik nyata (الاحتراف + الاستقلالية + الأهلية).',
          children: [
            {
              id: 'b3_1',
              branch: 'b3',
              arTitle: '1. شروط اكتساب صفة التاجر وموانعها',
              idTitle: '1. Syarat & Larangan Status Pedagang',
              arSyarah: `<p>يشترط لاكتساب صفة التاجر ثلاثة شروط أساسية: <strong>الاحتراف</strong>، و<strong>الاستقلالية</strong>، و<strong>الأهلية التجارية</strong>. وتثبت الصفة للشركات التجارية ولصغار التجار (كالباعة المتجولين والسماسرة) كما تثبت لكبارهم، ولا يؤثر الترخيص الإداري في اكتسابها.</p>`,
              arSummary: 'تثبت صفة التاجر باجتماع الاحتراف والاستقلالية والأهلية، ولا يتوقف ذلك على الترخيص الإداري.',
              idTrans: `<p>Tiga syarat utama status pedagang: Profesionalisme (الاحتراف), Kemandirian (الاستقلالية), dan Kecakapan Dagang (الأهلية التجارية). Berlaku pula bagi perusahaan komersial dan pedagang kecil.</p>`,
              idSyarah: `<p>Pelajari 4 sub-cabang di kiri untuk menguasai detail unsur profesionalisme, status direktur/karyawan, batas usia 18 tahun Hijriah, dan larangan bagi PNS.</p>`,
              examTrap: '',
              children: [
                {
                  id: 'b3_1_1',
                  branch: 'b3',
                  arTitle: 'شرط الاحتراف وعناصره الأربعة',
                  idTitle: 'Syarat Profesionalisme (الاحتراف) & 4 Unsurnya',
                  arSyarah: `
                    <p>لا يكفي القيام بعمل تجاري بصورة عرضية أو موسمية (كموسم الحج أو رمضان أو حصاد التمور) لتحسين الدخل؛ لأن <strong>الاحتراف أعلى مرتبة من الاعتياد</strong>. ويتحقق الاحتراف بتوافر <strong>أربعة عناصر</strong>:</p>
                    <ol>
                      <li>ممارسة الأعمال التجارية على وجه <strong>التكرار والاستمرار وبشكل دائم ومنتظم</strong>.</li>
                      <li>أن تكون الممارسة بقصد <strong>الحصول على دخل يعيش من ورائه الشخص</strong> (مصدر رزق رئيسي).</li>
                      <li>أن يكون النشاط التجاري الممارس <strong>مشروعاً</strong>.</li>
                      <li>ممارسة النشاط <strong>باسم الشخص ولحسابه</strong> (الاستقلالية).</li>
                    </ol>
                  `,
                  arSummary: 'الاحتراف أعلى من الاعتياد، ويقوم على التكرار المنتظم، ومصدر الرزق، والمشروعية، والاستقلالية.',
                  idTrans: `<p>Berdagang musiman (Ramadan/Haji) tidak cukup karena <strong>profesionalisme (الاحتراف) lebih tinggi dari sekadar kebiasaan (الاعتياد)</strong>. 4 unsurnya: (1) Berulang & rutin permanen, (2) Sebagai sumber penghidupan utama, (3) Aktivitas halal/legal, (4) Atas nama dan tanggungannya sendiri.</p>`,
                  idSyarah: `<p>Jadi mahasiswa yang jualan takjil hanya di bulan Ramadan belum berstatus "Tajir" menurut hukum dagang karena sifatnya musiman (موسمية), belum mencapai derajat الاحتراف.</p>`,
                  examTrap: ''
                },
                {
                  id: 'b3_1_2',
                  branch: 'b3',
                  arTitle: 'شرط الاستقلالية (المدير، الأجراء، والمستتر)',
                  idTitle: 'Syarat Kemandirian (Direktur, Karyawan, Pedagang Tersembunyi)',
                  arSyarah: `
                    <p>يُشترط أن يمارس الشخص التجارة <strong>باسمه ولحسابه الخاص</strong> متحملاً مخاطر الربح والخسارة. وبناءً عليه:</p>
                    <ul>
                      <li><strong>مدير الشركة والأجراء (الموظفون التابعون):</strong> <strong>لا يُعدون تجاراً</strong>؛ لأنهم يمارسون الأعمال التجارية باسم التاجر أو الشركة ولحسابهما، ويخضعون لعلاقة تبعية لصاحب العمل ولا يتحملون مخاطر التجارة.</li>
                      <li><strong>التاجر المستتر:</strong> من يمارس التجارة فعلياً مستتراً وراء اسم شخص آخر (ظاهر)؛ فيكتسب <strong>المستتر</strong> صفة التاجر لأنه صاحب المصلحة الحقيقي ومن يتحمل مخاطرها، كما يكتسبها <strong>الشخص الظاهر</strong> في مواجهة الغير حمايةً للثقة المشروعة والائتمان.</li>
                    </ul>
                  `,
                  arSummary: 'المدير والموظفون ليسوا تجاراً لانتفاء الاستقلالية، بينما يكتسب كل من التاجر المستتر والظاهر صفة التاجر.',
                  idTrans: `<p>Harus berdagang <strong>atas nama dan tanggungan sendiri</strong> (menanggung untung-rugi). Maka <strong>Direktur perusahaan & karyawan</strong> BUKAN pedagang karena terikat hubungan subordinasi. Adapun <strong>Pedagang Tersembunyi (التاجر المستتر)</strong> dan orang yang dipinjam namanya (الظاهر), <strong>KEDUANYA</strong> memperoleh status pedagang demi melindungi pihak ketiga.</p>`,
                  idSyarah: `<p>Poin ini sangat sering keluar di soal kasus! Jika ada direktur perusahaan raksasa bergaji besar, apakah ia berstatus التاجر? <strong>TIDAK</strong>, yang berstatus pedagang adalah perusahaannya, bukan direkturnya.</p>`,
                  examTrap: 'Direktur perusahaan (مدير الشركة) & karyawan = BUKAN pedagang. Pedagang tersembunyi (المستتر) + orang yang dipinjam namanya (الظاهر) = KEDUANYA berstatus pedagang!'
                },
                {
                  id: 'b3_1_3',
                  branch: 'b3',
                  arTitle: 'الأهلية التجارية وضوابط القاصر والإرث',
                  idTitle: 'Kecakapan Dagang (18 Thn), Anak di Bawah Umur & Warisan',
                  arSyarah: `
                    <ul>
                      <li><strong>سن الرشد التجاري في المملكة:</strong> بلوغ <strong>ثماني عشرة (18) سنة هجرية كاملة</strong>، مع كمال العقل والرشد والخلو من عوارض الأهلية (المعدِمة كالجنون والعته، والمنقِصة كالسفه والغفلة)، وتثبت للرجل والمرأة والسعودي والأجنبي دون تمييز.</li>
                      <li><strong>مباشرة القاصر للتجارة (دون 18 عاماً):</strong> الأصل المنع، إلا <strong>بإذن</strong> من الممثل الشرعي (الولي) أو المحكمة (إذن مطلق أو مقيد بعمل أو مال معين؛ وتقتصر مسؤوليته على الأموال المحددة إن كان مقيداً). فإن باشرها <strong>دون إذن</strong> فلا يكتسب صفة التاجر، وتُعد تصرفاته <strong>باطلة بطلاناً نسبياً لمصلحته</strong>، ولا يُشهر إفلاسه.</li>
                      <li><strong>انتقال متجر للقاصر بالإرث:</strong> يُعرض الأمر على المحكمة المختصة لتقرير إما <strong>الاستمرار في التجارة</strong> بواسطة وليه أو وصيه بإذن المحكمة (وتقتصر مسؤولية القاصر على الأموال المستثمرة في المتجر فقط)، أو <strong>تصفية المتجر</strong> وفق مصلحته.</li>
                    </ul>
                  `,
                  arSummary: 'سن الرشد التجاري 18 عاماً هجرياً، ولا يتاجر القاصر إلا بإذن، وتصرفاته دون إذن باطلة بطلاناً نسبياً لمصلحته، وعند إرث متجر تقرر المحكمة الاستمرار أو التصفية.',
                  idTrans: `<p><strong>Usia Dewasa Dagang di Saudi:</strong> Genap <strong>18 tahun Hijriah</strong>, berakal sehat, bebas dari penghalang kecakapan (gila, dungu, boros, lalai). <strong>Di bawah 18 tahun:</strong> Dilarang kecuali dengan izin wali/pengadilan (mutlak atau terbatas). Tanpa izin → bukan pedagang, akadnya <strong>batal relatif demi kepentingannya (بطلان نسبي لمصلحته)</strong>, tidak bisa dipailitkan. <strong>Warisan toko:</strong> Pengadilan memutuskan lanjut (tanggung jawab terbatas pada aset toko) atau likuidasi.</p>`,
                  idSyarah: `<p>Hafalkan frasa Arab dari buku (hal. 75): Jika anak di bawah 18 tahun berdagang tanpa izin, hukum tindakannya adalah <strong>باطلة بطلاناً نسبياً لمصلحته</strong> (batal relatif untuk melindungi kepentingannya).</p>`,
                  examTrap: 'Usia dewasa dagang = 18 tahun Hijriah (sama untuk pria/wanita, Saudi/asing). Tanpa izin = بطلان نسبي لمصلحته dan tidak bisa dipailitkan.'
                },
                {
                  id: 'b3_1_4',
                  branch: 'b3',
                  arTitle: 'موانع مباشرة التجارة (الموظف الحكومي)',
                  idTitle: 'Larangan Berdagang (Pegawai Negeri / PNS)',
                  arSyarah: `
                    <p>حظر المنظم السعودي على فئات معينة ممارسة التجارة (كالقضاة والمحامين في حدود نظامهم، و<strong>موظفي القطاع الحكومي</strong> وفق نظام الخدمة المدنية الذي يمنع الموظف العام من الاشتغال بالتجارة بطريقة مباشرة أو غير مباشرة)؛ صوناً لنزاهة الوظيفة العامة ومنعاً لتعارض المصالح واستغلال النفوذ.</p>
                    <p><strong>أثر مخالفة الحظر:</strong> إذا خالف الموظف الحكومي الحظر ومارس التجارة فعلاً (باسمه أو مستتراً باسم غيره)، فإنه:</p>
                    <ol>
                      <li><strong>يكتسب صفة التاجر</strong> وتصح تصرفاته تجاه الغير حسن النية ويخضع لالتزامات التجار وإجراءات الإفلاس.</li>
                      <li>يتعرض لـ<strong>المساءلة والجزاء التأديبي</strong> وفق نظام الخدمة المدنية.</li>
                    </ol>
                  `,
                  arSummary: 'يُمنع الموظف الحكومي من التجارة؛ فإن خالف اكتسب صفة التاجر وصحت تصرفاته حمايةً للغير، وتعرض للجزاء التأديبي.',
                  idTrans: `<p>UU Kepegawaian melarang PNS berdagang langsung maupun tidak langsung demi menjaga integritas jabatan. <strong>Dampak pelanggaran:</strong> Jika tetap berdagang (terbuka atau sembunyi-sembunyi), ia <strong>TETAP memperoleh status pedagang</strong>, akadnya sah demi melindungi pihak ketiga, tunduk pada kepailitan, DAN dikenai <strong>sanksi disipliner</strong>.</p>`,
                  idSyarah: `<p>Logika hukumnya sangat adil: jangan sampai PNS yang melanggar larangan malah kabur dari utang dengan alasan "saya kan PNS, tidak boleh dagang". Karena itu ia tetap dihukum dua sisi: secara dagang ia dianggap pedagang (wajib bayar utang & bisa pailit), dan secara kepegawaian ia kena sanksi disipliner!</p>`,
                  examTrap: 'PNS yang melanggar larangan berdagang TETAP menjadi pedagang (يكتسب صفة التاجر) + kena sanksi disipliner!'
                }
              ]
            },
            {
              id: 'b3_2',
              branch: 'b3',
              arTitle: '2. الالتزامات النظامية المترتبة على التاجر',
              idTitle: '2. Empat Kewajiban Hukum Pedagang',
              arSyarah: `<p>متى اكتسب الشخص صفة التاجر (فرداً كان أم شركة وبغض النظر عن جنسيته) ترتبت في ذمته أربعة التزامات رئيسية تهدف لتنظيم حرفة التجارة وحماية التجار والجمهور: مسك الدفاتر التجارية، القيد في السجل التجاري، الاشتراك في الغرفة التجارية، وممارسة التجارة بدين وشرف (عدم المنافسة غير المشروعة).</p>`,
              arSummary: 'يلتزم كل تاجر بأربعة التزامات: الدفاتر التجارية، السجل التجاري، الغرفة التجارية، وعدم المنافسة غير المشروعة.',
              idTrans: `<p>Setiap pedagang (individu maupun perusahaan, tanpa memandang kewarganegaraan) memikul 4 kewajiban: Pembukuan Dagang, Pendaftaran Daftar Dagang, Keanggotaan Kamar Dagang, dan Larangan Persaingan Tidak Sehat.</p>`,
              idSyarah: `<p>Klik keempat cabang di kiri untuk mempelajari detail angka, jenis buku, sanksi, dan prosedur pencoretan (الشطب).</p>`,
              examTrap: '',
              children: [
                {
                  id: 'b3_2_1',
                  branch: 'b3',
                  arTitle: 'الالتزام بمسك الدفاتر التجارية',
                  idTitle: 'Kewajiban Pembukuan Dagang (الدفاتر التجارية)',
                  arSyarah: `
                    <p>يُلزم <strong>نظام الدفاتر التجارية</strong> كل تاجر يتجاوز رأس ماله <strong>100,000 ريال سعودي</strong> بمسك دفاتر تجارية منتظمة باللغة العربية خالية من الفراغ والكشط والتحشير، والاحتفاظ بها وبالمراسلات لمدة <strong>10 سنوات على الأقل</strong> (وينتقل واجب الحفظ للورثة)، ويجوز مسكها بالحاسب الآلي.</p>
                    <ul>
                      <li><strong>الدفاتر الإلزامية (3 دفاتر):</strong> (1) <strong>دفتر اليومية الأصلي</strong> (تُقيد فيه العمليات المالية يوماً بيوم، والمسحوبات الشخصية شهرياً)، (2) <strong>دفتر الجرد</strong> (تفاصيل البضاعة آخر السنة وقائمة المركز المالي)، (3) <strong>دفتر الأستاذ العام</strong> (تُرحَّل إليه العمليات ذات الطبيعة الواحدة)، مع ملف لحفظ المراسلات والمستندات.</li>
                      <li><strong>الدفاتر الاختيارية (المساعدة):</strong> دفتر المسودة، دفتر المخزن، دفتر الصندوق، دفتر الأوراق التجارية، ودفاتر اليومية المساعدة.</li>
                      <li><strong>الآثار والجزاءات (خاصة عند الإفلاس والتصفية):</strong> غرامة من <strong>5,000 إلى 50,000 ريال</strong> (المادة 12)؛ التعرض لـ<strong>التقدير الجزافي</strong> للزكاة والضريبة؛ نفي حسن النية؛ سقوط حجيتها لصالح التاجر ضد خصمه التاجر (وتبقى حجة عليه، ولا يُحتج بها أبداً ضد المدني)؛ وفي <strong>الإفلاس</strong> يُحرم من التسوية الوقائية، ويُعد إهمالها <strong>إفلاساً بالتقصير</strong>، أما إخفاؤها أو إتلافها أو تزويرها فيُعد <strong>إفلاساً احتيالياً (بالتدليس)</strong>.</li>
                    </ul>
                  `,
                  arSummary: 'تجب الدفاتر الثلاثة (اليومية الأصلي، الجرد، الأستاذ العام) لمن يتجاوز رأس ماله 100 ألف ريال وتُحفظ 10 سنوات، وإغفالها يرتب غرامة وتقديراً جزافياً وإفلاساً بالتقصير أو التدليس.',
                  idTrans: `<p>Wajib bagi pedagang bermodal <strong>> 100.000 SAR</strong>, berbahasa Arab, tanpa coretan/kosong, disimpan minimal <strong>10 tahun</strong>. <strong>3 Buku Wajib:</strong> (1) Jurnal Utama (اليومية الأصلي), (2) Buku Inventaris (الجرد), (3) Buku Besar (الأستاذ العام). <strong>Buku Opsional:</strong> Draf, Gudang, Kas, Surat Berharga. <strong>Sanksi:</strong> Denda 5.000–50.000 SAR, taksiran pajak/zakat sepihak, hilang kekuatan bukti, dan saat pailit menjadi <strong>pailit karena lalai (بالتقصير)</strong> atau <strong>pailit curang (احتيالي/بالتدليس)</strong> jika dipalsukan/dirusak.</p>`,
                  idSyarah: `<p>Hafalkan 3 angka kunci: Modal <strong>> 100.000 Riyal</strong>, masa simpan <strong>10 tahun</strong>, dan denda <strong>5.000–50.000 Riyal</strong>. Serta 3 nama buku wajib: اليومية الأصلي، الجرد، الأستاذ العام.</p>`,
                  examTrap: 'Buku dagang teratur bisa jadi bukti UNTUK pedagang melawan sesama pedagang, tetapi TIDAK PERNAH bisa jadi bukti untuk pedagang melawan pihak sipil (غير التاجر)!'
                },
                {
                  id: 'b3_2_2',
                  branch: 'b3',
                  arTitle: 'الالتزام بالقيد في السجل التجاري',
                  idTitle: 'Kewajiban Pendaftaran Daftar Dagang (السجل التجاري)',
                  arSyarah: `
                    <ul>
                      <li><strong>الاختصاص الإداري:</strong> تتولى <strong>وزارة التجارة</strong> الإشراف على القيد وإصداره إلكترونياً (خلال 180 ثانية عبر الفاتورة الموحدة).</li>
                      <li><strong>الأهمية والوظائف الثلاث:</strong> (1) <strong>وظيفة إشهارية وقانونية</strong> لإتاحة بيانات موثوقة وحماية الغير وتُعد البيانات حجة للتاجر أو ضده (المادة 13)، (2) <strong>وظيفة إحصائية</strong>، (3) <strong>وظيفة اقتصادية</strong> لتوجيه سياسات الدولة. <em>تنبيه:</em> القيد لا يُكسب صفة التاجر وعدم القيد لا يُفقدها.</li>
                      <li><strong>الفئات الملزمة والمعفاة:</strong> يُلزم التجار الأفراد (ممن لهم محل ثابت أو مركز رئيس أو وكالة)، والشركات التجارية السعودية، وفروع الشركات الأجنبية (خلال 30 يوماً). ويُستثنى <strong>الباعة المتجولون</strong> وأصحاب المهن الحرة.</li>
                      <li><strong>التعديل والشطب:</strong> يجب طلب التعديل خلال <strong>30 يوماً</strong>، وطلب <strong>الشطب خلال 90 يوماً</strong> في الحالات الآتية: (1) ترك التاجر تجارته نهائياً، (2) وفاة التاجر (ما لم يستمر الورثة)، (3) انتهاء تصفية الشركة، (4) صدور حكم قضائي أو قرار نهائي بالشطب.</li>
                    </ul>
                  `,
                  arSummary: 'تشرف وزارة التجارة على السجل التجاري لوظائفه الإشهارية والإحصائية والاقتصادية، ويلزم كل تاجر ذي محل ثابت وشركة، ويُشطب خلال 90 يوماً عند ترك التجارة أو الوفاة أو التصفية.',
                  idTrans: `<p>Diawasi <strong>Kementerian Perdagangan (وزارة التجارة)</strong> secara elektronik (180 detik). <strong>3 Fungsi:</strong> Publisitas hukum & perlindungan pihak ketiga, statistik, dan ekonomi (namun pendaftaran tidak menciptakan/menghilangkan status pedagang). <strong>Wajib:</strong> Pedagang berlokasi tetap, perusahaan Saudi, cabang asing. <strong>Dikecualikan:</strong> Pedagang keliling & profesi bebas. <strong>Pencoretan (الشطب) dalam 90 hari</strong> jika: berhenti permanen, wafat, selesai likuidasi, atau putusan pengadilan.</p>`,
                  idSyarah: `<p>Perhatikan 2 batas waktu di sini: ubah data (تعديل) dalam <strong>30 hari</strong>, dan hapus/coret daftar (شطب) dalam <strong>90 hari</strong>. Serta ingat bahwa pedagang keliling (الباعة المتجولون) tetap berstatus pedagang, tetapi <em>tidak wajib</em> mendaftar di Sijil Tijari karena tidak punya tempat tetap.</p>`,
                  examTrap: 'القيد في السجل التجاري TIDAK otomatis menjadikan seseorang pedagang, dan tidak mendaftar TIDAK menghilangkan status pedagangnya!'
                },
                {
                  id: 'b3_2_3',
                  branch: 'b3',
                  arTitle: 'الالتزام بالاشتراك في الغرفة التجارية',
                  idTitle: 'Kewajiban Keanggotaan Kamar Dagang (الغرفة التجارية)',
                  arSyarah: `
                    <ul>
                      <li><strong>التكييف النظامي والإلزامية:</strong> وفق <strong>نظام الغرف التجارية (1442هـ)</strong>، الغرفة التجارية <strong>كيان غير ربحي</strong> يتمتع بالشخصية الاعتبارية والاستقلال المالي والإداري تحت إشراف وزارة التجارة. والعضوية فيها <strong>إلزامية</strong> لكل تاجر مقيد في السجل التجاري ضمن دائرتها.</li>
                      <li><strong>المهام التوثيقية:</strong> التصديق على صحة التوقيعات والأختام والمستندات والشهادات التجارية، وإصدار شهادات المنشأ، وتحديد العرف التجاري السائد.</li>
                      <li><strong>المهام التنموية والتنظيمية:</strong> تطوير المنشآت الناشئة والصغيرة والمتوسطة وتقديم المشورة في الاستيراد والتصدير والتمويل، تشجيع الاستثمارات، تنظيم الدورات والمعارض، رفع المقترحات حول الأنظمة التجارية، <strong>وحل المنازعات التجارية بالصلح أو التحكيم</strong> أو الوسائل البديلة، وإصدار الأدلة والنشرات، وإقامة منشآت تدريب دون منافسة القطاع الخاص.</li>
                    </ul>
                  `,
                  arSummary: 'الغرفة التجارية كيان غير ربحي مستقل، عضويتها إلزامية للمقيدين بالسجل، وتنهض بمهام توثيقية وتنموية وحل المنازعات بالصلح والتحكيم.',
                  idTrans: `<p>Menurut UU Kamar Dagang 1442H, Kamar Dagang adalah <strong>entitas nirlaba (كيان غير ربحي)</strong> berbadan hukum dan mandiri di bawah pengawasan Kementerian Perdagangan. Keanggotaan <strong>wajib</strong> bagi pendaftar Sijil Tijari. <strong>Tugas:</strong> Pengesahan tanda tangan/stempel/sertifikat asal, pengembangan UMKM, pameran/pelatihan, usulan regulasi, serta <strong>penyelesaian sengketa lewat perdamaian & arbitrase (الصلح والتحكيم)</strong>.</p>`,
                  idSyarah: `<p>Cukup ingat 2 kata kunci utama: status hukumnya adalah <strong>كيان غير ربحي</strong> (entitas nirlaba) dengan keanggotaan <strong>إلزامية</strong> (wajib), dan perannya terbagi dua: <strong>توثيقية</strong> (pengesahan dokumen) & <strong>تنموية</strong> (pengembangan bisnis & arbitrase).</p>`,
                  examTrap: ''
                },
                {
                  id: 'b3_2_4',
                  branch: 'b3',
                  arTitle: 'الالتزام بعدم المنافسة غير المشروعة (دين وشرف)',
                  idTitle: 'Larangan Persaingan Tidak Sehat (ممارسة التجارة بدين وشرف)',
                  arSyarah: `
                    <p>يرتبط هذا الالتزام بما نصت عليه المادة (5) والمادة (142) من نظام المحكمة التجارية بوجوب ممارسة الأعمال التجارية <strong>بدين وشرف</strong> واجتناب الغش والتدليس.</p>
                    <p><strong>مفهوم المنافسة غير المشروعة:</strong> لجوء التاجر إلى وسائل غير مشروعة ومنافية للشرف والأمانة والعرف التجاري بقصد صرف عملاء تاجر منافس أو الإضرار بسمعته ونشاطه، بخلاف المنافسة المشروعة القائمة على تحسين الجودة والأسعار.</p>
                    <p><strong>أبرز الصور المحظورة:</strong></p>
                    <ol>
                      <li><strong>تضليل العملاء وإحداث اللبس:</strong> تقليد الاسم التجاري أو العلامة التجارية أو العبوات، أو بث إعلانات كاذبة ومضللة.</li>
                      <li><strong>المساس بالسمعة التجارية:</strong> التشهير بالمنافس أو إذاعة إشاعات كاذبة تسيء لمنتجاته أو مركزه المالي.</li>
                      <li><strong>إثارة الاضطراب في منشأة المنافس:</strong> إغراء عماله بترك العمل أو تحريضهم على إفشاء أسرار المصنع والتجارة.</li>
                      <li><strong>الإغراق والبيع الإضراري:</strong> البيع بأقل من سعر التكلفة بقصد إخراج المنافسين واحتكار السوق.</li>
                    </ol>
                    <p><strong>الجزاء النظامي:</strong> يحق للمتضرر رفع <strong>دعوى المنافسة غير المشروعة</strong> للمطالبة بالتعويض وإزالة المخالفة ووقفها، إضافة لعقوبات أنظمة العلامات التجارية والمنافسة.</p>
                  `,
                  arSummary: 'تُحظر المنافسة غير المشروعة بصورها (التضليل، التشهير، إثارة الاضطراب، والإغراق) وتُرتب حق التعويض ووقف المخالفة.',
                  idTrans: `<p>Berakar dari Pasal 5 & 142 (berdagang dengan agama & kehormatan). <strong>Persaingan Tidak Sehat:</strong> Menggunakan cara curang untuk merebut pelanggan atau merusak reputasi pesaing. <strong>4 Bentuk Terlarang:</strong> (1) Menyesatkan pelanggan (meniru merek/kemasan, iklan palsu), (2) Mencemarkan reputasi (fitnah/rumor), (3) Mengganggu usaha pesaing (membajak karyawan/membocorkan rahasia), (4) Dumping (jual di bawah modal untuk monopoli). <strong>Sanksi:</strong> Gugatan ganti rugi (التعويض) & penghentian pelanggaran.</p>`,
                  idSyarah: `<p>Bedakan: menurunkan harga secara wajar karena efisiensi produksi adalah <strong>منافسة مشروعة</strong> (persaingan sehat). Tapi menjual rugi di bawah harga modal demi mematikan pesaing (الإغراق) atau meniru kemasan merek terkenal adalah <strong>منافسة غير مشروعة</strong> yang bisa digugat ganti rugi.</p>`,
                  examTrap: ''
                }
              ]
            }
          ]
        }
      ]
    },
};

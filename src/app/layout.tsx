import type { Metadata, Viewport } from 'next';
import { Cairo, Noto_Naskh_Arabic, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { PreferencesProvider } from '@/components/PreferencesProvider';

const INIT_PREFS_SCRIPT = `
(function() {
  try {
    var lang = localStorage.getItem('kuliah_ui_lang_v1');
    var resolvedLang = lang === 'id' ? 'id' : 'ar';
    document.documentElement.lang = resolvedLang;
    document.documentElement.dir = resolvedLang === 'ar' ? 'rtl' : 'ltr';
    var theme = localStorage.getItem('kuliah_theme_v1');
    var isDark = theme === 'dark' || (theme !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', isDark);
  } catch (e) {}
})();
`;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
};

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-cairo',
  display: 'swap',
});

const notoNaskh = Noto_Naskh_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-naskh',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'مفكرة | Mufakkirah — Catatan & Mind Map Syariah & Qonun',
  description:
    'Mufakkirah: portal interaktif mind map & ringkasan bilingual (Arab & Indonesia) materi kuliah Syariah dan Qonun per semester.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      suppressHydrationWarning
      className={`${cairo.variable} ${notoNaskh.variable} ${plusJakarta.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: INIT_PREFS_SCRIPT }} />
      </head>
      <body className="text-slate-800 dark:text-slate-100 antialiased min-h-screen">
        <PreferencesProvider>{children}</PreferencesProvider>
      </body>
    </html>
  );
}

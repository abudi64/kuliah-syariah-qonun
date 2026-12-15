import type { Metadata } from 'next';
import { Cairo, Noto_Naskh_Arabic, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { PreferencesProvider } from '@/components/PreferencesProvider';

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
      <body className="text-slate-800 dark:text-slate-100 antialiased min-h-screen">
        <PreferencesProvider>{children}</PreferencesProvider>
      </body>
    </html>
  );
}

import './globals.css';
import { withBasePath } from '../lib/paths';

export const metadata = {
  title: 'LenteraHati — Aplikasi Ibadah Muslim & Portal Unduhan Resmi',
  description:
    "LenteraHati — Aplikasi Ibadah Muslim Digital: Jadwal Sholat, Adzan Otomatis, Al-Qur'an 114 Surah, Kompas Kiblat AR, 432 Hadis, 30 Panduan Sholat, Yasin/Tahlil & Tabungan Makkah.",
  manifest: withBasePath('/manifest.json'),
  icons: {
    icon: withBasePath('/assets/icons/logo.svg'),
    shortcut: withBasePath('/assets/icons/favicon.ico'),
    apple: withBasePath('/assets/icons/logo512.png')
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'LenteraHati'
  }
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#064E3B'
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}

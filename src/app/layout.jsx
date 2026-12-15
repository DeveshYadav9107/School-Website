import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import './globals.css';
import { ToastProvider } from '@/context/ToastContext';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://rmsworldschool.edu.in'),
  title: {
    default: 'RMS Group of Institutions | CBSE Affiliation No. 530672 | Rewari, Sulkha & Dharuhera',
    template: '%s | RMS Group of Institutions',
  },
  description: 'We prepare students for life, not just for tests. अब स्कूल और कोचिंग एक ही फीस में — Admissions Open Nursery to XII across RMS World School (Sulkha), RMS Public School (Dharuhera - CBSE Aff. 530672), RMS Little Blossom & RMS Career Line.',
  keywords: [
    'RMS Group of Institutions',
    'RMS World School Sulkha Rewari',
    'RMS Public School Dharuhera 530672',
    'RMS Little Blossom School Sector 4 Rewari',
    'RMS Career Line Coaching',
    'Mr Surender Singh RMS',
    'Scholarship Test 2027 Rewari',
    'Talent Hunt Program 2027 Rewari',
  ],
  authors: [{ name: 'RMS Group of Institutions' }],
  creator: 'RMS Group of Institutions',
  publisher: 'RMS Group of Institutions',
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://rmsworldschool.edu.in',
    title: 'RMS Group of Institutions | CBSE Affiliation No. 530672',
    description: 'We prepare students for life, not just for tests. अब स्कूल और कोचिंग एक ही फीस में — Admissions Open Nursery to XII.',
    siteName: 'RMS Group of Institutions',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RMS Group of Institutions | Rewari & Dharuhera',
    description: 'We prepare students for life, not just for tests. CBSE Affiliation No. 530672. Contact: +91 9728035202, +91 7988720175.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  manifest: '/site.webmanifest',
};

export const viewport = {
  themeColor: '#0B2545',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable} scroll-smooth`}>
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
      </head>
      <body className="bg-white text-slate-800 antialiased selection:bg-gold-500 selection:text-white flex flex-col min-h-screen">
        <ToastProvider>
          {children}
        </ToastProvider>
      </body>
    </html>
  );
}

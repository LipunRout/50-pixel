import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, DM_Mono, Playfair_Display } from 'next/font/google';
import '@/app/globals.scss';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

const dmMono = DM_Mono({
  subsets: ['latin'],
  variable: '--font-dm-mono',
  display: 'swap',
  weight: ['300', '400', '500'],
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

export const metadata: Metadata = {
  title: {
    default: '50Pixel — Photography Portfolio',
    template: '%s | 50Pixel',
  },
  description: 'Premium photography portfolio showcasing curated perspectives, visual storytelling, and creative photography services.',
  keywords: ['photography', 'portfolio', 'visual storytelling', 'creative photography', 'commercial photography', 'portrait photography'],
  authors: [{ name: '50Pixel' }],
  creator: '50Pixel',
  publisher: '50Pixel',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://50pixel.com',
    siteName: '50Pixel',
    title: '50Pixel — Photography Portfolio',
    description: 'Premium photography portfolio showcasing curated perspectives and visual storytelling.',
    images: [
      {
        url: '/images/og-default.jpg',
        width: 1200,
        height: 630,
        alt: '50Pixel Photography Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '50Pixel — Photography Portfolio',
    description: 'Premium photography portfolio showcasing curated perspectives and visual storytelling.',
    images: ['/images/og-default.jpg'],
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export const viewport: Viewport = {
  themeColor: '#050505',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${dmMono.variable} ${playfairDisplay.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
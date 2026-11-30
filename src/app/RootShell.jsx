import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import '../index.css';
import '../App.css';
import './legal.css';

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-heading',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-body',
});

export const sharedViewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0a0a0a',
};

export const sharedMetadataBase = {
  authors: [{ name: 'Moritz Nentwig' }],
  robots: 'index, follow',
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  manifest: '/site.webmanifest',
  other: {
    'geo.region': 'DE-BY',
    'geo.placename': 'Lindau am Bodensee',
    'geo.position': '47.5494;9.6850',
    ICBM: '47.5494, 9.6850',
  },
};

export default function RootShell({ locale = 'en', children }) {
  const isDe = locale === 'de';

  return (
    <html lang={locale} className={`${jetbrainsMono.variable} ${plusJakarta.variable}`}>
      <head>
        <link rel="preconnect" href="https://va.vercel-scripts.com" />
      </head>
      <body className={plusJakarta.className}>
        {children}
        <noscript>
          <div
            style={{
              padding: '2rem',
              fontFamily: 'sans-serif',
              color: '#e8e8e8',
              background: '#0a0a0a',
              minHeight: '100vh',
            }}
          >
            <h1>Moritz Nentwig</h1>
            <p>
              {isDe
                ? 'Softwareentwickler & Security Engineer'
                : 'Software Developer & Security Engineer'}
            </p>
            <p>
              {isDe
                ? 'Aus Lindau am Bodensee. M.Sc. Informatik (IT-Sicherheit), CompTIA CySA+ zertifiziert.'
                : 'Based in Lindau, Germany. M.Sc. Computer Science (IT Security), CompTIA CySA+ certified.'}
            </p>
            <p>
              <a href="mailto:moritz@mentlabs.de" style={{ color: '#00d4ff' }}>
                {isDe ? 'E-Mail' : 'Email'}
              </a>{' '}
              |{' '}
              <a href="https://github.com/Morn98" style={{ color: '#00d4ff' }}>
                GitHub
              </a>{' '}
              |{' '}
              <a
                href="https://linkedin.com/in/moritz-nentwig"
                style={{ color: '#00d4ff' }}
              >
                LinkedIn
              </a>
            </p>
          </div>
        </noscript>
        <Analytics />
      </body>
    </html>
  );
}

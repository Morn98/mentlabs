import RootShell, { sharedMetadataBase, sharedViewport } from '../RootShell';

export const viewport = sharedViewport;

export const metadata = {
  ...sharedMetadataBase,
  title: 'Moritz Nentwig - Softwareentwickler & Security Engineer | Lindau, Bodensee',
  description:
    'Moritz Nentwig – Softwareentwickler & Security Engineer aus Lindau am Bodensee. M.Sc. Informatik (IT-Sicherheit), CompTIA CySA+ zertifiziert.',
  keywords:
    'Moritz Nentwig, Softwareentwickler, Security Engineer, IT-Sicherheit, Cybersicherheit, Application Security, KI Automatisierung, CompTIA CySA+, Lindau, Bodensee, Deutschland, DevSecOps, React, Next.js, n8n, MCP',
  alternates: {
    canonical: 'https://www.mentlabs.de/de',
    languages: {
      en: 'https://www.mentlabs.de/',
      de: 'https://www.mentlabs.de/de',
      'x-default': 'https://www.mentlabs.de/',
    },
  },
  openGraph: {
    type: 'website',
    url: 'https://www.mentlabs.de/de',
    title: 'Moritz Nentwig - Softwareentwickler & Security Engineer',
    description:
      'Softwareentwickler und Security Engineer aus Lindau am Bodensee mit Fokus auf sichere Anwendungen, Security-Architektur und KI-Automatisierung.',
    locale: 'de_DE',
    alternateLocale: ['en_US'],
    siteName: 'Moritz Nentwig Portfolio',
    images: [
      {
        url: 'https://www.mentlabs.de/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Moritz Nentwig - Softwareentwickler & Security Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Moritz Nentwig - Softwareentwickler & Security Engineer',
    description:
      'Softwareentwickler & Security Engineer aus Lindau am Bodensee. M.Sc. Informatik (IT-Sicherheit), CompTIA CySA+ zertifiziert.',
    images: ['https://www.mentlabs.de/og-image.png'],
  },
};

export default function GermanLayout({ children }) {
  return <RootShell locale="de">{children}</RootShell>;
}

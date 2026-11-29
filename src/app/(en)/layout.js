import RootShell, { sharedMetadataBase, sharedViewport } from '../RootShell';

export const viewport = sharedViewport;

export const metadata = {
  ...sharedMetadataBase,
  title: 'Moritz Nentwig - Software Developer & Security Engineer | Lindau, Germany',
  description:
    'Moritz Nentwig — Software Developer & Security Engineer in Lindau, Germany. M.Sc. Computer Science (IT Security), CompTIA CySA+ certified.',
  keywords:
    'Moritz Nentwig, Software Engineer, Security Engineer, Cyber Security, Application Security, CompTIA CySA+, Lindau, Germany, Bodensee, DevSecOps, Java Developer, React Developer, Penetration Testing, IT Security Analyst',
  alternates: {
    canonical: 'https://www.mentlabs.de/',
    languages: {
      en: 'https://www.mentlabs.de/',
      de: 'https://www.mentlabs.de/de',
      'x-default': 'https://www.mentlabs.de/',
    },
  },
  openGraph: {
    type: 'website',
    url: 'https://www.mentlabs.de/',
    title: 'Moritz Nentwig - Software Developer & Security Engineer',
    description:
      'Software engineer and security professional specializing in cyber security engineering, secure development, and incident response. Based in Lindau am Bodensee, Germany.',
    locale: 'en_US',
    alternateLocale: ['de_DE'],
    siteName: 'Moritz Nentwig Portfolio',
    images: [
      {
        url: 'https://www.mentlabs.de/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Moritz Nentwig - Software Developer & Security Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Moritz Nentwig - Software Developer & Security Engineer',
    description:
      'Software engineer and security professional specializing in cyber security engineering. M.Sc. Computer Science (IT Security), CompTIA CySA+ certified.',
    images: ['https://www.mentlabs.de/og-image.png'],
  },
};

export default function EnglishLayout({ children }) {
  return <RootShell locale="en">{children}</RootShell>;
}

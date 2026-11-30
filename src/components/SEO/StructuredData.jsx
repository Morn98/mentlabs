import { getTranslations } from '../../i18n/translations';

const StructuredData = ({ locale = 'en' }) => {
  const seo = getTranslations(locale).seo;

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://www.mentlabs.de/#person",
    "name": "Moritz Nentwig",
    "givenName": "Moritz",
    "familyName": "Nentwig",
    "url": "https://www.mentlabs.de",
    "image": "https://www.mentlabs.de/ment.jpeg",
    "jobTitle": seo.jobTitle,
    "description": seo.personDescription,
    "email": "moritz@mentlabs.de",
    "worksFor": {
      "@type": "Organization",
      "name": "LEAPTER GmbH"
    },
    "alumniOf": [
      {
        "@type": "EducationalOrganization",
        "name": "Hochschule Ravensburg-Weingarten",
        "url": "https://www.rwu.de",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Weingarten",
          "addressRegion": "Baden-Württemberg",
          "addressCountry": "DE"
        }
      },
      {
        "@type": "EducationalOrganization",
        "name": "Technische Hochschule Ulm",
        "url": "https://www.thu.de",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Ulm",
          "addressRegion": "Baden-Württemberg",
          "addressCountry": "DE"
        }
      }
    ],
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Lindau am Bodensee",
      "addressRegion": "Bavaria",
      "addressCountry": "DE"
    },
    "knowsAbout": [
      "Software Development",
      "IT Security",
      "Zero Trust Architecture",
      "Application Security",
      "Penetration Testing",
      "Incident Response",
      "Agentic Engineering",
      "Model Context Protocol (MCP)",
      "n8n",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Supabase",
      "PostgreSQL",
      "Java",
      "Python",
      "Docker",
      "Security Engineering",
      "Enterprise Architecture"
    ],
    "knowsLanguage": [
      {
        "@type": "Language",
        "name": "German",
        "alternateName": "de"
      },
      {
        "@type": "Language",
        "name": "English",
        "alternateName": "en"
      }
    ],
    "sameAs": [
      "https://github.com/Morn98",
      "https://www.linkedin.com/in/moritz-nentwig",
      "https://tryhackme.com/p/Ment",
      "https://www.credly.com/users/moritz-nentwig"
    ],
    "hasCredential": [
      {
        "@type": "EducationalOccupationalCredential",
        "name": "CompTIA CySA+ (Cybersecurity Analyst)",
        "credentialCategory": "certification",
        "recognizedBy": {
          "@type": "Organization",
          "name": "CompTIA"
        },
        "dateCreated": "2025-01-01"
      },
      {
        "@type": "EducationalOccupationalCredential",
        "name": "Master of Science in Computer Science",
        "credentialCategory": "degree",
        "educationalLevel": "Master's Degree",
        "recognizedBy": {
          "@type": "EducationalOrganization",
          "name": "Hochschule Ravensburg-Weingarten"
        },
        "dateCreated": "2024-01-01"
      },
      {
        "@type": "EducationalOccupationalCredential",
        "name": "Bachelor of Science in Computer Science",
        "credentialCategory": "degree",
        "educationalLevel": "Bachelor's Degree",
        "recognizedBy": {
          "@type": "EducationalOrganization",
          "name": "Technische Hochschule Ulm"
        },
        "dateCreated": "2022-01-01"
      }
    ]
  };

  const profilePageSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "url": seo.url,
    "inLanguage": seo.inLanguage,
    "dateCreated": "2025-12-21",
    "dateModified": new Date().toISOString().split('T')[0],
    "mainEntity": {
      "@id": "https://www.mentlabs.de/#person"
    },
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": [".home-title", ".home-description"]
    }
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Moritz Nentwig Portfolio",
    "url": "https://www.mentlabs.de",
    "description": seo.websiteDescription,
    "author": {
      "@id": "https://www.mentlabs.de/#person"
    },
    "inLanguage": ["en", "de"]
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://www.mentlabs.de/#organization",
    "name": "mentlabs",
    "url": "https://www.mentlabs.de",
    "logo": "https://www.mentlabs.de/favicon-32x32.png",
    "description": seo.orgDescription,
    "founder": {
      "@id": "https://www.mentlabs.de/#person"
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Lindau am Bodensee",
      "addressRegion": "Bavaria",
      "addressCountry": "DE"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 47.5494,
      "longitude": 9.6850
    },
    "email": "moritz@mentlabs.de",
    "sameAs": [
      "https://github.com/Morn98",
      "https://www.linkedin.com/in/moritz-nentwig"
    ],
    "areaServed": {
      "@type": "Country",
      "name": "Germany"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
    </>
  );
};

export default StructuredData;

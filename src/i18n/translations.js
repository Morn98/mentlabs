export const translations = {
  en: {
    nav: {
      items: [
        { id: 'skills', label: 'Skills' },
        { id: 'experience', label: 'Experience' },
        { id: 'projects', label: 'Projects' },
        { id: 'contact', label: 'Contact' },
      ],
      toggleMenuAria: 'Toggle navigation menu',
      langSwitchAria: 'Language switcher',
    },
    home: {
      subtitle: 'Software Developer & Security Engineer',
      description:
        "Security engineer based in Lindau, Germany. I build and operate production-grade applications with security built in from day one. Master's in Computer Science, experience in fintech and banking.",
      ctaProjects: 'View Projects',
      ctaContact: 'Get in Touch',
      photoAlt: 'Moritz Nentwig - Software Developer and Security Engineer',
    },
    skills: {
      title: 'Skills & Expertise',
      categories: [
        {
          title: 'Development',
          skills: [
            'TypeScript',
            'React',
            'Next.js',
            'Node.js',
            'Java',
            'Python',
            'PostgreSQL',
            'Supabase (Auth & RLS)',
            'Tailwind CSS',
            'REST APIs',
            'Stripe',
            'Docker & Kubernetes',
            'GitHub Actions / CI/CD',
          ],
        },
        {
          title: 'AI & Automation',
          skills: [
            'Agentic Engineering',
            'Model Context Protocol (MCP)',
            'Vercel AI SDK',
            'LLM Integrations',
            'n8n (Custom Nodes)',
          ],
        },
        {
          title: 'Security Engineering',
          skills: [
            'Secure Software Development',
            'OWASP Top 10',
            'Cryptography and Encryption',
            'Application Security, API Security',
            'Identity & Access Management (IAM)',
            'Vulnerability Assessment & Penetration Testing',
          ],
        },
        {
          title: 'Security Operations',
          skills: [
            'Incident Response',
            'Endpoint Detection & Response',
            'Threat Intelligence',
            'Firewall & Network Security',
            'Vulnerability Scanning',
            'Intrusion Detection',
          ],
        },
        {
          title: 'Enterprise Architecture',
          skills: [
            'System Design & Integration',
            'Security Architecture',
            'Zero Trust Architecture',
            'Defense in Depth',
            'Data Protection Strategies',
            'DORA Compliance',
            'Enterprise Architecture Management',
          ],
        },
      ],
      certificationsTitle: 'Certifications',
      featuredCertifications: [
        {
          name: 'CompTIA Cybersecurity Analyst (CySA+)',
          issuer: 'CompTIA',
          year: '2025',
          badge: 'Industry Certification',
          description:
            'Security operations, vulnerability management, incident response, SIEM, CVSS scoring, and threat intelligence.',
          link: 'https://www.credly.com/badges/e30eb144-0612-41a2-a770-58f23940fb9f/public_url',
        },
      ],
      tryHackMeLabel: 'TryHackMe Hands-On Paths',
      tryHackMePaths: [
        {
          name: 'Advanced Endpoint Investigations',
          year: '2025',
          description:
            'Investigate endpoint threats across Windows, Linux, macOS, and mobile platforms using memory, disk, and file system forensics.',
          link: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-AKTXRE1PVK.pdf',
        },
        {
          name: 'SOC Level 2',
          year: '2025',
          description:
            'Security operations, incident response, malware analysis, threat hunting, and threat emulation.',
          link: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-EIE8WETEKR.pdf',
        },
        {
          name: 'CompTIA Pentest+',
          year: '2021',
          description: 'Hands-on exercises aligned to PenTest+ exam objectives.',
          link: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-5RSBEP9MGJ.pdf',
        },
        {
          name: 'Offensive Pentesting',
          year: '2021',
          description: 'Offensive security training through realistic attack scenarios.',
          link: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-07KXFR53OH.pdf',
        },
        {
          name: 'Jr Penetration Tester',
          year: '2021',
          description: 'Pentesting methodologies including enumeration, exploitation, and reporting.',
          link: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-P485TZSJPU.pdf',
        },
        {
          name: 'Web Fundamentals',
          year: '2021',
          description: 'Web application vulnerabilities and security assessment fundamentals.',
          link: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-LVH7TD1K2G.pdf',
        },
        {
          name: 'Pre Security',
          year: '2021',
          description: 'Cybersecurity, networking, Linux, and common web attack fundamentals.',
          link: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-I9DJ3EOSVM.pdf',
        },
      ],
    },
    experience: {
      title: 'Experience & Education',
      presentLabel: 'Present',
      items: [
        {
          title: 'Software Engineer',
          company: 'LEAPTER GmbH',
          location: 'Germany',
          period: 'Jan 2026 - Present',
          startDate: '2026-01',
          type: 'professional',
          responsibilities: [
            'Full-stack development of an AI-native platform for visual, deterministic, and verifiable business logic',
            'Designing and building ecosystem integrations — including Model Context Protocol (MCP) and custom n8n nodes — to expose executable blueprints to external workflows',
            'End-to-end feature ownership from technical design to production rollout in a fast-paced startup environment',
            'Collaborating closely with founders and design partners to shape product direction and system architecture',
          ],
        },
        {
          title: 'Security Architecture Trainee',
          company: 'Liechtensteinische Landesbank AG',
          location: 'Vaduz, Liechtenstein',
          period: 'Sep 2025 - Dec 2025',
          startDate: '2025-09',
          endDate: '2025-12',
          type: 'professional',
          responsibilities: [
            'Developed security concepts, conducted portfolio assessments, and provided security consulting for projects',
            'Developed and maintained CAM, ICT reference architecture, IT security strategy, and IT demand processes',
            'Conducted analyses on SIEM, PAM, HSM, and encryption for internal policy creation',
            'Created a Container Security Governance framework',
            'Independently managed various IT demand requests',
            'Participated in the LLB Young Talent Program',
          ],
        },
        {
          title: 'Network & Security Trainee',
          company: 'Liechtensteinische Landesbank AG',
          location: 'Vaduz, Liechtenstein',
          period: 'Sep 2024 - Aug 2025',
          startDate: '2024-09',
          endDate: '2025-08',
          type: 'professional',
          responsibilities: [
            'Analysis, handling and remediation of security incidents',
            'Development of a container security policy',
            'Implementation and automation of threat intelligence',
            'Automation of various standard processes using Ansible and Python',
            'Design and deployment of a new remote access client',
            'Contribution to a company-wide Zero Trust Network Access initiative',
            'Maintenance, standardization and further development of the firewall and proxy infrastructure',
            'Participation in a "Young Talents" initiative to improve the online banking presence',
          ],
        },
        {
          title: 'Master Thesis Student',
          company: 'ACTICO GmbH',
          location: 'Immenstaad am Bodensee, Germany',
          period: 'Oct 2023 - Apr 2024',
          startDate: '2023-10',
          endDate: '2024-04',
          type: 'professional',
          responsibilities: [
            'Creating a concept for a zero trust architecture in container-based microservice application',
          ],
        },
        {
          title: 'Software Development Working Student',
          company: 'ACTICO GmbH',
          location: 'Immenstaad am Bodensee, Germany',
          period: 'Jun 2022 - Sep 2023',
          startDate: '2022-06',
          endDate: '2023-09',
          type: 'professional',
          responsibilities: [
            'Independent implementation of features and bug fixes in Java and Angular',
            'Designing databases structures and migrating existing data',
            'Supporting the testing process, including executing performance tests and implementing automated tests',
            'Active participation in the agile Scrum process',
            'Creating user and developer documentation',
          ],
        },
        {
          title: 'IT Security Analyst Internship',
          company: 'MOGWAI Labs GmbH',
          location: 'Ulm, Germany',
          period: 'May 2021 - Oct 2021',
          startDate: '2021-05',
          endDate: '2021-10',
          type: 'professional',
          responsibilities: [
            'Vulnerability analysis of web applications',
            'Development of scripts and tools to exploit vulnerabilities (Java, Python, .NET)',
            'OCR recognition',
            'Penetration testing',
            'Cloud software development',
            'Android app reversing',
          ],
        },
        {
          title: 'M.Sc. Computer Science',
          company: 'University of Applied Sciences Weingarten',
          location: 'Weingarten, Germany',
          period: '2022 - 2024',
          startDate: '2022',
          endDate: '2024',
          type: 'education',
          responsibilities: [
            'Specialization in IT Security',
            "Master's Thesis: An Approach for Zero Trust in Container-Based Microservice Applications",
            'GPA: 1.8',
          ],
        },
        {
          title: 'B.Sc. Computer Science',
          company: 'University of Applied Sciences Ulm',
          location: 'Ulm, Germany',
          period: '2018 - 2022',
          startDate: '2018',
          endDate: '2022',
          type: 'education',
          responsibilities: [
            'Focus on IT Security and Business Administration',
            'Bachelor Thesis: Establishment of a certifiable emergency management system at THU',
            'GPA: 1.8',
          ],
        },
      ],
    },
    projects: {
      title: 'Side Projects',
      subtitle: 'A selection of applications and security-focused tools built to solve real-world problems',
      githubAria: 'View source code on GitHub',
      liveAria: 'View live application',
      visitApp: 'Visit App',
      items: [
        {
          name: 'Work-Tracker',
          period: '2025',
          description:
            'Modern time-tracking web app with live timer, manual entries, statistics visualization, and project organization. Built with a dual-layer persistence model combining localStorage for offline-first UX and Supabase for authenticated multi-device sync.',
          technologies: ['React', 'TypeScript', 'Tailwind', 'Supabase', 'Vercel'],
          highlights: ['Multi-Device Sync', 'Authentication', 'Offline-First Support'],
          git: 'https://github.com/Morn98/work-tracker',
          link: 'https://work-tracker-vc.vercel.app/',
        },
        {
          name: 'PoC Zero Trust in Container-Based Applications',
          period: '2023 - 2024',
          description:
            'Master’s thesis Proof of Concept implementing Zero Trust security principles for containerized microservice architectures, including PKI-based identity, IAM policies, and client posture checks.',
          technologies: ['Java', 'Spring Boot', 'Docker'],
          highlights: ['PKI', 'IAM', 'Client Posture'],
        },
        {
          name: 'Aktiv App',
          period: '2021',
          description:
            'Community platform connecting local associations, public institutions, non-profits, and cultural providers with residents. Successfully tested and handed over to the customer for ongoing production operation.',
          technologies: ['Docker', 'Node.js', 'Flutter', 'Nginx'],
          highlights: ['Production App', 'Customer Handover'],
          git: 'https://github.com/Morn98/Aktiv-App',
        },
        {
          name: 'CarrierTracking',
          period: '2021',
          description:
            'Digital load carrier tracking solution using 3D modeling (Unity 3D), QR code positioning, and real-time synchronization between physical warehouse layouts and digital twins — eliminating discrepancies between 2D planning and shop-floor reality.',
          technologies: ['C#', 'Unity'],
          highlights: ['Production App', '3D Digital Twin'],
          git: 'https://github.com/Morn98/CarrierTracking',
        },
        {
          name: 'Encryptio',
          period: '2023',
          description:
            'Python utility to encrypt strings, decrypt files, and automatically detect the encryption algorithm used on encrypted files.',
          technologies: ['Python'],
          highlights: ['Encryption Algorithm Detection'],
          git: 'https://github.com/Morn98/encryptio',
        },
        {
          name: 'TypeRush',
          period: '2025',
          description:
            'A fast-paced typing contest web app with randomized texts, multiple time modes, and a local leaderboard.',
          technologies: ['React', 'Vite'],
          highlights: ['Local only', 'Leaderboard', 'English / German support', 'Random Word API'],
          git: 'https://github.com/Morn98/TypeRush',
        },
        {
          name: 'YouTube-2-AppleMusic',
          period: '2025',
          description:
            'A Chrome extension for macOS that opens YouTube music videos directly in Apple Music with one click.',
          technologies: ['JavaScript', 'Manifest v3'],
          highlights: ['Title cleanup', 'Apple Music', 'YouTube'],
          git: 'https://github.com/Morn98/YouTube-2-AppleMusic',
        },
      ],
    },
    contact: {
      heading: 'Connect',
      description:
        "I'm always interested in challenging security problems and new collaborations. Whether it's consulting, freelance work, or just talking shop about Zero Trust architectures — drop me a line.",
      emailLabel: 'Email',
      impressum: 'Impressum',
      privacy: 'Privacy Policy',
    },
    seo: {
      url: 'https://www.mentlabs.de/',
      inLanguage: 'en',
      jobTitle: 'Software Developer & Security Engineer',
      personDescription:
        'Software developer and security engineer specializing in secure development, security architecture, and incident response. M.Sc. Computer Science (IT Security), CompTIA CySA+ certified.',
      websiteDescription:
        'Professional portfolio of Moritz Nentwig - Software Developer and Security Engineer specializing in IT security and development',
      orgDescription:
        'Freelance software development and security engineering consultancy based in Lindau, Germany.',
    },
  },

  de: {
    nav: {
      items: [
        { id: 'skills', label: 'Skills' },
        { id: 'experience', label: 'Erfahrung' },
        { id: 'projects', label: 'Projekte' },
        { id: 'contact', label: 'Kontakt' },
      ],
      toggleMenuAria: 'Navigationsmenü umschalten',
      langSwitchAria: 'Sprachauswahl',
    },
    home: {
      subtitle: 'Softwareentwickler & Security Engineer',
      description:
        'Softwareentwickler und Security Engineer aus Lindau am Bodensee. Ich entwickle und betreibe Anwendungen für den Produktivbetrieb, bei denen Sicherheit von Anfang an mitgedacht ist. M.Sc. Informatik (IT-Sicherheit) mit Erfahrung im Fintech- und Bankenumfeld.',
      ctaProjects: 'Projekte ansehen',
      ctaContact: 'Kontakt aufnehmen',
      photoAlt: 'Moritz Nentwig - Softwareentwickler und Security Engineer',
    },
    skills: {
      title: 'Skills & Expertise',
      categories: [
        {
          title: 'Entwicklung',
          skills: [
            'TypeScript',
            'React',
            'Next.js',
            'Node.js',
            'Java',
            'Python',
            'PostgreSQL',
            'Supabase (Auth & RLS)',
            'Tailwind CSS',
            'REST APIs',
            'Stripe',
            'Docker & Kubernetes',
            'GitHub Actions / CI/CD',
          ],
        },
        {
          title: 'KI & Automatisierung',
          skills: [
            'Agentic Engineering',
            'Model Context Protocol (MCP)',
            'Vercel AI SDK',
            'LLM-Integrationen',
            'n8n (Custom Nodes)',
          ],
        },
        {
          title: 'Security Engineering',
          skills: [
            'Sichere Softwareentwicklung',
            'OWASP Top 10',
            'Kryptografie & Verschlüsselung',
            'Application & API Security',
            'Identity & Access Management (IAM)',
            'Schwachstellenanalyse & Pentesting',
          ],
        },
        {
          title: 'Security Operations',
          skills: [
            'Incident Response',
            'Endpoint Detection & Response',
            'Threat Intelligence',
            'Firewall & Netzwerksicherheit',
            'Vulnerability Scanning',
            'Intrusion Detection',
          ],
        },
        {
          title: 'Enterprise Architecture',
          skills: [
            'Systemdesign & Integration',
            'Security Architecture',
            'Zero Trust Architecture',
            'Defense in Depth',
            'Datenschutz-Strategien',
            'DORA Compliance',
            'Enterprise Architecture Management',
          ],
        },
      ],
      certificationsTitle: 'Zertifizierungen',
      featuredCertifications: [
        {
          name: 'CompTIA Cybersecurity Analyst (CySA+)',
          issuer: 'CompTIA',
          year: '2025',
          badge: 'Branchenzertifizierung',
          description:
            'Security Operations, Schwachstellenmanagement, Incident Response, SIEM, CVSS-Bewertung und Threat Intelligence.',
          link: 'https://www.credly.com/badges/e30eb144-0612-41a2-a770-58f23940fb9f/public_url',
        },
      ],
      tryHackMeLabel: 'TryHackMe Praxis-Pfade',
      tryHackMePaths: [
        {
          name: 'Advanced Endpoint Investigations',
          year: '2025',
          description:
            'Analyse von Endpoint-Bedrohungen unter Windows, Linux, macOS und Mobile mittels Speicher-, Disk- und Dateisystem-Forensik.',
          link: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-AKTXRE1PVK.pdf',
        },
        {
          name: 'SOC Level 2',
          year: '2025',
          description:
            'Security Operations, Incident Response, Malware-Analyse, Threat Hunting und Threat Emulation.',
          link: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-EIE8WETEKR.pdf',
        },
        {
          name: 'CompTIA Pentest+',
          year: '2021',
          description: 'Praxisnahe Übungen ausgerichtet an den PenTest+-Prüfungszielen.',
          link: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-5RSBEP9MGJ.pdf',
        },
        {
          name: 'Offensive Pentesting',
          year: '2021',
          description: 'Offensive-Security-Training anhand realistischer Angriffsszenarien.',
          link: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-07KXFR53OH.pdf',
        },
        {
          name: 'Jr Penetration Tester',
          year: '2021',
          description: 'Pentesting-Methodiken inklusive Enumeration, Exploitation und Reporting.',
          link: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-P485TZSJPU.pdf',
        },
        {
          name: 'Web Fundamentals',
          year: '2021',
          description: 'Grundlagen zu Web-Schwachstellen und Sicherheitsbewertungen von Webanwendungen.',
          link: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-LVH7TD1K2G.pdf',
        },
        {
          name: 'Pre Security',
          year: '2021',
          description: 'Grundlagen zu Cybersicherheit, Netzwerken, Linux und typischen Web-Angriffen.',
          link: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-I9DJ3EOSVM.pdf',
        },
      ],
    },
    experience: {
      title: 'Erfahrung & Ausbildung',
      presentLabel: 'Heute',
      items: [
        {
          title: 'Software Engineer',
          company: 'LEAPTER GmbH',
          location: 'Deutschland',
          period: 'Jan 2026 - Heute',
          startDate: '2026-01',
          type: 'professional',
          responsibilities: [
            'Full-Stack-Entwicklung einer KI-nativen Plattform für visuelle, deterministische und überprüfbare Geschäftslogik',
            'Konzeption und Entwicklung von Ökosystem-Integrationen – darunter Model Context Protocol (MCP) und eigene n8n-Nodes – zur Anbindung ausführbarer Blueprints an externe Workflows',
            'End-to-End-Feature-Verantwortung vom technischen Design bis zum Produktivbetrieb in einem dynamischen Startup-Umfeld',
            'Enge Zusammenarbeit mit Gründern und Design-Partnern zur Weiterentwicklung von Produktstrategie und Systemarchitektur',
          ],
        },
        {
          title: 'Security Architecture Trainee',
          company: 'Liechtensteinische Landesbank AG',
          location: 'Vaduz, Liechtenstein',
          period: 'Sep 2025 - Dez 2025',
          startDate: '2025-09',
          endDate: '2025-12',
          type: 'professional',
          responsibilities: [
            'Erarbeitung von Sicherheitskonzepten, Durchführung von Portfolio-Assessments und Security-Beratung für Projekte',
            'Weiterentwicklung von CAM, IKT-Referenzarchitektur, IT-Sicherheitsstrategie und IT-Demand-Prozessen',
            'Analysen zu SIEM, PAM, HSM und Verschlüsselung als Grundlage für interne Richtlinien',
            'Erstellung eines Container-Security-Governance-Frameworks',
            'Eigenverantwortliche Bearbeitung diverser IT-Demand-Anfragen',
            'Teilnahme am LLB Young Talent Program',
          ],
        },
        {
          title: 'Network & Security Trainee',
          company: 'Liechtensteinische Landesbank AG',
          location: 'Vaduz, Liechtenstein',
          period: 'Sep 2024 - Aug 2025',
          startDate: '2024-09',
          endDate: '2025-08',
          type: 'professional',
          responsibilities: [
            'Analyse, Bearbeitung und Behebung von Sicherheitsvorfällen',
            'Entwicklung einer Container-Security-Richtlinie',
            'Einführung und Automatisierung von Threat Intelligence',
            'Automatisierung wiederkehrender Standardprozesse mit Ansible und Python',
            'Konzeption und Rollout eines neuen Remote-Access-Clients',
            'Mitarbeit an einer unternehmensweiten Zero-Trust-Network-Access-Initiative',
            'Wartung, Standardisierung und Weiterentwicklung der Firewall- und Proxy-Infrastruktur',
            'Teilnahme an einer „Young Talents“-Initiative zur Verbesserung des Online-Banking-Auftritts',
          ],
        },
        {
          title: 'Masterand',
          company: 'ACTICO GmbH',
          location: 'Immenstaad am Bodensee, Deutschland',
          period: 'Okt 2023 - Apr 2024',
          startDate: '2023-10',
          endDate: '2024-04',
          type: 'professional',
          responsibilities: [
            'Konzeption einer Zero-Trust-Architektur für containerbasierte Microservice-Anwendungen',
          ],
        },
        {
          title: 'Werkstudent Softwareentwicklung',
          company: 'ACTICO GmbH',
          location: 'Immenstaad am Bodensee, Deutschland',
          period: 'Jun 2022 - Sep 2023',
          startDate: '2022-06',
          endDate: '2023-09',
          type: 'professional',
          responsibilities: [
            'Selbstständige Umsetzung von Features und Bugfixes in Java und Angular',
            'Entwurf von Datenbankstrukturen und Migration bestehender Daten',
            'Unterstützung im Testing inklusive Performance-Tests und automatisierter Tests',
            'Aktive Mitarbeit im agilen Scrum-Prozess',
            'Erstellung von Anwender- und Entwicklerdokumentation',
          ],
        },
        {
          title: 'IT-Security-Analyst (Praktikum)',
          company: 'MOGWAI Labs GmbH',
          location: 'Ulm, Deutschland',
          period: 'Mai 2021 - Okt 2021',
          startDate: '2021-05',
          endDate: '2021-10',
          type: 'professional',
          responsibilities: [
            'Schwachstellenanalyse von Webanwendungen',
            'Entwicklung von Skripten und Tools zur Ausnutzung von Schwachstellen (Java, Python, .NET)',
            'OCR-Erkennung',
            'Penetration Testing',
            'Cloud-Softwareentwicklung',
            'Reverse Engineering von Android-Apps',
          ],
        },
        {
          title: 'M.Sc. Informatik',
          company: 'Hochschule Ravensburg-Weingarten',
          location: 'Weingarten, Deutschland',
          period: '2022 - 2024',
          startDate: '2022',
          endDate: '2024',
          type: 'education',
          responsibilities: [
            'Schwerpunkt IT-Sicherheit',
            'Masterarbeit: An Approach for Zero Trust in Container-Based Microservice Applications',
            'Abschlussnote: 1,8',
          ],
        },
        {
          title: 'B.Sc. Informatik',
          company: 'Technische Hochschule Ulm',
          location: 'Ulm, Deutschland',
          period: '2018 - 2022',
          startDate: '2018',
          endDate: '2022',
          type: 'education',
          responsibilities: [
            'Schwerpunkt IT-Sicherheit und Betriebswirtschaftslehre',
            'Bachelorarbeit: Aufbau eines zertifizierbaren Notfallmanagementsystems an der THU',
            'Abschlussnote: 1,8',
          ],
        },
      ],
    },
    projects: {
      title: 'Side Projects',
      subtitle: 'Eine Auswahl an Anwendungen und Security-Tools für konkrete Praxisprobleme',
      githubAria: 'Quellcode auf GitHub ansehen',
      liveAria: 'Live-Anwendung öffnen',
      visitApp: 'App öffnen',
      items: [
        {
          name: 'Work-Tracker',
          period: '2025',
          description:
            'Moderne Web-App zur Projekt-Zeiterfassung mit Live-Timer, manuellen Einträgen, Statistik-Auswertung und Projektorganisation. Dual-Layer-Speicherung aus localStorage für Offline-First-UX und Supabase für authentifizierte Multi-Device-Synchronisation.',
          technologies: ['React', 'TypeScript', 'Tailwind', 'Supabase', 'Vercel'],
          highlights: ['Multi-Device-Sync', 'Authentifizierung', 'Offline-First-Support'],
          git: 'https://github.com/Morn98/work-tracker',
          link: 'https://work-tracker-vc.vercel.app/',
        },
        {
          name: 'PoC Zero Trust in Container-Based Applications',
          period: '2023 - 2024',
          description:
            'Proof of Concept meiner Masterarbeit zur Umsetzung von Zero-Trust-Sicherheitsprinzipien in containerbasierten Microservice-Architekturen – inklusive PKI-Identitäten, IAM-Richtlinien und Client-Posture-Prüfungen.',
          technologies: ['Java', 'Spring Boot', 'Docker'],
          highlights: ['PKI', 'IAM', 'Client Posture'],
        },
        {
          name: 'Aktiv App',
          period: '2021',
          description:
            'Plattform zur Vernetzung lokaler Vereine, öffentlicher Einrichtungen, gemeinnütziger Organisationen und Kulturanbieter mit Bürgerinnen und Bürgern. Nach der Testphase erfolgreich für den laufenden Produktivbetrieb an den Kunden übergeben.',
          technologies: ['Docker', 'Node.js', 'Flutter', 'Nginx'],
          highlights: ['Produktive App', 'Kundenübergabe'],
          git: 'https://github.com/Morn98/Aktiv-App',
        },
        {
          name: 'CarrierTracking',
          period: '2021',
          description:
            'Digitale Ladungsträger-Verfolgung mittels 3D-Modellierung (Unity 3D), QR-Code-Positionierung und Echtzeit-Synchronisation zwischen realem Lagerlayout und digitalem Zwilling – beseitigt Abweichungen zwischen 2D-Planung und Realität in der Halle.',
          technologies: ['C#', 'Unity'],
          highlights: ['Produktive App', '3D Digital Twin'],
          git: 'https://github.com/Morn98/CarrierTracking',
        },
        {
          name: 'Encryptio',
          period: '2023',
          description:
            'Python-Tool zum Verschlüsseln von Texten, Entschlüsseln von Dateien und automatischen Erkennen des verwendeten Verschlüsselungsalgorithmus.',
          technologies: ['Python'],
          highlights: ['Automatische Algorithmus-Erkennung'],
          git: 'https://github.com/Morn98/encryptio',
        },
        {
          name: 'TypeRush',
          period: '2025',
          description:
            'Web-App für Tipp-Wettbewerbe auf Zeit mit zufälligen Texten, mehreren Zeitmodi und lokalem Leaderboard.',
          technologies: ['React', 'Vite'],
          highlights: ['Lokal im Browser', 'Leaderboard', 'Deutsch & Englisch', 'Random Word API'],
          git: 'https://github.com/Morn98/TypeRush',
        },
        {
          name: 'YouTube-2-AppleMusic',
          period: '2025',
          description:
            'Chrome-Extension für macOS, mit der sich Musikvideos aus YouTube mit einem Klick direkt in Apple Music öffnen lassen.',
          technologies: ['JavaScript', 'Manifest v3'],
          highlights: ['Titel-Bereinigung', 'Apple Music', 'YouTube'],
          git: 'https://github.com/Morn98/YouTube-2-AppleMusic',
        },
      ],
    },
    contact: {
      heading: 'Kontakt',
      description:
        'Ich freue mich immer über spannende Sicherheitsfragen, Automatisierungsprojekte und neue Zusammenarbeit. Ob Beratung, Freelance-Projekt oder fachlicher Austausch zu Zero-Trust-Architekturen – schreib mir gerne.',
      emailLabel: 'E-Mail',
      impressum: 'Impressum',
      privacy: 'Datenschutz',
    },
    seo: {
      url: 'https://www.mentlabs.de/de',
      inLanguage: 'de',
      jobTitle: 'Softwareentwickler & Security Engineer',
      personDescription:
        'Softwareentwickler und Security Engineer aus Lindau am Bodensee mit Fokus auf sichere Entwicklung, Security-Architektur, KI-Automatisierung und Incident Response. M.Sc. Informatik (IT-Sicherheit), CompTIA CySA+ zertifiziert.',
      websiteDescription:
        'Portfolio von Moritz Nentwig – Softwareentwickler & Security Engineer aus Lindau am Bodensee mit Fokus auf IT-Sicherheit, Full-Stack-Entwicklung und KI-Automatisierung.',
      orgDescription:
        'Freiberufliche Softwareentwicklung, KI-Automatisierung und IT-Security-Beratung aus Lindau am Bodensee.',
    },
  },
};

export function getTranslations(locale = 'en') {
  return translations[locale] || translations.en;
}

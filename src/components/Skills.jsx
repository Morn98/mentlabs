'use client';

import './Skills.css';
import { FiExternalLink } from 'react-icons/fi';

const skillCategories = [
  {
    title: 'Development',
    skills: ['TypeScript', 'React', 'Next.js', 'Node.js', 'Java', 'Python', 'PostgreSQL', 'Supabase (Auth & RLS)', 'Tailwind CSS', 'REST APIs', 'Stripe', 'Docker & Kubernetes', 'GitHub Actions / CI/CD'],
  },
  {
    title: 'AI & Automation',
    skills: ['Agentic Engineering', 'Model Context Protocol (MCP)', 'Vercel AI SDK', 'LLM Integrations', 'n8n (Custom Nodes)'],
  },
  {
    title: 'Security Engineering',
    skills: ['Secure Software Development', 'OWASP Top 10', 'Cryptography and Encryption', 'Application Security, API Security', 'Identity & Access Management (IAM)', 'Vulnerability Assessment & Penetration Testing']
  },
  {
    title: 'Security Operations',
    skills: ['Incident Response', 'Endpoint Detection & Response', 'Threat Intelligence', 'Firewall & Network Security', 'Vulnerability Scanning', 'Intrusion Detection']
  },
  {
    title: 'Enterprise Architecture',
    skills: ['System Design & Integration', 'Security Architecture', 'Zero Trust Architecture', 'Defense in Depth', 'Data Protection Strategies', 'DORA Compliance', 'Enterprise Architecture Management']
  }
];

const featuredCertifications = [
  {
    name: 'CompTIA Cybersecurity Analyst (CySA+)',
    issuer: 'CompTIA',
    year: '2025',
    badge: 'Industry Certification',
    description: 'Security operations, vulnerability management, incident response, SIEM, CVSS scoring, and threat intelligence.',
    link: 'https://www.credly.com/badges/e30eb144-0612-41a2-a770-58f23940fb9f/public_url'
  }
];

const tryHackMePaths = [
  {
    name: 'Advanced Endpoint Investigations',
    year: '2025',
    description: 'Investigate endpoint threats across Windows, Linux, macOS, and mobile platforms using memory, disk, and file system forensics.',
    link: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-AKTXRE1PVK.pdf'
  },
  {
    name: 'SOC Level 2',
    year: '2025',
    description: 'Security operations, incident response, malware analysis, threat hunting, and threat emulation.',
    link: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-EIE8WETEKR.pdf'
  },
  {
    name: 'CompTIA Pentest+',
    year: '2021',
    description: 'Hands-on exercises aligned to PenTest+ exam objectives.',
    link: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-5RSBEP9MGJ.pdf'
  },
  {
    name: 'Offensive Pentesting',
    year: '2021',
    description: 'Offensive security training through realistic attack scenarios.',
    link: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-07KXFR53OH.pdf'
  },
  {
    name: 'Jr Penetration Tester',
    year: '2021',
    description: 'Pentesting methodologies including enumeration, exploitation, and reporting.',
    link: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-P485TZSJPU.pdf'
  },
  {
    name: 'Web Fundamentals',
    year: '2021',
    description: 'Web application vulnerabilities and security assessment fundamentals.',
    link: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-LVH7TD1K2G.pdf'
  },
  {
    name: 'Pre Security',
    year: '2021',
    description: 'Cybersecurity, networking, Linux, and common web attack fundamentals.',
    link: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-I9DJ3EOSVM.pdf'
  }
];

const Skills = () => {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <h2 className="section-title reveal">Skills & Expertise</h2>

        <div className="skills-categories reveal">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h3 className="category-title">{category.title}</h3>
              <div className="skill-tags">
                {category.skills.map((skill, skillIndex) => (
                  <span key={skillIndex} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="certifications-section reveal">
          <h3 className="subsection-title">Certifications</h3>
          <div className="certifications-container">
            <div className="featured-certs">
              {featuredCertifications.map((cert, index) => (
                <a
                  key={index}
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="featured-cert-card"
                >
                  <div className="featured-cert-header">
                    <div className="cert-info">
                      <span className="featured-cert-badge">{cert.badge}</span>
                      <span className="featured-cert-name">{cert.name}</span>
                      <span className="cert-meta">
                        {cert.issuer} · {cert.year}
                      </span>
                    </div>
                    <FiExternalLink size={16} className="cert-link-icon" aria-hidden="true" />
                  </div>
                  <p className="featured-cert-description">{cert.description}</p>
                </a>
              ))}
            </div>

            <div className="compact-certs-group">
              <h4 className="compact-certs-label">TryHackMe Hands-On Paths</h4>
              <div className="compact-certs-list">
                {tryHackMePaths.map((cert, index) => (
                  <a
                    key={index}
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="compact-cert-chip"
                    title={cert.description}
                  >
                    <span className="compact-cert-name">{cert.name}</span>
                    <span className="compact-cert-year">{cert.year}</span>
                    <FiExternalLink size={12} className="cert-link-icon" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

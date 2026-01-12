// src/lib/data/community-resources.ts

export interface Resource {
  title: string;
  description: string;
  icon: string;
  imageSrc: string;
  link: string;
}

export const communityResources: Resource[] = [
  {
    title: "Cybersecurity Basics Guide",
    description: "A comprehensive guide for beginners to understand the fundamentals of digital safety and personal hygiene.",
    icon: "🛡️",
    imageSrc: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=1000",
    link: "/resources/basics"
  },
  {
    title: "NCSC Incident Management",
    description: "Official guidance from the UK's National Cyber Security Centre on how to handle and recover from cyber incidents.",
    icon: "🚨",
    imageSrc: "https://images.unsplash.com/photo-1504384308090-c54be3852f33?auto=format&fit=crop&q=80&w=1000",
    link: "https://www.ncsc.gov.uk/collection/incident-management"
  },
  {
    title: "Secure Password Generator",
    description: "Use our client-side tool to create strong, unique passwords for all your accounts instantly.",
    icon: "🔐",
    imageSrc: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&q=80&w=1000",
    link: "/tools/password-generator"
  },
  {
    title: "Internet Matters (Family Safety)",
    description: "Expert advice and resources to help parents keep their children safe online.",
    icon: "👨‍👩‍👧‍👦",
    imageSrc: "https://images.unsplash.com/photo-1558494949-ef526b0042a0?auto=format&fit=crop&q=80&w=1000",
    link: "https://www.internetmatters.org/"
  },
  {
    title: "Phishing Prevention Checklist",
    description: "Download our printable checklist to help you identify, avoid, and report suspicious email attempts.",
    icon: "🎣",
    imageSrc: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1000",
    link: "/resources/phishing-checklist"
  },
  {
    title: "2FA Directory",
    description: "A comprehensive directory of websites that support Two-Factor Authentication (2FA).",
    icon: "📱",
    imageSrc: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1000",
    link: "https://2fa.directory/"
  },
  {
    title: "Have I Been Pwned?",
    description: "Check if your email address or phone number has been compromised in a data breach.",
    icon: "🕵️",
    imageSrc: "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&q=80&w=1000",
    link: "https://haveibeenpwned.com/"
  },
  {
    title: "Action Fraud (UK)",
    description: "The UK's national reporting centre for fraud and cybercrime. Report incidents and get advice.",
    icon: "👮",
    imageSrc: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1000",
    link: "https://www.actionfraud.police.uk/"
  },
  {
    title: "Get Safe Online",
    description: "Free expert advice on protecting yourself, your family, and your business against cyber threats.",
    icon: "🌐",
    imageSrc: "https://images.unsplash.com/photo-1496368077930-c1e31b4e5b44?auto=format&fit=crop&q=80&w=1000",
    link: "https://www.getsafeonline.org/"
  },
  {
    title: "PrivacyTools.io",
    description: "Recommendations for privacy-respecting software and services to protect your data.",
    icon: "👁️",
    imageSrc: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&q=80&w=1000",
    link: "https://www.privacytools.io/"
  },
  {
    title: "No More Ransom",
    description: "An initiative to help victims of ransomware retrieve their encrypted data without paying the criminals.",
    icon: "🔓",
    imageSrc: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1000",
    link: "https://www.nomoreransom.org/"
  },
  {
    title: "VirusTotal",
    description: "Analyze suspicious files and URLs to detect types of malware, automatically sharing them with the security community.",
    icon: "🦠",
    imageSrc: "https://images.unsplash.com/photo-1597733336794-12d05021d510?auto=format&fit=crop&q=80&w=1000",
    link: "https://www.virustotal.com/"
  },
  {
    title: "Electronic Frontier Foundation",
    description: "Surveillance Self-Defense guide: Tips, tools and how-tos for safer online communications.",
    icon: "🛡️",
    imageSrc: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1000",
    link: "https://ssd.eff.org/"
  },
  {
    title: "CISA Cybersecurity Awareness",
    description: "Resources from the US Cybersecurity and Infrastructure Security Agency for individuals and businesses.",
    icon: "🇺🇸",
    imageSrc: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&q=80&w=1000",
    link: "https://www.cisa.gov/cybersecurity-awareness-month"
  },
  {
    title: "OWASP Top 10",
    description: "Learn about the most critical security risks to web applications to better understand online threats.",
    icon: "💻",
    imageSrc: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000",
    link: "https://owasp.org/www-project-top-ten/"
  }
];

export interface SafeBrowsingConcept {
  id: number;
  title: string;
  description: string;
  importance: string;
  bestPractices: string[];
  warningSigns: string[];
  toolsAndResources: string[];
}

export interface SafeBrowsingScenario {
  id: number;
  title: string;
  description: string;
  context: string;
  suspiciousElements: string[];
  safeAlternative: string;
  explanation: string;
  lessons: string[];
}

export interface SafeBrowsingQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  tips: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export const safeBrowsingConcepts: SafeBrowsingConcept[] = [
  {
    id: 1,
    title: "HTTPS and SSL Certificates",
    description: "HTTPS encrypts data between your browser and websites, while SSL certificates verify website authenticity.",
    importance: "Protects sensitive information from being intercepted by hackers",
    bestPractices: [
      "Look for HTTPS in the URL for sensitive activities",
      "Check for the padlock icon in the address bar",
      "Avoid entering personal information on HTTP sites",
      "Use browser extensions that force HTTPS when possible"
    ],
    warningSigns: [
      "HTTP instead of HTTPS on login pages",
      "Invalid or expired SSL certificates",
      "Browser warnings about unsafe connections",
      "Missing padlock icon in address bar"
    ],
    toolsAndResources: [
      "HTTPS Everywhere browser extension",
      "SSL checker tools",
      "Browser security warnings",
      "Certificate transparency logs"
    ]
  },
  {
    id: 2,
    title: "URL Verification",
    description: "Checking URLs helps identify fake websites designed to steal your information.",
    importance: "Prevents falling victim to phishing and malware sites",
    bestPractices: [
      "Always check the full URL before clicking",
      "Look for typos in domain names",
      "Be suspicious of shortened URLs",
      "Hover over links to see the destination"
    ],
    warningSigns: [
      "Misspelled domain names (e.g., amazom.com)",
      "Suspicious subdomains",
      "Unusual URL structures",
      "URLs with excessive parameters"
    ],
    toolsAndResources: [
      "URL scanners and checkers",
      "Bookmark legitimate sites",
      "Use search engines instead of direct links",
      "Browser URL highlighting"
    ]
  },
  {
    id: 3,
    title: "Ad and Pop-up Safety",
    description: "Many ads and pop-ups contain malware or lead to malicious websites.",
    importance: "Prevents accidental downloads of malware and exposure to scams",
    bestPractices: [
      "Use reputable ad blockers",
      "Never click on pop-up warnings",
      "Close pop-ups using the X button only",
      "Be suspicious of 'You've won!' messages"
    ],
    warningSigns: [
      "Pop-ups claiming your computer is infected",
      "Ads offering free software or prizes",
      "Pop-ups that are difficult to close",
      "Ads appearing outside of websites"
    ],
    toolsAndResources: [
      "Ad blockers (uBlock Origin, AdBlock Plus)",
      "Popup blockers",
      "Browser security settings",
      "Antivirus software with web protection"
    ]
  },
  {
    id: 4,
    title: "Download Safety",
    description: "Safe downloading practices prevent malware installation and data theft.",
    importance: "Protects your device from viruses, trojans, and other malicious software",
    bestPractices: [
      "Download only from official websites",
      "Check file hashes when available",
      "Scan downloads with antivirus software",
      "Read reviews before downloading"
    ],
    warningSigns: [
      "Downloads from unknown sources",
      "Files with double extensions (.pdf.exe)",
      "Too-good-to-be-true offers",
      "Pressure to download immediately"
    ],
    toolsAndResources: [
      "VirusTotal for file scanning",
      "Official software repositories",
      "Digital signature verification",
      "Reputable download sites"
    ]
  },
  {
    id: 5,
    title: "Public Wi-Fi Safety",
    description: "Public Wi-Fi networks are often unsecured and can be monitored by attackers.",
    importance: "Prevents interception of sensitive data and man-in-the-middle attacks",
    bestPractices: [
      "Use VPN on public networks",
      "Avoid accessing sensitive accounts",
      "Ensure websites use HTTPS",
      "Turn off file sharing"
    ],
    warningSigns: [
      "Unsecured networks (no password)",
      "Networks with generic names",
      "Requests to install software",
      "Unusual network behavior"
    ],
    toolsAndResources: [
      "VPN services",
      "Wi-Fi security apps",
      "Network monitoring tools",
      "Trusted network lists"
    ]
  }
];

export const safeBrowsingScenarios: SafeBrowsingScenario[] = [
  {
    id: 1,
    title: "Suspicious Email Link",
    description: "You receive an email claiming your bank account has been compromised and asking you to verify your details.",
    context: "Email from what appears to be your bank",
    suspiciousElements: [
      "Generic greeting instead of your name",
      "Urgent language creating panic",
      "Link URL doesn't match bank's official domain",
      "Poor grammar and spelling in the email"
    ],
    safeAlternative: "Log in to your bank account directly through their official website or app",
    explanation: "This is a classic phishing attempt trying to steal your banking credentials.",
    lessons: [
      "Banks never ask for sensitive information via email",
      "Always verify URLs before clicking",
      "Contact organizations directly through official channels",
      "Be suspicious of urgent requests for personal information"
    ]
  },
  {
    id: 2,
    title: "Too-Good-to-Be-True Download",
    description: "You find a website offering free premium software that normally costs hundreds of dollars.",
    context: "Searching for software online",
    suspiciousElements: [
      "Extremely low price or free premium software",
      "Poorly designed website",
      "No customer reviews or testimonials",
      "Requires personal information to download"
    ],
    safeAlternative: "Purchase software from the official vendor or use legitimate free alternatives",
    explanation: "This is likely a scam that will either deliver malware or steal your payment information.",
    lessons: [
      "If it seems too good to be true, it probably is",
      "Always download from official sources",
      "Research software before downloading",
      "Use reputable antivirus software"
    ]
  },
  {
    id: 3,
    title: "Fake Tech Support Pop-up",
    description: "A pop-up appears claiming your computer is infected and provides a phone number for 'tech support'.",
    context: "While browsing the internet",
    suspiciousElements: [
      "Unexpected pop-up with alarming message",
      "Phone number provided for 'support'",
      "Pressure to act immediately",
      "Claims to be from well-known companies like Microsoft"
    ],
    safeAlternative: "Close the browser tab and run a scan with your legitimate antivirus software",
    explanation: "This is a tech support scam designed to trick you into paying for unnecessary services or giving remote access to your computer.",
    lessons: [
      "Legitimate companies don't use pop-ups for tech support",
      "Never give remote access to unknown 'tech support'",
      "Use your existing antivirus software",
      "Report tech support scams to authorities"
    ]
  }
];

export const safeBrowsingQuestions: SafeBrowsingQuestion[] = [
  {
    id: 1,
    question: "What should you do if you see a website with HTTP instead of HTTPS when entering sensitive information?",
    options: [
      "Continue, as HTTP is faster than HTTPS",
      "Look for other security indicators",
      "Stop and find a secure alternative",
      "Use it only if the site looks legitimate"
    ],
    correctAnswer: 2,
    explanation: "HTTP doesn't encrypt your data, making it vulnerable to interception. Always use HTTPS for sensitive activities.",
    tips: [
      "Look for the padlock icon in your browser",
      "Check that the URL starts with https://",
      "Avoid entering passwords or credit card info on HTTP sites",
      "Use browser extensions that force HTTPS"
    ],
    difficulty: 'beginner'
  },
  {
    id: 2,
    question: "Which of the following is the safest way to download software?",
    options: [
      "From a friend's USB drive",
      "From the official company website",
      "From a third-party download site",
      "From a torrent or P2P network"
    ],
    correctAnswer: 1,
    explanation: "Official websites are the most reliable source for software downloads, reducing the risk of malware.",
    tips: [
      "Always verify you're on the official website",
      "Check for HTTPS and proper SSL certificates",
      "Read reviews and check the company's reputation",
      "Scan downloads with antivirus software"
    ],
    difficulty: 'beginner'
  },
  {
    id: 3,
    question: "What is the best practice when using public Wi-Fi?",
    options: [
      "Access all your accounts as usual",
      "Use a VPN for all activities",
      "Only visit HTTPS websites",
      "Avoid sensitive activities entirely"
    ],
    correctAnswer: 3,
    explanation: "The safest approach is to avoid accessing sensitive accounts or information when on public Wi-Fi networks.",
    tips: [
      "Use VPN if you must access sensitive information",
      "Stick to browsing non-sensitive content",
      "Ensure any websites use HTTPS",
      "Consider using your phone's hotspot instead"
    ],
    difficulty: 'beginner'
  },
  {
    id: 4,
    question: "How can you verify if a website is legitimate?",
    options: [
      "Check if it has a professional design",
      "Look for contact information",
      "Verify the URL matches the official site",
      "All of the above"
    ],
    correctAnswer: 3,
    explanation: "Professional design can be faked, but checking the URL and contact information helps verify legitimacy.",
    tips: [
      "Double-check the spelling of the domain name",
      "Look for HTTPS and SSL certificates",
      "Verify contact information is legitimate",
      "Use bookmarks for frequently visited sites"
    ],
    difficulty: 'intermediate'
  }
];

export const safeBrowsingChecklist = [
  {
    category: "Before Clicking",
    items: [
      "Check the URL for spelling errors",
      "Look for HTTPS in the address bar",
      "Verify the website is legitimate",
      "Hover over links to see destination",
      "Be suspicious of urgent requests"
    ]
  },
  {
    category: "While Browsing",
    items: [
      "Use ad blockers to prevent malicious ads",
      "Avoid clicking on pop-ups",
      "Don't download unexpected files",
      "Be cautious with personal information",
      "Monitor for unusual browser behavior"
    ]
  },
  {
    category: "After Visiting Sites",
    items: [
      "Run antivirus scans regularly",
      "Monitor accounts for suspicious activity",
      "Clear browser cache and cookies",
      "Report suspicious websites",
      "Update browser and security software"
    ]
  }
];

export const redFlagsToWatchFor = [
  "URLs with misspelled domain names",
  "Websites asking for unnecessary personal information",
  "Pop-ups claiming your computer is infected",
  "Urgent messages requiring immediate action",
  "Too-good-to-be-true offers or deals",
  "Poor grammar and spelling on professional sites",
  "Requests to download software to 'fix' problems",
  "Websites without HTTPS for sensitive activities",
  "Unexpected redirects to unfamiliar sites",
  "Pressure to act quickly without thinking"
];
export interface MobileSecurityThreat {
  id: number;
  title: string;
  description: string;
  attackVector: string;
  symptoms: string[];
  prevention: string[];
  impact: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface MobileSecurityScenario {
  id: number;
  title: string;
  description: string;
  deviceType: string;
  threatType: string;
  userAction: string;
  consequences: string[];
  correctResponse: string;
  explanation: string;
}

export interface MobileSecurityQuestion {
  id: number;
  scenario: MobileSecurityScenario;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  tips: string[];
}

export const mobileSecurityThreats: MobileSecurityThreat[] = [
  {
    id: 1,
    title: "Malicious Apps",
    description: "Apps that appear legitimate but contain malware or steal personal information.",
    attackVector: "App stores, third-party downloads, malicious links",
    symptoms: [
      "Increased battery drain",
      "Unusual data usage",
      "Unexpected pop-ups",
      "Slow device performance",
      "Unknown charges on bill"
    ],
    prevention: [
      "Download apps only from official app stores",
      "Check app permissions before installing",
      "Read reviews and check developer reputation",
      "Keep device OS updated",
      "Use mobile security software"
    ],
    impact: "Data theft, financial loss, device compromise, privacy violations",
    difficulty: 'beginner'
  },
  {
    id: 2,
    title: "Public Wi-Fi Attacks",
    description: "Attackers intercept data transmitted over unsecured public wireless networks.",
    attackVector: "Coffee shops, airports, hotels, public hotspots",
    symptoms: [
      "Slow internet connection",
      "Unusual network behavior",
      "Unexpected redirects",
      "Login failures",
      "Suspicious account activity"
    ],
    prevention: [
      "Use VPN when connecting to public Wi-Fi",
      "Avoid accessing sensitive accounts on public networks",
      "Enable firewall and security software",
      "Turn off automatic Wi-Fi connections",
      "Use cellular data for sensitive transactions"
    ],
    impact: "Account compromise, data theft, financial fraud, identity theft",
    difficulty: 'intermediate'
  },
  {
    id: 3,
    title: "Physical Device Theft",
    description: "Unauthorized access to personal data when a mobile device is lost or stolen.",
    attackVector: "Lost devices, stolen phones, unattended devices",
    symptoms: [
      "Device goes missing",
      "Unusual login attempts",
      "Changed account settings",
      "Unknown app installations",
      "Data deletion or modification"
    ],
    prevention: [
      "Use strong device passwords or biometric locks",
      "Enable remote tracking and wiping",
      "Encrypt sensitive data",
      "Avoid storing sensitive info on device",
      "Use device insurance and tracking apps"
    ],
    impact: "Complete data exposure, financial theft, identity fraud, reputation damage",
    difficulty: 'beginner'
  },
  {
    id: 4,
    title: "SMS Phishing (Smishing)",
    description: "Fraudulent text messages designed to steal personal information or install malware.",
    attackVector: "Text messages, SMS, MMS, messaging apps",
    symptoms: [
      "Suspicious text messages",
      "Urgent requests for information",
      "Links to unknown websites",
      "Requests for payment or credentials",
      "Messages from unknown numbers"
    ],
    prevention: [
      "Don't click links in suspicious texts",
      "Verify sender identity independently",
      "Report spam messages",
      "Use spam filtering apps",
      "Educate about common smishing tactics"
    ],
    impact: "Financial fraud, identity theft, malware infection, account compromise",
    difficulty: 'beginner'
  }
];

export const mobileSecurityScenarios: MobileSecurityScenario[] = [
  {
    id: 1,
    title: "Suspicious App Request",
    description: "You receive a notification about a great new app that can save you money on shopping.",
    deviceType: "Smartphone",
    threatType: "Malicious App",
    userAction: "Downloads the app from a third-party website",
    consequences: [
      "App requests excessive permissions",
      "Device performance degrades",
      "Personal data is collected",
      "Financial information is compromised"
    ],
    correctResponse: "Only download apps from official app stores and check reviews",
    explanation: "Third-party app stores often contain malicious apps. Official stores have security measures to detect malware."
  },
  {
    id: 2,
    title: "Public Wi-Fi Dilemma",
    description: "You're at the airport and need to check your bank account while waiting for your flight.",
    deviceType: "Tablet",
    threatType: "Public Wi-Fi Attack",
    userAction: "Connects to free airport Wi-Fi and accesses banking app",
    consequences: [
      "Connection is intercepted",
      "Login credentials are stolen",
      "Bank account is compromised",
      "Financial fraud occurs"
    ],
    correctResponse: "Use VPN or wait until you have secure connection",
    explanation: "Public Wi-Fi is often unsecured. Use VPN encryption or avoid sensitive transactions on public networks."
  },
  {
    id: 3,
    title: "Lost Phone Panic",
    description: "You realize your phone is missing after leaving it unattended at a restaurant.",
    deviceType: "Smartphone",
    threatType: "Physical Theft",
    userAction: "Panics and doesn't know what to do",
    consequences: [
      "Personal photos and messages exposed",
      "Banking apps accessible",
      "Social media accounts compromised",
      "Location tracking reveals personal patterns"
    ],
    correctResponse: "Use remote tracking and lock the device immediately",
    explanation: "Act quickly to secure your device. Most phones have built-in tracking and remote lock features."
  }
];

export const mobileSecurityQuestions: MobileSecurityQuestion[] = [
  {
    id: 1,
    scenario: mobileSecurityScenarios[0],
    question: "What should you do if an app requests access to your contacts, location, and camera?",
    options: [
      "Grant all permissions to make the app work properly",
      "Deny all permissions and uninstall the app",
      "Review why the app needs each permission",
      "Only grant permissions for features you'll use"
    ],
    correctAnswer: 2,
    explanation: "Always review app permissions. If an app requests unnecessary permissions, it could be malicious.",
    tips: [
      "Only grant permissions that make sense for the app's function",
      "Regularly review and revoke unnecessary permissions",
      "Use privacy-focused alternatives when possible",
      "Check app store ratings and reviews"
    ]
  },
  {
    id: 2,
    scenario: mobileSecurityScenarios[1],
    question: "What is the safest way to access sensitive information on mobile devices?",
    options: [
      "Use any available Wi-Fi network",
      "Always use cellular data",
      "Use VPN on any network",
      "Avoid accessing sensitive information on mobile"
    ],
    correctAnswer: 2,
    explanation: "VPN encrypts your connection, protecting data from interception on any network.",
    tips: [
      "Use VPN for all sensitive transactions",
      "Enable automatic VPN connection",
      "Choose reputable VPN providers",
      "Keep VPN software updated"
    ]
  }
];

export const mobileSecurityBestPractices = [
  {
    category: "Device Security",
    practices: [
      "Use strong passcodes or biometric authentication",
      "Enable automatic screen lock",
      "Keep operating system updated",
      "Install security software",
      "Use encrypted messaging apps"
    ]
  },
  {
    category: "App Security",
    practices: [
      "Download from official app stores only",
      "Review app permissions carefully",
      "Read user reviews and ratings",
      "Keep apps updated",
      "Remove unused apps regularly"
    ]
  },
  {
    category: "Network Security",
    practices: [
      "Use VPN on public networks",
      "Avoid public Wi-Fi for sensitive tasks",
      "Enable firewall protection",
      "Use secure messaging apps",
      "Disable automatic Wi-Fi connections"
    ]
  },
  {
    category: "Data Protection",
    practices: [
      "Enable device encryption",
      "Use cloud backup services",
      "Regularly backup important data",
      "Use strong, unique passwords",
      "Enable two-factor authentication"
    ]
  }
];

export const mobileSecurityChecklist = [
  {
    category: "Daily Security",
    items: [
      "Lock device when not in use",
      "Use strong passcode or biometrics",
      "Keep device updated",
      "Review app permissions monthly",
      "Monitor data usage for anomalies"
    ]
  },
  {
    category: "Public Use",
    items: [
      "Use VPN on public Wi-Fi",
      "Avoid sensitive transactions in public",
      "Keep device in sight at all times",
      "Use privacy screen protectors",
      "Enable remote tracking and wiping"
    ]
  },
  {
    category: "App Management",
    items: [
      "Download from official stores",
      "Check app permissions",
      "Read reviews before installing",
      "Remove unused apps",
      "Keep apps updated"
    ]
  }
];
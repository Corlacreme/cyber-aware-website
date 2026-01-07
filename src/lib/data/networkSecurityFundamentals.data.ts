export interface NetworkSecurityConcept {
  id: number;
  title: string;
  description: string;
  importance: string;
  examples: string[];
  bestPractices: string[];
  commonMistakes: string[];
}

export interface NetworkSecurityQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  tips: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface NetworkScenario {
  id: number;
  title: string;
  description: string;
  networkDiagram: string;
  vulnerabilities: string[];
  questions: NetworkSecurityQuestion[];
  recommendations: string[];
}

export const networkSecurityConcepts: NetworkSecurityConcept[] = [
  {
    id: 1,
    title: "Firewall Protection",
    description: "A firewall acts as a barrier between your computer and the internet, controlling incoming and outgoing network traffic.",
    importance: "Essential for blocking unauthorized access while allowing legitimate communication",
    examples: [
      "Windows Firewall",
      "Router firewalls",
      "Hardware firewalls for businesses",
      "Software firewalls on individual devices"
    ],
    bestPractices: [
      "Keep firewall enabled at all times",
      "Configure rules to block unnecessary ports",
      "Regularly update firewall software",
      "Monitor firewall logs for suspicious activity"
    ],
    commonMistakes: [
      "Disabling firewall for convenience",
      "Using default firewall settings without customization",
      "Not updating firewall software",
      "Ignoring firewall alerts and logs"
    ]
  },
  {
    id: 2,
    title: "Wi-Fi Security",
    description: "Securing your wireless network prevents unauthorized access to your internet connection and devices.",
    importance: "Prevents neighbors and hackers from using your internet and accessing your devices",
    examples: [
      "WPA3 encryption",
      "Strong Wi-Fi passwords",
      "Hiding SSID broadcast",
      "MAC address filtering"
    ],
    bestPractices: [
      "Use WPA3 or WPA2 encryption",
      "Create strong, unique Wi-Fi passwords",
      "Change default router login credentials",
      "Regularly update router firmware"
    ],
    commonMistakes: [
      "Using WEP encryption (outdated and insecure)",
      "Keeping default router passwords",
      "Using simple Wi-Fi passwords",
      "Not updating router firmware"
    ]
  },
  {
    id: 3,
    title: "VPN Usage",
    description: "A Virtual Private Network encrypts your internet connection and hides your online activities.",
    importance: "Protects privacy and security, especially on public Wi-Fi networks",
    examples: [
      "Home VPN for privacy",
      "Business VPN for remote work",
      "Public Wi-Fi protection",
      "Bypassing geo-restrictions"
    ],
    bestPractices: [
      "Use VPN on public Wi-Fi networks",
      "Choose reputable VPN providers",
      "Enable VPN when accessing sensitive information",
      "Understand VPN limitations and capabilities"
    ],
    commonMistakes: [
      "Using free VPNs with questionable security",
      "Not using VPN on public networks",
      "Trusting all VPN providers without research",
      "Assuming VPN makes you completely anonymous"
    ]
  },
  {
    id: 4,
    title: "Network Monitoring",
    description: "Monitoring network traffic helps detect unusual activity and potential security breaches.",
    importance: "Early detection of security threats and performance issues",
    examples: [
      "Traffic analysis tools",
      "Intrusion detection systems",
      "Bandwidth monitoring",
      "Device connection alerts"
    ],
    bestPractices: [
      "Monitor unusual spikes in network usage",
      "Check for unknown devices on your network",
      "Set up alerts for suspicious activity",
      "Regularly review network logs"
    ],
    commonMistakes: [
      "Never checking network activity",
      "Ignoring unusual network behavior",
      "Not investigating unknown devices",
      "Disabling monitoring tools for performance"
    ]
  }
];

export const networkSecurityQuestions: NetworkSecurityQuestion[] = [
  {
    id: 1,
    question: "What is the primary purpose of a firewall?",
    options: [
      "To speed up your internet connection",
      "To block unauthorized access while allowing legitimate traffic",
      "To encrypt all your internet traffic",
      "To hide your IP address"
    ],
    correctAnswer: 1,
    explanation: "Firewalls control network traffic by allowing legitimate communication while blocking unauthorized access attempts.",
    tips: [
      "Keep your firewall enabled at all times",
      "Configure appropriate rules for your needs",
      "Regularly update firewall software",
      "Monitor firewall logs for security events"
    ],
    difficulty: 'beginner'
  },
  {
    id: 2,
    question: "Which Wi-Fi encryption method is currently the most secure?",
    options: [
      "WEP",
      "WPA",
      "WPA2",
      "WPA3"
    ],
    correctAnswer: 3,
    explanation: "WPA3 is the latest and most secure Wi-Fi encryption standard, offering better protection than WPA2.",
    tips: [
      "Use WPA3 if your devices support it",
      "Use WPA2 as a minimum requirement",
      "Avoid WEP and WPA as they are outdated",
      "Regularly update router firmware for latest security"
    ],
    difficulty: 'beginner'
  },
  {
    id: 3,
    question: "When should you use a VPN?",
    options: [
      "Only when accessing banking websites",
      "When using public Wi-Fi networks",
      "Only for streaming geo-blocked content",
      "When your internet is slow"
    ],
    correctAnswer: 1,
    explanation: "VPN is most important on public Wi-Fi networks where your connection could be intercepted by attackers.",
    tips: [
      "Always use VPN on public Wi-Fi",
      "Consider VPN for sensitive activities",
      "Choose reputable VPN providers",
      "Understand VPN limitations"
    ],
    difficulty: 'beginner'
  },
  {
    id: 4,
    question: "What should you do if you see an unknown device connected to your network?",
    options: [
      "Ignore it, it might be a temporary connection",
      "Immediately disconnect all your devices",
      "Investigate and remove the unknown device",
      "Change your Wi-Fi password and monitor"
    ],
    correctAnswer: 2,
    explanation: "Unknown devices on your network could indicate unauthorized access and should be investigated immediately.",
    tips: [
      "Regularly check connected devices",
      "Use network monitoring tools",
      "Change Wi-Fi password if unauthorized access is detected",
      "Consider MAC address filtering for additional security"
    ],
    difficulty: 'intermediate'
  }
];

export const networkScenarios: NetworkScenario[] = [
  {
    id: 1,
    title: "Home Network Security",
    description: "Analyze this typical home network setup for security vulnerabilities.",
    networkDiagram: `
Internet → Router → [Laptop, Phone, Smart TV, Gaming Console]
                ↓
             Guest Network
    `,
    vulnerabilities: [
      "Default router password",
      "No network segmentation",
      "Guest network not properly isolated",
      "IoT devices on main network"
    ],
    questions: [
      {
        id: 1,
        question: "What is the most critical security issue in this setup?",
        options: [
          "Router firmware is outdated",
          "No antivirus on devices",
          "Default admin credentials on router",
          "Weak Wi-Fi password"
        ],
        correctAnswer: 2,
        explanation: "Default router credentials are the most common attack vector for home networks.",
        tips: [
          "Change default router login credentials",
          "Use strong, unique passwords",
          "Regularly update router firmware",
          "Enable WPA3 encryption"
        ],
        difficulty: 'beginner'
      }
    ],
    recommendations: [
      "Change default router login credentials",
      "Enable WPA3 encryption",
      "Regularly update router firmware",
      "Use strong, unique Wi-Fi passwords",
      "Consider network segmentation for IoT devices"
    ]
  }
];

export const networkSecurityChecklist = [
  {
    category: "Router Security",
    items: [
      "Changed default admin password",
      "Updated router firmware",
      "Enabled WPA3/WPA2 encryption",
      "Changed default SSID",
      "Disabled WPS (Wi-Fi Protected Setup)"
    ]
  },
  {
    category: "Network Monitoring",
    items: [
      "Regularly check connected devices",
      "Monitor unusual network activity",
      "Set up network usage alerts",
      "Review router logs periodically",
      "Use network monitoring tools"
    ]
  },
  {
    category: "VPN Usage",
    items: [
      "Use VPN on public Wi-Fi",
      "Choose reputable VPN provider",
      "Enable VPN for sensitive activities",
      "Understand VPN limitations",
      "Keep VPN software updated"
    ]
  }
];
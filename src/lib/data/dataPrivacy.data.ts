export interface DataPrivacyScenario {
  id: number;
  title: string;
  description: string;
  context: string;
  dataTypesInvolved: string[];
  privacyRisks: string[];
  bestPractices: string[];
  legalCompliance: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface DataPrivacyQuestion {
  id: number;
  scenario: DataPrivacyScenario;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  tips: string[];
}

export const dataPrivacyScenarios: DataPrivacyScenario[] = [
  {
    id: 1,
    title: "Social Media Oversharing",
    description: "A user frequently posts personal information on social media including family photos, vacation plans, and work details.",
    context: "Personal social media usage",
    dataTypesInvolved: ["Personal photos", "Location data", "Employment information", "Family details"],
    privacyRisks: [
      "Identity theft through personal information gathering",
      "Physical security risks from location sharing",
      "Social engineering attacks using personal details",
      "Employment risks from inappropriate content"
    ],
    bestPractices: [
      "Review privacy settings on all social platforms",
      "Limit personal information sharing",
      "Use location services carefully",
      "Think before posting anything online"
    ],
    legalCompliance: ["GDPR", "CCPA", "Children's Online Privacy Protection Act"],
    difficulty: 'beginner'
  },
  {
    id: 2,
    title: "Public Wi-Fi Data Exposure",
    description: "An employee accesses company email and customer data while working from a coffee shop using public Wi-Fi.",
    context: "Remote work on public networks",
    dataTypesInvolved: ["Corporate email", "Customer data", "Login credentials", "Business documents"],
    privacyRisks: [
      "Man-in-the-middle attacks",
      "Credential theft",
      "Corporate data breach",
      "Compliance violations"
    ],
    bestPractices: [
      "Use VPN for all public Wi-Fi connections",
      "Avoid accessing sensitive data on public networks",
      "Enable two-factor authentication",
      "Use encrypted connections only"
    ],
    legalCompliance: ["HIPAA", "PCI DSS", "SOX", "Industry-specific regulations"],
    difficulty: 'intermediate'
  },
  {
    id: 3,
    title: "Cloud Storage Misconfiguration",
    description: "A company stores sensitive customer data in cloud storage with improper access controls and encryption settings.",
    context: "Business cloud storage management",
    dataTypesInvolved: ["Customer PII", "Financial records", "Health information", "Business secrets"],
    privacyRisks: [
      "Unauthorized data access",
      "Regulatory fines and penalties",
      "Reputation damage",
      "Legal liability"
    ],
    bestPractices: [
      "Implement proper access controls",
      "Enable encryption at rest and in transit",
      "Regular security audits",
      "Employee training on data handling"
    ],
    legalCompliance: ["GDPR", "HIPAA", "PCI DSS", "State privacy laws"],
    difficulty: 'advanced'
  }
];

export const dataPrivacyQuestions: DataPrivacyQuestion[] = [
  {
    id: 1,
    scenario: dataPrivacyScenarios[0],
    question: "What is the most significant privacy risk of oversharing on social media?",
    options: [
      "Missing out on social events",
      "Identity theft and social engineering",
      "Getting too many friend requests",
      "Having your posts go viral"
    ],
    correctAnswer: 1,
    explanation: "Oversharing personal information makes it easier for criminals to steal your identity or use the information in social engineering attacks.",
    tips: [
      "Limit personal information in public posts",
      "Use privacy settings to control who sees your content",
      "Think twice before sharing location or travel plans",
      "Regularly review and clean up old posts"
    ]
  },
  {
    id: 2,
    scenario: dataPrivacyScenarios[1],
    question: "What is the safest way to access company data on public Wi-Fi?",
    options: [
      "Use the public network directly",
      "Use a VPN connection",
      "Turn off antivirus software",
      "Access only non-sensitive websites"
    ],
    correctAnswer: 1,
    explanation: "A VPN encrypts your internet connection, protecting your data from interception on public networks.",
    tips: [
      "Always use VPN on public Wi-Fi",
      "Avoid accessing sensitive data when possible",
      "Use cellular data instead of public Wi-Fi",
      "Keep software updated for security patches"
    ]
  }
];

export const privacyBestPractices = [
  {
    category: "Personal Data Protection",
    practices: [
      "Use strong, unique passwords for all accounts",
      "Enable two-factor authentication",
      "Regularly review app permissions",
      "Limit data sharing with third parties",
      "Use privacy-focused browsers and search engines"
    ]
  },
  {
    category: "Corporate Data Handling",
    practices: [
      "Implement data classification systems",
      "Train employees on data privacy",
      "Use encryption for sensitive data",
      "Regular privacy impact assessments",
      "Establish clear data retention policies"
    ]
  },
  {
    category: "Legal Compliance",
    practices: [
      "Understand applicable privacy laws",
      "Implement consent management systems",
      "Provide data subject rights mechanisms",
      "Maintain data processing records",
      "Conduct regular compliance audits"
    ]
  }
];

export const dataPrivacyChecklist = [
  {
    category: "Personal Privacy",
    items: [
      "Review social media privacy settings monthly",
      "Use strong, unique passwords for all accounts",
      "Enable two-factor authentication",
      "Limit personal information online",
      "Use privacy-focused tools and services"
    ]
  },
  {
    category: "Work Privacy",
    items: [
      "Use VPN on public networks",
      "Follow company data handling policies",
      "Report suspicious privacy incidents",
      "Complete privacy training regularly",
      "Secure devices with encryption"
    ]
  },
  {
    category: "Data Rights",
    items: [
      "Know your data rights under applicable laws",
      "Exercise your right to access personal data",
      "Request data deletion when appropriate",
      "Opt out of data collection when possible",
      "Report privacy violations to authorities"
    ]
  }
];

export default dataPrivacyScenarios;
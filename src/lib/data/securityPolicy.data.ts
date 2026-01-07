export interface SecurityPolicy {
  id: number;
  title: string;
  category: string;
  purpose: string;
  scope: string[];
  responsibilities: string[];
  requirements: string[];
  enforcement: string[];
  reviewFrequency: string;
}

export interface PolicyScenario {
  id: number;
  title: string;
  description: string;
  policyType: string;
  violation: string;
  impact: string[];
  correctAction: string;
  explanation: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface PolicyQuestion {
  id: number;
  scenario: PolicyScenario;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  tips: string[];
}

export const securityPolicies: SecurityPolicy[] = [
  {
    id: 1,
    title: "Acceptable Use Policy",
    category: "User Behavior",
    purpose: "Defines appropriate and inappropriate use of organizational IT resources",
    scope: ["All employees", "Contractors", "Third-party users", "All IT systems and networks"],
    responsibilities: [
      "Users must comply with policy requirements",
      "Managers must enforce policy with their teams",
      "IT department must implement technical controls",
      "Security team must monitor compliance"
    ],
    requirements: [
      "Use IT resources only for business purposes",
      "Protect sensitive information",
      "Report security incidents immediately",
      "Follow approved software installation procedures"
    ],
    enforcement: [
      "Monitoring of system usage",
      "Regular compliance audits",
      "Disciplinary action for violations",
      "System access restrictions"
    ],
    reviewFrequency: "Annually"
  },
  {
    id: 2,
    title: "Password Policy",
    category: "Access Control",
    purpose: "Establishes requirements for creating and managing strong passwords",
    scope: ["All user accounts", "System administrator accounts", "Service accounts", "Remote access"],
    responsibilities: [
      "Users must create strong, unique passwords",
      "IT must enforce password complexity requirements",
      "Security team must monitor for weak passwords",
      "Management must support policy enforcement"
    ],
    requirements: [
      "Minimum 12 character length",
      "Include uppercase, lowercase, numbers, and symbols",
      "Change passwords every 90 days",
      "Do not reuse passwords across systems",
      "Enable multi-factor authentication"
    ],
    enforcement: [
      "Technical enforcement through system controls",
      "Regular password audits",
      "User training and awareness",
      "Disciplinary action for non-compliance"
    ],
    reviewFrequency: "Annually"
  },
  {
    id: 3,
    title: "Data Classification Policy",
    category: "Information Protection",
    purpose: "Establishes classification levels and handling requirements for organizational data",
    scope: ["All organizational data", "Electronic and physical formats", "Internal and external sharing"],
    responsibilities: [
      "Data owners must classify their data appropriately",
      "Users must handle data according to its classification",
      "IT must implement appropriate technical controls",
      "Management must ensure policy compliance"
    ],
    requirements: [
      "Classify data as Public, Internal, Confidential, or Restricted",
      "Apply appropriate security controls based on classification",
      "Document data handling procedures",
      "Train users on data classification requirements"
    ],
    enforcement: [
      "Regular data classification audits",
      "Technical controls based on classification",
      "User access reviews",
      "Incident response for data breaches"
    ],
    reviewFrequency: "Annually"
  },
  {
    id: 4,
    title: "Remote Work Security Policy",
    category: "Work Environment",
    purpose: "Ensures security when employees work remotely or from alternative locations",
    scope: ["Remote workers", "Mobile employees", "Home offices", "Public workspaces"],
    responsibilities: [
      "Employees must secure their remote work environment",
      "IT must provide secure remote access solutions",
      "Managers must ensure team compliance",
      "Security team must monitor remote access"
    ],
    requirements: [
      "Use VPN for all remote connections",
      "Secure home Wi-Fi networks",
      "Do not discuss work in public areas",
      "Lock screens when away from devices",
      "Report lost or stolen equipment immediately"
    ],
    enforcement: [
      "VPN connection monitoring",
      "Remote device security checks",
      "User training and awareness",
      "Incident reporting and investigation"
    ],
    reviewFrequency: "Annually"
  },
  {
    id: 5,
    title: "Incident Response Policy",
    category: "Security Management",
    purpose: "Defines procedures for responding to security incidents effectively",
    scope: ["All security incidents", "All organizational units", "Internal and external reporting"],
    responsibilities: [
      "All employees must report suspected incidents",
      "Incident response team must investigate",
      "Management must support response efforts",
      "Legal must be consulted for serious incidents"
    ],
    requirements: [
      "Report incidents immediately",
      "Preserve evidence and do not modify systems",
      "Follow established response procedures",
      "Document all actions taken",
      "Participate in post-incident reviews"
    ],
    enforcement: [
      "Incident reporting monitoring",
      "Response procedure compliance checks",
      "Training and awareness programs",
      "Disciplinary action for non-reporting"
    ],
    reviewFrequency: "Semi-annually"
  }
];

export const policyScenarios: PolicyScenario[] = [
  {
    id: 1,
    title: "Personal Use of Work Computer",
    description: "An employee uses their work computer to download movies and play online games during lunch breaks.",
    policyType: "Acceptable Use Policy",
    violation: "Using company resources for personal entertainment",
    impact: [
      "Reduced system performance",
      "Potential malware infection",
      "Bandwidth consumption",
      "Policy violation consequences"
    ],
    correctAction: "Use personal devices for entertainment and report any performance issues to IT",
    explanation: "Company resources should be used for business purposes only. Personal use can introduce security risks and affect work performance.",
    difficulty: 'beginner'
  },
  {
    id: 2,
    title: "Password Sharing",
    description: "A team member shares their login credentials with a colleague to help complete a urgent task.",
    policyType: "Password Policy",
    violation: "Sharing passwords violates security policy",
    impact: [
      "Account compromise risk",
      "Audit trail integrity loss",
      "Shared responsibility issues",
      "Potential security breach"
    ],
    correctAction: "Use proper access request procedures or temporary access grants through IT",
    explanation: "Each user account should be used only by its assigned owner to maintain accountability and security.",
    difficulty: 'beginner'
  },
  {
    id: 3,
    title: "Unsecured Sensitive Documents",
    description: "An employee leaves confidential client files on their desk overnight in an unlocked office.",
    policyType: "Data Classification Policy",
    violation: "Improper handling of confidential information",
    impact: [
      "Data exposure risk",
      "Regulatory compliance violation",
      "Client trust loss",
      "Potential legal consequences"
    ],
    correctAction: "Store confidential documents in locked cabinets and follow data handling procedures",
    explanation: "Confidential data requires appropriate physical and digital security controls to prevent unauthorized access.",
    difficulty: 'intermediate'
  },
  {
    id: 4,
    title: "Public Wi-Fi Work",
    description: "An employee accesses company email and customer data using free Wi-Fi at a coffee shop without VPN.",
    policyType: "Remote Work Security Policy",
    violation: "Not using secure connection for remote work",
    impact: [
      "Data interception risk",
      "Account compromise",
      "Network security breach",
      "Policy violation"
    ],
    correctAction: "Use VPN connection or avoid accessing sensitive data on public networks",
    explanation: "Public Wi-Fi networks are often unsecured and can be monitored by attackers. VPN encryption protects data transmission.",
    difficulty: 'beginner'
  },
  {
    id: 5,
    title: "Ignoring Security Alert",
    description: "An employee receives a malware warning from antivirus software but ignores it to continue working.",
    policyType: "Incident Response Policy",
    violation: "Not reporting potential security incidents",
    impact: [
      "Malware spread risk",
      "System compromise",
      "Data loss potential",
      "Delayed incident response"
    ],
    correctAction: "Report the alert to IT immediately and follow their instructions",
    explanation: "All security alerts should be reported immediately. Early detection and response prevent larger security incidents.",
    difficulty: 'beginner'
  }
];

export const policyQuestions: PolicyQuestion[] = [
  {
    id: 1,
    scenario: policyScenarios[0],
    question: "What should you do if you need to use company resources for personal tasks?",
    options: [
      "Use them during breaks when no one is watching",
      "Ask your manager for permission first",
      "Use your personal devices instead",
      "It's fine as long as you don't download anything"
    ],
    correctAnswer: 2,
    explanation: "Company resources should be used for business purposes. Use personal devices for personal tasks to avoid policy violations.",
    tips: [
      "Review acceptable use policy regularly",
      "Use personal devices for personal activities",
      "Report any policy violations you observe",
      "Ask IT for clarification when unsure"
    ]
  },
  {
    id: 2,
    scenario: policyScenarios[1],
    question: "What is the best way to help a colleague who needs access to a system you have access to?",
    options: [
      "Share your login credentials with them",
      "Let them use your computer while you're away",
      "Report the situation to your manager",
      "Help them submit a proper access request"
    ],
    correctAnswer: 3,
    explanation: "Proper access should be granted through official channels. Sharing credentials violates security policies and creates accountability issues.",
    tips: [
      "Never share passwords or credentials",
      "Use proper access request procedures",
      "Report urgent access needs to management",
      "Document any temporary access arrangements"
    ]
  },
  {
    id: 3,
    scenario: policyScenarios[2],
    question: "How should confidential documents be stored when not in use?",
    options: [
      "On your desk for easy access",
      "In an unlocked drawer",
      "In a locked cabinet or safe",
      "Left with a trusted colleague"
    ],
    correctAnswer: 2,
    explanation: "Confidential documents require physical security controls. Locked storage prevents unauthorized access and maintains data confidentiality.",
    tips: [
      "Follow data classification guidelines",
      "Use appropriate storage for each classification level",
      "Lock documents when leaving workspace",
      "Shred documents when no longer needed"
    ]
  }
];

export const policyBestPractices = [
  {
    category: "Policy Awareness",
    practices: [
      "Read and understand all applicable policies",
      "Ask questions when policies are unclear",
      "Stay updated on policy changes",
      "Participate in policy training sessions",
      "Report policy violations appropriately"
    ]
  },
  {
    category: "Policy Compliance",
    practices: [
      "Follow policies consistently",
      "Document compliance activities",
      "Use approved tools and procedures",
      "Report policy violations",
      "Participate in compliance audits"
    ]
  },
  {
    category: "Policy Improvement",
    practices: [
      "Provide feedback on policy effectiveness",
      "Suggest improvements based on experience",
      "Participate in policy review processes",
      "Stay informed about industry best practices",
      "Support policy enforcement efforts"
    ]
  }
];

export const policyChecklist = [
  {
    category: "Daily Policy Compliance",
    items: [
      "Review applicable policies regularly",
      "Follow security procedures consistently",
      "Report suspicious activities immediately",
      "Use approved software and tools",
      "Secure sensitive information appropriately"
    ]
  },
  {
    category: "Policy Violation Response",
    items: [
      "Report violations to appropriate channels",
      "Document incident details",
      "Cooperate with investigations",
      "Participate in corrective actions",
      "Learn from policy violations"
    ]
  },
  {
    category: "Policy Feedback",
    items: [
      "Provide constructive feedback",
      "Suggest practical improvements",
      "Participate in policy reviews",
      "Share industry best practices",
      "Support policy communication efforts"
    ]
  }
];
export interface RiskFactor {
  id: number;
  name: string;
  category: string;
  likelihood: 'low' | 'medium' | 'high';
  impact: 'low' | 'medium' | 'high';
  riskScore: number;
  description: string;
  mitigationStrategies: string[];
  monitoringRequirements: string[];
}

export interface RiskScenario {
  id: number;
  title: string;
  description: string;
  riskFactors: string[];
  threatSource: string;
  vulnerability: string;
  potentialImpact: string[];
  likelihoodAssessment: string;
  mitigationPlan: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface RiskAssessmentQuestion {
  id: number;
  scenario: RiskScenario;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  tips: string[];
}

export const riskFactors: RiskFactor[] = [
  {
    id: 1,
    name: "Phishing Attacks",
    category: "Social Engineering",
    likelihood: 'high',
    impact: 'high',
    riskScore: 9,
    description: "Email-based attacks attempting to steal credentials or install malware",
    mitigationStrategies: [
      "Employee security awareness training",
      "Email filtering and anti-phishing tools",
      "Multi-factor authentication",
      "Incident reporting procedures"
    ],
    monitoringRequirements: [
      "Phishing simulation results",
      "Security awareness metrics",
      "Incident reports",
      "Email security logs"
    ]
  },
  {
    id: 2,
    name: "Ransomware",
    category: "Malware",
    likelihood: 'medium',
    impact: 'high',
    riskScore: 6,
    description: "Malicious software that encrypts data and demands payment for decryption",
    mitigationStrategies: [
      "Regular data backups",
      "Endpoint protection",
      "Network segmentation",
      "Patch management"
    ],
    monitoringRequirements: [
      "Backup verification logs",
      "Endpoint security alerts",
      "Network traffic analysis",
      "Vulnerability scan results"
    ]
  },
  {
    id: 3,
    name: "Insider Threats",
    category: "Human Factors",
    likelihood: 'medium',
    impact: 'high',
    riskScore: 6,
    description: "Malicious or negligent actions by employees, contractors, or partners",
    mitigationStrategies: [
      "Access control and monitoring",
      "User behavior analytics",
      "Background checks",
      "Security awareness training"
    ],
    monitoringRequirements: [
      "Access logs and audit trails",
      "User activity monitoring",
      "Anomaly detection alerts",
      "Incident investigation reports"
    ]
  },
  {
    id: 4,
    name: "Third-Party Risk",
    category: "Supply Chain",
    likelihood: 'medium',
    impact: 'medium',
    riskScore: 4,
    description: "Security risks introduced through vendors, suppliers, or partners",
    mitigationStrategies: [
      "Vendor security assessments",
      "Contract security requirements",
      "Third-party monitoring",
      "Incident response coordination"
    ],
    monitoringRequirements: [
      "Vendor security questionnaires",
      "Third-party audit results",
      "Contract compliance reviews",
      "Supply chain incident reports"
    ]
  },
  {
    id: 5,
    name: "Cloud Security Misconfiguration",
    category: "Technology",
    likelihood: 'high',
    impact: 'high',
    riskScore: 9,
    description: "Improper configuration of cloud services leading to data exposure",
    mitigationStrategies: [
      "Cloud security best practices",
      "Configuration management tools",
      "Regular security assessments",
      "Cloud security monitoring"
    ],
    monitoringRequirements: [
      "Cloud configuration scans",
      "Security posture assessments",
      "Access control reviews",
      "Data protection monitoring"
    ]
  },
  {
    id: 6,
    name: "Mobile Device Security",
    category: "Endpoint Security",
    likelihood: 'medium',
    impact: 'medium',
    riskScore: 4,
    description: "Security risks from lost, stolen, or compromised mobile devices",
    mitigationStrategies: [
      "Mobile device management (MDM)",
      "Encryption and remote wipe",
      "App security policies",
      "User training and awareness"
    ],
    monitoringRequirements: [
      "Device compliance reports",
      "Security policy enforcement",
      "Lost/stolen device reports",
      "Mobile threat detection alerts"
    ]
  }
];

export const riskScenarios: RiskScenario[] = [
  {
    id: 1,
    title: "Remote Work Security Risk",
    description: "Company rapidly adopted remote work without implementing proper security controls.",
    riskFactors: ["Phishing Attacks", "Cloud Security Misconfiguration", "Mobile Device Security"],
    threatSource: "External attackers targeting remote workers",
    vulnerability: "Lack of secure remote access controls and employee training",
    potentialImpact: [
      "Data breach through compromised remote connections",
      "Malware infection through unsecured networks",
      "Compliance violations",
      "Business disruption"
    ],
    likelihoodAssessment: "High likelihood due to increased remote work and lack of security controls",
    mitigationPlan: [
      "Implement VPN and secure remote access",
      "Provide security training for remote workers",
      "Deploy endpoint protection on all devices",
      "Establish clear remote work security policies"
    ],
    difficulty: 'intermediate'
  },
  {
    id: 2,
    title: "Legacy System Vulnerability",
    description: "Critical business system running outdated software with known vulnerabilities.",
    riskFactors: ["Ransomware", "Insider Threats"],
    threatSource: "Cybercriminals exploiting known vulnerabilities",
    vulnerability: "Unpatched software and lack of modern security controls",
    potentialImpact: [
      "Complete system compromise",
      "Data loss or corruption",
      "Business continuity disruption",
      "Regulatory fines"
    ],
    likelihoodAssessment: "Medium likelihood but high impact due to critical system importance",
    mitigationPlan: [
      "Implement compensating controls",
      "Isolate legacy system from network",
      "Regular vulnerability assessments",
      "Develop migration or replacement plan"
    ],
    difficulty: 'advanced'
  },
  {
    id: 3,
    title: "Third-Party Data Breach",
    description: "Vendor storing company data experiences a security breach.",
    riskFactors: ["Third-Party Risk", "Cloud Security Misconfiguration"],
    threatSource: "Attackers targeting vendor systems",
    vulnerability: "Lack of vendor security oversight and contract requirements",
    potentialImpact: [
      "Customer data exposure",
      "Regulatory notification requirements",
      "Reputation damage",
      "Legal and financial liability"
    ],
    likelihoodAssessment: "Medium likelihood with increasing frequency of supply chain attacks",
    mitigationPlan: [
      "Conduct thorough vendor security assessments",
      "Implement contractual security requirements",
      "Monitor vendor security posture",
      "Develop incident response coordination plans"
    ],
    difficulty: 'intermediate'
  }
];

export const riskAssessmentQuestions: RiskAssessmentQuestion[] = [
  {
    id: 1,
    scenario: riskScenarios[0],
    question: "What is the most effective way to reduce remote work security risks?",
    options: [
      "Prohibit all remote work",
      "Implement comprehensive security controls",
      "Rely on employee common sense",
      "Use only company-provided devices"
    ],
    correctAnswer: 1,
    explanation: "Comprehensive security controls including VPN, training, and endpoint protection provide the best protection for remote work environments.",
    tips: [
      "Implement layered security controls",
      "Provide regular security training",
      "Monitor remote access activity",
      "Establish clear security policies"
    ]
  },
  {
    id: 2,
    scenario: riskScenarios[1],
    question: "How should organizations handle legacy systems with known vulnerabilities?",
    options: [
      "Ignore the vulnerabilities if system works",
      "Immediately disconnect from network",
      "Implement compensating controls",
      "Replace system regardless of cost"
    ],
    correctAnswer: 2,
    explanation: "Compensating controls provide security protection when vulnerabilities cannot be immediately patched or systems cannot be replaced.",
    tips: [
      "Isolate vulnerable systems",
      "Implement additional monitoring",
      "Develop replacement timelines",
      "Document risk acceptance decisions"
    ]
  },
  {
    id: 3,
    scenario: riskScenarios[2],
    question: "What is the best approach to managing third-party security risks?",
    options: [
      "Trust all vendors by default",
      "Conduct thorough security assessments",
      "Avoid using any third-party services",
      "Rely on vendor marketing materials"
    ],
    correctAnswer: 1,
    explanation: "Thorough security assessments help identify and mitigate third-party risks before they can impact the organization.",
    tips: [
      "Include security requirements in contracts",
      "Regularly review vendor security posture",
      "Monitor for vendor security incidents",
      "Have incident response coordination plans"
    ]
  }
];

export const riskAssessmentFramework = [
  {
    phase: "Risk Identification",
    activities: [
      "Asset inventory and classification",
      "Threat identification",
      "Vulnerability assessment",
      "Existing control evaluation"
    ],
    tools: [
      "Asset management systems",
      "Threat intelligence feeds",
      "Vulnerability scanners",
      "Control assessment frameworks"
    ]
  },
  {
    phase: "Risk Analysis",
    activities: [
      "Likelihood assessment",
      "Impact analysis",
      "Risk scoring",
      "Risk prioritization"
    ],
    tools: [
      "Risk matrices",
      "Quantitative analysis methods",
      "Scenario modeling",
      "Risk assessment software"
    ]
  },
  {
    phase: "Risk Evaluation",
    activities: [
      "Compare against risk criteria",
      "Determine risk tolerance",
      "Prioritize risk treatment",
      "Document risk decisions"
    ],
    tools: [
      "Risk acceptance criteria",
      "Cost-benefit analysis",
      "Risk treatment plans",
      "Stakeholder consultation"
    ]
  },
  {
    phase: "Risk Treatment",
    activities: [
      "Select risk treatment options",
      "Implement controls",
      "Monitor effectiveness",
      "Review and update"
    ],
    tools: [
      "Control implementation plans",
      "Security frameworks",
      "Monitoring tools",
      "Continuous improvement processes"
    ]
  }
];

export const riskAssessmentChecklist = [
  {
    category: "Asset Identification",
    items: [
      "Create comprehensive asset inventory",
      "Classify assets by criticality",
      "Identify data flows and dependencies",
      "Document asset ownership"
    ]
  },
  {
    category: "Threat Assessment",
    items: [
      "Identify potential threat sources",
      "Assess threat capabilities and motives",
      "Review threat intelligence",
      "Consider emerging threats"
    ]
  },
  {
    category: "Vulnerability Analysis",
    items: [
      "Conduct vulnerability scans",
      "Review security configurations",
      "Assess control effectiveness",
      "Identify process weaknesses"
    ]
  },
  {
    category: "Risk Calculation",
    items: [
      "Determine likelihood levels",
      "Assess potential impacts",
      "Calculate risk scores",
      "Prioritize risks for treatment"
    ]
  },
  {
    category: "Risk Treatment",
    items: [
      "Select appropriate controls",
      "Implement risk mitigation measures",
      "Monitor control effectiveness",
      "Review and update assessments"
    ]
  }
];

export const riskScoringMatrix = [
  {
    likelihood: "Low",
    impact: "Low",
    score: 1,
    treatment: "Accept risk with monitoring"
  },
  {
    likelihood: "Low", 
    impact: "Medium",
    score: 2,
    treatment: "Implement basic controls"
  },
  {
    likelihood: "Low",
    impact: "High", 
    score: 3,
    treatment: "Implement strong controls"
  },
  {
    likelihood: "Medium",
    impact: "Low",
    score: 2,
    treatment: "Implement basic controls"
  },
  {
    likelihood: "Medium",
    impact: "Medium", 
    score: 4,
    treatment: "Implement comprehensive controls"
  },
  {
    likelihood: "Medium",
    impact: "High",
    score: 6,
    treatment: "Implement strong controls and monitoring"
  },
  {
    likelihood: "High",
    impact: "Low",
    score: 3,
    treatment: "Implement strong controls"
  },
  {
    likelihood: "High",
    impact: "Medium",
    score: 6,
    treatment: "Implement comprehensive controls and monitoring"
  },
  {
    likelihood: "High",
    impact: "High",
    score: 9,
    treatment: "Implement maximum controls and continuous monitoring"
  }
];

export const riskAssessmentScenarios = riskScenarios;
export interface IncidentType {
  id: number;
  name: string;
  description: string;
  severityLevels: string[];
  responseTimeframes: string[];
  requiredSkills: string[];
  toolsAndResources: string[];
}

export interface IncidentScenario {
  id: number;
  title: string;
  description: string;
  incidentType: string;
  detectionMethod: string;
  initialIndicators: string[];
  escalationCriteria: string[];
  responseSteps: string[];
  communicationRequirements: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface IncidentResponseQuestion {
  id: number;
  scenario: IncidentScenario;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  tips: string[];
}

export const incidentTypes: IncidentType[] = [
  {
    id: 1,
    name: "Ransomware Attack",
    description: "Malicious software that encrypts data and demands payment for decryption.",
    severityLevels: ["Critical", "High", "Medium"],
    responseTimeframes: ["Immediate (0-1 hour)", "Urgent (1-4 hours)", "Standard (4-24 hours)"],
    requiredSkills: [
      "Malware analysis",
      "Network forensics",
      "Incident containment",
      "Communication management"
    ],
    toolsAndResources: [
      "Endpoint detection and response (EDR)",
      "Network monitoring tools",
      "Forensic imaging tools",
      "Communication platforms",
      "Backup and recovery systems"
    ]
  },
  {
    id: 2,
    name: "Data Breach",
    description: "Unauthorized access, disclosure, or acquisition of sensitive information.",
    severityLevels: ["Critical", "High", "Medium", "Low"],
    responseTimeframes: ["Immediate (0-2 hours)", "Urgent (2-8 hours)", "Standard (8-24 hours)", "Review (24-72 hours)"],
    requiredSkills: [
      "Digital forensics",
      "Legal and compliance knowledge",
      "Risk assessment",
      "Customer communication"
    ],
    toolsAndResources: [
      "Data loss prevention (DLP) tools",
      "Security information and event management (SIEM)",
      "Forensic analysis tools",
      "Legal consultation",
      "Notification templates"
    ]
  },
  {
    id: 3,
    name: "DDoS Attack",
    description: "Distributed denial of service attack overwhelming systems with traffic.",
    severityLevels: ["High", "Medium", "Low"],
    responseTimeframes: ["Immediate (0-30 minutes)", "Urgent (30 minutes - 2 hours)", "Monitoring (2-8 hours)"],
    requiredSkills: [
      "Network analysis",
      "Traffic filtering",
      "ISP coordination",
      "Service restoration"
    ],
    toolsAndResources: [
      "Traffic analysis tools",
      "DDoS mitigation services",
      "Load balancers",
      "ISP contact information",
      "Incident communication templates"
    ]
  },
  {
    id: 4,
    name: "Insider Threat",
    description: "Malicious or negligent actions by employees, contractors, or partners.",
    severityLevels: ["Critical", "High", "Medium"],
    responseTimeframes: ["Immediate (0-2 hours)", "Urgent (2-12 hours)", "Investigation (12-48 hours)"],
    requiredSkills: [
      "User behavior analysis",
      "Access control management",
      "Investigation techniques",
      "HR coordination"
    ],
    toolsAndResources: [
      "User and entity behavior analytics (UEBA)",
      "Access logs and audit trails",
      "Forensic tools",
      "HR policies and procedures",
      "Legal consultation"
    ]
  }
];

export const incidentScenarios: IncidentScenario[] = [
  {
    id: 1,
    title: "Ransomware Lockdown",
    description: "Multiple workstations across the organization are displaying ransom notes demanding payment in cryptocurrency.",
    incidentType: "Ransomware Attack",
    detectionMethod: "User reports and automated alerts",
    initialIndicators: [
      "Files with .encrypted extension",
      "Ransom notes on desktop",
      "Unable to open files",
      "Increased disk activity"
    ],
    escalationCriteria: [
      "More than 10 systems affected",
      "Critical systems impacted",
      "Business operations severely disrupted",
      "Ransom demand received"
    ],
    responseSteps: [
      "Isolate affected systems immediately",
      "Preserve evidence for analysis",
      "Assess scope and impact",
      "Activate incident response team",
      "Implement containment measures",
      "Begin recovery from clean backups",
      "Conduct post-incident analysis"
    ],
    communicationRequirements: [
      "Executive notification within 30 minutes",
      "IT team coordination",
      "Legal and compliance consultation",
      "Customer notification if required",
      "Law enforcement involvement if appropriate"
    ],
    difficulty: 'intermediate'
  },
  {
    id: 2,
    title: "Database Exposure",
    description: "Security monitoring detects unusual data access patterns from a database containing customer information.",
    incidentType: "Data Breach",
    detectionMethod: "Security monitoring and anomaly detection",
    initialIndicators: [
      "Unusual query patterns",
      "Large data exports",
      "Access from unusual locations",
      "Failed access attempts"
    ],
    escalationCriteria: [
      "Sensitive data confirmed accessed",
      "Multiple records affected",
      "External access detected",
      "Potential regulatory notification required"
    ],
    responseSteps: [
      "Immediately block suspicious access",
      "Preserve logs and evidence",
      "Assess data accessed and affected",
      "Notify appropriate stakeholders",
      "Implement additional monitoring",
      "Begin forensic investigation",
      "Prepare notification if required"
    ],
    communicationRequirements: [
      "Security team notification",
      "Legal and compliance involvement",
      "Executive notification",
      "Potential customer notification",
      "Regulatory notification if required"
    ],
    difficulty: 'advanced'
  },
  {
    id: 3,
    title: "Website Under Attack",
    description: "Company website is experiencing extremely high traffic causing service degradation and potential outage.",
    incidentType: "DDoS Attack",
    detectionMethod: "Network monitoring and performance alerts",
    initialIndicators: [
      "Increased network traffic",
      "Slow website response",
      "Service timeouts",
      "Unusual traffic patterns"
    ],
    escalationCriteria: [
      "Website completely unavailable",
      "Business operations impacted",
      "Customer complaints increasing",
      "Attack persists beyond 30 minutes"
    ],
    responseSteps: [
      "Verify DDoS attack vs technical issue",
      "Engage DDoS mitigation services",
      "Implement traffic filtering",
      "Monitor attack patterns",
      "Coordinate with ISP",
      "Communicate with stakeholders",
      "Document attack details"
    ],
    communicationRequirements: [
      "Technical team coordination",
      "Customer communication if needed",
      "ISP coordination",
      "Executive updates",
      "Post-incident reporting"
    ],
    difficulty: 'beginner'
  }
];

export const incidentResponseQuestions: IncidentResponseQuestion[] = [
  {
    id: 1,
    scenario: incidentScenarios[0],
    question: "What is the FIRST action when ransomware is detected?",
    options: [
      "Begin file recovery from backups",
      "Isolate affected systems immediately",
      "Contact law enforcement",
      "Analyze the ransomware variant"
    ],
    correctAnswer: 1,
    explanation: "Isolating affected systems prevents the ransomware from spreading to other systems and containing the incident.",
    tips: [
      "Disconnect from network immediately",
      "Preserve evidence for analysis",
      "Document affected systems",
      "Avoid paying the ransom initially"
    ]
  },
  {
    id: 2,
    scenario: incidentScenarios[1],
    question: "What is the most critical factor in data breach response?",
    options: [
      "Speed of response",
      "Cost of investigation",
      "Public relations management",
      "Technical analysis depth"
    ],
    correctAnswer: 0,
    explanation: "Rapid response limits data exposure and demonstrates due diligence in protecting customer information.",
    tips: [
      "Have incident response plan ready",
      "Train team on procedures",
      "Maintain communication templates",
      "Regularly test response capabilities"
    ]
  },
  {
    id: 3,
    scenario: incidentScenarios[2],
    question: "How should you verify a DDoS attack vs technical issues?",
    options: [
      "Check internal system logs only",
      "Contact customers about their experience",
      "Analyze traffic patterns and sources",
      "Restart affected servers"
    ],
    correctAnswer: 2,
    explanation: "Traffic analysis helps distinguish between legitimate high traffic, technical issues, and malicious DDoS attacks.",
    tips: [
      "Monitor traffic sources and patterns",
      "Check for unusual geographic sources",
      "Analyze packet characteristics",
      "Compare to baseline traffic"
    ]
  }
];

export const incidentResponsePhases = [
  {
    phase: "Preparation",
    activities: [
      "Develop incident response plan",
      "Assemble response team",
      "Establish communication procedures",
      "Implement monitoring tools",
      "Conduct regular training and exercises"
    ],
    tools: [
      "Incident response playbooks",
      "Contact lists and escalation procedures",
      "Forensic tools and procedures",
      "Communication platforms",
      "Training materials and simulations"
    ]
  },
  {
    phase: "Detection and Analysis",
    activities: [
      "Monitor for security events",
      "Analyze potential incidents",
      "Assess severity and impact",
      "Document findings",
      "Escalate if necessary"
    ],
    tools: [
      "SIEM systems",
      "Intrusion detection systems",
      "Log analysis tools",
      "Threat intelligence feeds",
      "Analysis frameworks"
    ]
  },
  {
    phase: "Containment, Eradication, and Recovery",
    activities: [
      "Implement containment measures",
      "Remove malware and threats",
      "Restore affected systems",
      "Validate system integrity",
      "Monitor for reoccurrence"
    ],
    tools: [
      "Isolation procedures",
      "Malware removal tools",
      "Backup and recovery systems",
      "System validation tools",
      "Monitoring and alerting"
    ]
  },
  {
    phase: "Post-Incident Activity",
    activities: [
      "Conduct lessons learned",
      "Update response procedures",
      "Implement security improvements",
      "Document incident details",
      "Report to stakeholders"
    ],
    tools: [
      "Post-incident review templates",
      "Improvement tracking systems",
      "Documentation templates",
      "Stakeholder communication tools",
      "Metrics and reporting tools"
    ]
  }
];

export const incidentResponseChecklist = [
  {
    category: "Immediate Response (0-1 hour)",
    items: [
      "Activate incident response team",
      "Assess incident scope and severity",
      "Implement initial containment",
      "Preserve evidence",
      "Notify key stakeholders"
    ]
  },
  {
    category: "Short-term Response (1-24 hours)",
    items: [
      "Conduct detailed analysis",
      "Implement additional containment",
      "Begin eradication efforts",
      "Coordinate with external parties",
      "Update stakeholders regularly"
    ]
  },
  {
    category: "Recovery Phase (1-7 days)",
    items: [
      "Restore affected systems",
      "Validate system security",
      "Monitor for reoccurrence",
      "Conduct detailed investigation",
      "Prepare incident report"
    ]
  },
  {
    category: "Post-Incident (1-30 days)",
    items: [
      "Conduct lessons learned session",
      "Update security controls",
      "Review and update procedures",
      "Provide team training",
      "Report to management and regulators"
    ]
  }
];

export const incidentResponseScenarios = incidentScenarios;
export interface CloudService {
  id: number;
  name: string;
  type: 'IaaS' | 'PaaS' | 'SaaS';
  securityResponsibilities: string[];
  commonRisks: string[];
  bestPractices: string[];
  complianceStandards: string[];
}

export interface CloudSecurityScenario {
  id: number;
  title: string;
  description: string;
  cloudService: string;
  misconfiguration: string;
  attackVector: string;
  consequences: string[];
  prevention: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface CloudSecurityQuestion {
  id: number;
  scenario: CloudSecurityScenario;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  tips: string[];
}

export const cloudServices: CloudService[] = [
  {
    id: 1,
    name: "Amazon Web Services (AWS)",
    type: 'IaaS',
    securityResponsibilities: [
      "Customer: OS patching, application security, data encryption",
      "AWS: Physical security, hypervisor security, network infrastructure"
    ],
    commonRisks: [
      "Misconfigured S3 buckets",
      "Weak IAM policies",
      "Unencrypted data storage",
      "Insufficient monitoring"
    ],
    bestPractices: [
      "Implement least privilege access",
      "Enable encryption at rest and in transit",
      "Use multi-factor authentication",
      "Regular security audits and monitoring"
    ],
    complianceStandards: ["SOC 2", "ISO 27001", "HIPAA", "PCI DSS", "GDPR"]
  },
  {
    id: 2,
    name: "Microsoft Azure",
    type: 'PaaS',
    securityResponsibilities: [
      "Customer: Application security, data protection, identity management",
      "Azure: Platform security, physical infrastructure, network security"
    ],
    commonRisks: [
      "Azure Blob storage misconfigurations",
      "Azure AD vulnerabilities",
      "Resource group permissions",
      "API security issues"
    ],
    bestPractices: [
      "Use Azure Security Center",
      "Implement Azure AD Conditional Access",
      "Enable threat detection",
      "Regular vulnerability assessments"
    ],
    complianceStandards: ["SOC 1/2/3", "ISO 27001", "FedRAMP", "HIPAA", "GDPR"]
  },
  {
    id: 3,
    name: "Google Cloud Platform (GCP)",
    type: 'IaaS',
    securityResponsibilities: [
      "Customer: VM security, application security, data encryption",
      "GCP: Infrastructure security, physical security, network security"
    ],
    commonRisks: [
      "Cloud Storage bucket exposure",
      "IAM role misconfigurations",
      "Container security issues",
      "Kubernetes cluster vulnerabilities"
    ],
    bestPractices: [
      "Use Cloud Identity and Access Management",
      "Enable Cloud Security Scanner",
      "Implement network security policies",
      "Regular security monitoring"
    ],
    complianceStandards: ["SOC 2", "ISO 27001", "HIPAA", "PCI DSS", "FedRAMP"]
  },
  {
    id: 4,
    name: "Salesforce",
    type: 'SaaS',
    securityResponsibilities: [
      "Customer: User access management, data classification, application configuration",
      "Salesforce: Platform security, physical security, infrastructure protection"
    ],
    commonRisks: [
      "Excessive user permissions",
      "Data exposure through APIs",
      "Phishing attacks on users",
      "Third-party app vulnerabilities"
    ],
    bestPractices: [
      "Implement role-based access control",
      "Enable two-factor authentication",
      "Regular security reviews",
      "Data loss prevention policies"
    ],
    complianceStandards: ["SOC 1/2/3", "ISO 27001", "HIPAA", "PCI DSS", "GDPR"]
  }
];

export const cloudSecurityScenarios: CloudSecurityScenario[] = [
  {
    id: 1,
    title: "Public S3 Bucket Exposure",
    description: "A company stores sensitive customer data in an AWS S3 bucket that is accidentally configured as publicly accessible.",
    cloudService: "AWS S3",
    misconfiguration: "Public read access enabled on sensitive data bucket",
    attackVector: "Public internet access to exposed data",
    consequences: [
      "Massive data breach",
      "Regulatory fines and penalties",
      "Customer trust loss",
      "Legal liability"
    ],
    prevention: [
      "Disable public access by default",
      "Implement bucket policies",
      "Enable encryption",
      "Regular access audits"
    ],
    difficulty: 'beginner'
  },
  {
    id: 2,
    title: "Overprivileged IAM Roles",
    description: "Developers are granted excessive AWS IAM permissions, allowing access to resources beyond their job requirements.",
    cloudService: "AWS IAM",
    misconfiguration: "Admin-level permissions granted to all developers",
    attackVector: "Insider threat or compromised developer account",
    consequences: [
      "Unauthorized access to critical systems",
      "Data theft or manipulation",
      "System compromise",
      "Compliance violations"
    ],
    prevention: [
      "Implement principle of least privilege",
      "Regular permission reviews",
      "Multi-factor authentication",
      "Activity monitoring and logging"
    ],
    difficulty: 'intermediate'
  },
  {
    id: 3,
    title: "Container Security Breach",
    description: "A company's Kubernetes cluster runs containers with excessive privileges and unpatched vulnerabilities.",
    cloudService: "Google Kubernetes Engine",
    misconfiguration: "Containers running as root with host access",
    attackVector: "Container escape leading to cluster compromise",
    consequences: [
      "Complete cluster takeover",
      "Data exfiltration",
      "Service disruption",
      "Lateral movement to other systems"
    ],
    prevention: [
      "Implement pod security policies",
      "Regular container image scanning",
      "Network segmentation",
      "Runtime security monitoring"
    ],
    difficulty: 'advanced'
  },
  {
    id: 4,
    title: "Shadow IT Cloud Services",
    description: "Employees use unauthorized cloud services without IT department knowledge or security controls.",
    cloudService: "Multiple SaaS applications",
    misconfiguration: "No centralized cloud service management",
    attackVector: "Data leakage through unsecured cloud apps",
    consequences: [
      "Data loss and exposure",
      "Compliance violations",
      "Inconsistent security policies",
      "Difficulty in incident response"
    ],
    prevention: [
      "Cloud access security broker (CASB)",
      "Employee training and policies",
      "Regular cloud service audits",
      "Approved cloud service list"
    ],
    difficulty: 'intermediate'
  }
];

export const cloudSecurityQuestions: CloudSecurityQuestion[] = [
  {
    id: 1,
    scenario: cloudSecurityScenarios[0],
    question: "What is the most effective way to prevent S3 bucket data exposure?",
    options: [
      "Use complex bucket names",
      "Enable public access for easier sharing",
      "Disable public access by default",
      "Store data in multiple buckets"
    ],
    correctAnswer: 2,
    explanation: "Disabling public access by default and only enabling it when absolutely necessary prevents accidental data exposure.",
    tips: [
      "Use bucket policies to restrict access",
      "Enable encryption for sensitive data",
      "Regularly audit bucket permissions",
      "Monitor access logs for unusual activity"
    ]
  },
  {
    id: 2,
    scenario: cloudSecurityScenarios[1],
    question: "What principle should guide IAM permission assignment in cloud environments?",
    options: [
      "Give everyone admin access for flexibility",
      "Assign permissions based on job requirements",
      "Use shared accounts for team access",
      "Grant temporary access only"
    ],
    correctAnswer: 1,
    explanation: "The principle of least privilege ensures users only have access to resources necessary for their job functions.",
    tips: [
      "Regularly review and update permissions",
      "Use role-based access control",
      "Implement just-in-time access",
      "Monitor for unusual access patterns"
    ]
  },
  {
    id: 3,
    scenario: cloudSecurityScenarios[2],
    question: "How can container security be improved in Kubernetes environments?",
    options: [
      "Run all containers as root for system access",
      "Disable security scanning to improve performance",
      "Implement pod security policies",
      "Allow containers to access the host filesystem"
    ],
    correctAnswer: 2,
    explanation: "Pod security policies restrict container capabilities and prevent containers from running with excessive privileges.",
    tips: [
      "Scan container images for vulnerabilities",
      "Use minimal base images",
      "Implement network policies",
      "Monitor container runtime behavior"
    ]
  }
];

export const cloudSecurityBestPractices = [
  {
    category: "Identity and Access Management",
    practices: [
      "Implement multi-factor authentication",
      "Use role-based access control",
      "Regular access reviews and audits",
      "Principle of least privilege",
      "Identity federation with on-premises systems"
    ]
  },
  {
    category: "Data Protection",
    practices: [
      "Encrypt data at rest and in transit",
      "Implement data classification",
      "Use data loss prevention tools",
      "Regular data backup and recovery testing",
      "Secure key management"
    ]
  },
  {
    category: "Network Security",
    practices: [
      "Implement network segmentation",
      "Use virtual private clouds",
      "Configure security groups and firewalls",
      "Enable DDoS protection",
      "Monitor network traffic"
    ]
  },
  {
    category: "Monitoring and Compliance",
    practices: [
      "Enable comprehensive logging",
      "Implement security information and event management (SIEM)",
      "Regular vulnerability assessments",
      "Compliance monitoring and reporting",
      "Incident response planning"
    ]
  }
];

export const cloudSecurityChecklist = [
  {
    category: "Before Migration",
    items: [
      "Assess current security posture",
      "Define security requirements",
      "Choose appropriate cloud model",
      "Plan identity and access management",
      "Establish compliance requirements"
    ]
  },
  {
    category: "During Migration",
    items: [
      "Implement security controls in parallel",
      "Test security configurations",
      "Monitor for security issues",
      "Train staff on cloud security",
      "Update incident response plans"
    ]
  },
  {
    category: "Post-Migration",
    items: [
      "Conduct security assessments",
      "Monitor security metrics",
      "Review and optimize configurations",
      "Regular security training",
      "Continuous compliance monitoring"
    ]
  }
];

export const cloudSecurityFrameworks = [
  {
    framework: "CIS Controls",
    focus: "Basic security controls for cloud environments",
    implementation: "Prioritize essential security measures"
  },
  {
    framework: "NIST Cybersecurity Framework",
    focus: "Comprehensive security management approach",
    implementation: "Identify, Protect, Detect, Respond, Recover"
  },
  {
    framework: "Cloud Security Alliance (CSA) STAR",
    focus: "Cloud-specific security controls and certification",
    implementation: "Self-assessment and third-party validation"
  },
  {
    framework: "ISO/IEC 27017",
    focus: "Cloud-specific information security controls",
    implementation: "International standard for cloud security"
  }
];
export interface SecurityTool {
  id: number;
  name: string;
  category: string;
  purpose: string;
  keyFeatures: string[];
  useCases: string[];
  skillLevel: 'beginner' | 'intermediate' | 'advanced';
  cost: string;
  platform: string[];
}

export interface ToolScenario {
  id: number;
  title: string;
  description: string;
  toolCategory: string;
  securityTask: string;
  correctTool: string;
  alternativeTools: string[];
  steps: string[];
  expectedResults: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface ToolQuestion {
  id: number;
  scenario: ToolScenario;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  tips: string[];
}

export const securityTools: SecurityTool[] = [
  {
    id: 1,
    name: "Wireshark",
    category: "Network Analysis",
    purpose: "Network protocol analyzer for capturing and inspecting network traffic",
    keyFeatures: [
      "Real-time packet capture",
      "Deep protocol analysis",
      "Filtering and search capabilities",
      "Protocol decoding and dissection"
    ],
    useCases: [
      "Network troubleshooting",
      "Security analysis",
      "Protocol development",
      "Network performance monitoring"
    ],
    skillLevel: 'intermediate',
    cost: "Free",
    platform: ["Windows", "macOS", "Linux"]
  },
  {
    id: 2,
    name: "Nmap",
    category: "Network Scanning",
    purpose: "Network discovery and security auditing tool",
    keyFeatures: [
      "Host discovery",
      "Port scanning",
      "Service and version detection",
      "OS detection",
      "Scriptable interaction"
    ],
    useCases: [
      "Network inventory",
      "Security auditing",
      "Vulnerability assessment",
      "Network mapping"
    ],
    skillLevel: 'intermediate',
    cost: "Free",
    platform: ["Windows", "macOS", "Linux"]
  },
  {
    id: 3,
    name: "Metasploit Framework",
    category: "Penetration Testing",
    purpose: "Development and execution of exploit code against target systems",
    keyFeatures: [
      "Exploit development framework",
      "Payload generation",
      "Post-exploitation modules",
      "Automated vulnerability exploitation"
    ],
    useCases: [
      "Penetration testing",
      "Vulnerability validation",
      "Security research",
      "Exploit development"
    ],
    skillLevel: 'advanced',
    cost: "Free (Community Edition)",
    platform: ["Windows", "macOS", "Linux"]
  },
  {
    id: 4,
    name: "VirusTotal",
    category: "Malware Analysis",
    purpose: "Online service for analyzing suspicious files and URLs",
    keyFeatures: [
      "Multi-engine antivirus scanning",
      "URL reputation checking",
      "File hash analysis",
      "Community threat intelligence"
    ],
    useCases: [
      "Malware detection",
      "Threat intelligence gathering",
      "File reputation checking",
      "Incident response support"
    ],
    skillLevel: 'beginner',
    cost: "Free (Basic), Paid (Premium)",
    platform: ["Web-based"]
  },
  {
    id: 5,
    name: "OpenVAS",
    category: "Vulnerability Scanning",
    purpose: "Comprehensive vulnerability scanner for identifying security issues",
    keyFeatures: [
      "Extensive vulnerability database",
      "Automated scanning",
      "Detailed reporting",
      "Compliance checking"
    ],
    useCases: [
      "Vulnerability assessment",
      "Compliance auditing",
      "Security monitoring",
      "Risk assessment"
    ],
    skillLevel: 'intermediate',
    cost: "Free",
    platform: ["Linux", "Virtual Appliance"]
  },
  {
    id: 6,
    name: "Autopsy",
    category: "Digital Forensics",
    purpose: "Digital forensics platform for analyzing disk images and recovering evidence",
    keyFeatures: [
      "Disk image analysis",
      "File system analysis",
      "Registry analysis",
      "Timeline creation",
      "Keyword searching"
    ],
    useCases: [
      "Incident response",
      "Digital forensics",
      "Evidence collection",
      "Malware analysis"
    ],
    skillLevel: 'advanced',
    cost: "Free",
    platform: ["Windows", "macOS", "Linux"]
  },
  {
    id: 7,
    name: "GnuPG (GPG)",
    category: "Encryption",
    purpose: "Encryption and signing tool based on the OpenPGP standard",
    keyFeatures: [
      "Public key cryptography",
      "Digital signatures",
      "File encryption",
      "Email encryption"
    ],
    useCases: [
      "Secure communication",
      "File encryption",
      "Digital signatures",
      "Key management"
    ],
    skillLevel: 'beginner',
    cost: "Free",
    platform: ["Windows", "macOS", "Linux"]
  },
  {
    id: 8,
    name: "Snort",
    category: "Intrusion Detection",
    purpose: "Network intrusion detection and prevention system",
    keyFeatures: [
      "Real-time traffic analysis",
      "Protocol analysis",
      "Content searching/matching",
      "Rule-based detection"
    ],
    useCases: [
      "Intrusion detection",
      "Network monitoring",
      "Threat detection",
      "Security logging"
    ],
    skillLevel: 'advanced',
    cost: "Free",
    platform: ["Windows", "macOS", "Linux"]
  },
  {
    id: 9,
    name: "Burp Suite",
    category: "Web Application Security",
    purpose: "Integrated platform for web application security testing",
    keyFeatures: [
      "Web proxy",
      "Scanner",
      "Intruder tool",
      "Repeater tool",
      "Decoder/Encoder"
    ],
    useCases: [
      "Web application testing",
      "Security assessment",
      "Vulnerability discovery",
      "Security research"
    ],
    skillLevel: 'intermediate',
    cost: "Free (Community Edition), Paid (Professional)",
    platform: ["Windows", "macOS", "Linux"]
  },
  {
    id: 10,
    name: "OSSEC",
    category: "Host-based Security",
    purpose: "Host-based intrusion detection system with log analysis and file integrity monitoring",
    keyFeatures: [
      "Log analysis",
      "File integrity monitoring",
      "Rootkit detection",
      "Active response",
      "Real-time alerting"
    ],
    useCases: [
      "Host security monitoring",
      "Log analysis",
      "Compliance monitoring",
      "Incident detection"
    ],
    skillLevel: 'intermediate',
    cost: "Free",
    platform: ["Windows", "Linux", "macOS", "Unix"]
  }
];

export const toolScenarios: ToolScenario[] = [
  {
    id: 1,
    title: "Network Traffic Analysis",
    description: "Security team needs to investigate unusual network traffic patterns and identify potential security issues.",
    toolCategory: "Network Analysis",
    securityTask: "Capture and analyze network packets to identify suspicious activity",
    correctTool: "Wireshark",
    alternativeTools: ["tcpdump", "Microsoft Network Monitor", "Colasoft Capsa"],
    steps: [
      "Start packet capture on relevant network interface",
      "Apply filters to focus on suspicious traffic",
      "Analyze protocol usage and data patterns",
      "Identify potential security issues",
      "Document findings and recommendations"
    ],
    expectedResults: [
      "Detailed packet analysis report",
      "Identification of unusual protocols or traffic",
      "Timeline of network events",
      "Security recommendations"
    ],
    difficulty: 'intermediate'
  },
  {
    id: 2,
    title: "Vulnerability Assessment",
    description: "Organization needs to identify security vulnerabilities in their network infrastructure.",
    toolCategory: "Vulnerability Scanning",
    securityTask: "Scan network for open ports, services, and known vulnerabilities",
    correctTool: "OpenVAS",
    alternativeTools: ["Nessus", "Qualys", "Nmap with vulnerability scripts"],
    steps: [
      "Configure scan parameters and target ranges",
      "Run comprehensive vulnerability scan",
      "Analyze scan results and risk levels",
      "Prioritize vulnerabilities based on risk",
      "Generate remediation recommendations"
    ],
    expectedResults: [
      "Comprehensive vulnerability report",
      "Risk scoring for identified issues",
      "Remediation guidance",
      "Compliance assessment results"
    ],
    difficulty: 'intermediate'
  },
  {
    id: 3,
    title: "Malware Analysis",
    description: "Security team receives a suspicious email attachment and needs to analyze it safely.",
    toolCategory: "Malware Analysis",
    securityTask: "Analyze suspicious file to determine if it's malicious and understand its behavior",
    correctTool: "VirusTotal",
    alternativeTools: ["Hybrid Analysis", "Any.Run", "Cuckoo Sandbox"],
    steps: [
      "Upload suspicious file to analysis service",
      "Review antivirus detection results",
      "Analyze behavioral patterns",
      "Check file reputation and history",
      "Document analysis findings"
    ],
    expectedResults: [
      "Malware detection status",
      "Behavioral analysis report",
      "File reputation information",
      "Threat classification"
    ],
    difficulty: 'beginner'
  }
];

export const toolQuestions: ToolQuestion[] = [
  {
    id: 1,
    scenario: toolScenarios[0],
    question: "Which tool is best for capturing and analyzing network traffic in real-time?",
    options: [
      "Nmap",
      "Wireshark",
      "Metasploit",
      "OpenVAS"
    ],
    correctAnswer: 1,
    explanation: "Wireshark is specifically designed for real-time network traffic capture and analysis with detailed protocol inspection capabilities.",
    tips: [
      "Use filters to focus on relevant traffic",
      "Save captures for later analysis",
      "Learn common protocol patterns",
      "Document findings systematically"
    ]
  },
  {
    id: 2,
    scenario: toolScenarios[1],
    question: "What is the primary purpose of vulnerability scanning tools?",
    options: [
      "Exploit vulnerabilities in systems",
      "Identify and assess security weaknesses",
      "Monitor network performance",
      "Encrypt sensitive data"
    ],
    correctAnswer: 1,
    explanation: "Vulnerability scanners identify and assess security weaknesses in systems, networks, and applications to help prioritize remediation efforts.",
    tips: [
      "Schedule regular scans",
      "Prioritize critical vulnerabilities",
      "Verify scan results manually",
      "Track remediation progress"
    ]
  },
  {
    id: 3,
    scenario: toolScenarios[2],
    question: "What is the safest way to analyze a suspicious file?",
    options: [
      "Open it directly on your computer",
      "Upload to online analysis service",
      "Run it in a virtual machine",
      "Delete it immediately"
    ],
    correctAnswer: 1,
    explanation: "Online analysis services provide safe, isolated environments for analyzing suspicious files without risking your system.",
    tips: [
      "Use multiple analysis services",
      "Check file hashes first",
      "Review behavioral analysis",
      "Document all findings"
    ]
  }
];

export const securityToolCategories = [
  {
    category: "Network Security Tools",
    tools: ["Wireshark", "Nmap", "Snort", "tcpdump"],
    purpose: "Monitor, analyze, and secure network traffic and infrastructure"
  },
  {
    category: "Vulnerability Assessment Tools",
    tools: ["OpenVAS", "Nessus", "Qualys", "Nmap"],
    purpose: "Identify and assess security vulnerabilities in systems and networks"
  },
  {
    category: "Malware Analysis Tools",
    tools: ["VirusTotal", "Hybrid Analysis", "Cuckoo Sandbox", "Any.Run"],
    purpose: "Analyze and understand malicious software behavior and characteristics"
  },
  {
    category: "Digital Forensics Tools",
    tools: ["Autopsy", "FTK", "EnCase", "Volatility"],
    purpose: "Collect, preserve, and analyze digital evidence for investigations"
  },
  {
    category: "Encryption Tools",
    tools: ["GnuPG", "OpenSSL", "VeraCrypt", "BitLocker"],
    purpose: "Protect data through encryption and secure communication methods"
  },
  {
    category: "Web Application Security Tools",
    tools: ["Burp Suite", "OWASP ZAP", "Acunetix", "Nikto"],
    purpose: "Test and secure web applications against common vulnerabilities"
  }
];

export const toolSelectionGuidelines = [
  {
    scenario: "Need to monitor network traffic",
    recommendedTools: ["Wireshark", "tcpdump", "Microsoft Network Monitor"],
    criteria: ["Real-time analysis", "Protocol support", "Filtering capabilities"]
  },
  {
    scenario: "Want to find system vulnerabilities",
    recommendedTools: ["OpenVAS", "Nessus", "Qualys", "Nmap"],
    criteria: ["Vulnerability database", "Scan accuracy", "Reporting features"]
  },
  {
    scenario: "Analyze suspicious files",
    recommendedTools: ["VirusTotal", "Hybrid Analysis", "Cuckoo Sandbox"],
    criteria: ["Safety", "Analysis depth", "Multiple engine detection"]
  },
  {
    scenario: "Investigate security incidents",
    recommendedTools: ["Autopsy", "FTK", "Volatility", "OSSEC"],
    criteria: ["Evidence preservation", "Analysis capabilities", "Chain of custody"]
  }
];

export const toolLearningPath = [
  {
    level: "Beginner",
    tools: ["VirusTotal", "GnuPG", "Basic Nmap"],
    skills: ["File analysis", "Basic encryption", "Simple network scanning"]
  },
  {
    level: "Intermediate",
    tools: ["Wireshark", "OpenVAS", "Burp Suite Community"],
    skills: ["Network analysis", "Vulnerability assessment", "Web security testing"]
  },
  {
    level: "Advanced",
    tools: ["Metasploit", "Autopsy", "Snort", "Professional tools"],
    skills: ["Penetration testing", "Digital forensics", "Advanced analysis"]
  }
];
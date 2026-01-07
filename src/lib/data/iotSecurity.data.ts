export interface IoTDevice {
  id: number;
  name: string;
  category: string;
  commonVulnerabilities: string[];
  securityFeatures: string[];
  riskLevel: 'low' | 'medium' | 'high';
  recommendedActions: string[];
}

export interface IoTSecurityScenario {
  id: number;
  title: string;
  description: string;
  deviceType: string;
  attackVector: string;
  consequences: string[];
  prevention: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface IoTSecurityQuestion {
  id: number;
  scenario: IoTSecurityScenario;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  tips: string[];
}

export const iotDevices: IoTDevice[] = [
  {
    id: 1,
    name: "Smart Thermostat",
    category: "Home Automation",
    commonVulnerabilities: [
      "Default passwords",
      "Unencrypted communications",
      "Outdated firmware",
      "Weak authentication"
    ],
    securityFeatures: [
      "WPA2/WPA3 encryption",
      "Firmware updates",
      "Network segmentation",
      "Two-factor authentication"
    ],
    riskLevel: 'medium',
    recommendedActions: [
      "Change default passwords immediately",
      "Keep firmware updated",
      "Place on separate network",
      "Disable unnecessary features"
    ]
  },
  {
    id: 2,
    name: "Smart Doorbell",
    category: "Security Devices",
    commonVulnerabilities: [
      "Video feed interception",
      "Weak encryption",
      "Cloud storage breaches",
      "Physical tampering"
    ],
    securityFeatures: [
      "End-to-end encryption",
      "Secure cloud storage",
      "Motion detection alerts",
      "Tamper detection"
    ],
    riskLevel: 'high',
    recommendedActions: [
      "Use strong, unique passwords",
      "Enable encryption",
      "Regular security updates",
      "Monitor access logs"
    ]
  },
  {
    id: 3,
    name: "Smart Light Bulbs",
    category: "Lighting",
    commonVulnerabilities: [
      "Network discovery",
      "Firmware manipulation",
      "Denial of service",
      "Privacy concerns"
    ],
    securityFeatures: [
      "Network isolation",
      "Secure pairing",
      "Firmware signing",
      "Local control options"
    ],
    riskLevel: 'low',
    recommendedActions: [
      "Use network segmentation",
      "Keep firmware updated",
      "Disable remote access if not needed",
      "Monitor network traffic"
    ]
  },
  {
    id: 4,
    name: "Smart Refrigerator",
    category: "Appliances",
    commonVulnerabilities: [
      "Touchscreen keylogging",
      "Wi-Fi network access",
      "Data collection",
      "Remote control exploitation"
    ],
    securityFeatures: [
      "Guest network placement",
      "Data encryption",
      "Regular updates",
      "Privacy controls"
    ],
    riskLevel: 'medium',
    recommendedActions: [
      "Place on guest network",
      "Review privacy settings",
      "Keep software updated",
      "Disable unnecessary features"
    ]
  },
  {
    id: 5,
    name: "Fitness Tracker",
    category: "Wearables",
    commonVulnerabilities: [
      "Location tracking",
      "Health data exposure",
      "Bluetooth interception",
      "Account compromise"
    ],
    securityFeatures: [
      "Data encryption",
      "Secure authentication",
      "Privacy controls",
      "Regular updates"
    ],
    riskLevel: 'medium',
    recommendedActions: [
      "Use strong account passwords",
      "Enable encryption",
      "Review data sharing settings",
      "Keep app updated"
    ]
  }
];

export const iotSecurityScenarios: IoTSecurityScenario[] = [
  {
    id: 1,
    title: "Default Password Disaster",
    description: "A homeowner installs multiple smart devices but never changes the default passwords.",
    deviceType: "Multiple IoT devices",
    attackVector: "Default credentials exploitation",
    consequences: [
      "Complete home network compromise",
      "Privacy invasion through cameras",
      "Energy theft through smart thermostats",
      "Data theft from connected devices"
    ],
    prevention: [
      "Change all default passwords",
      "Use strong, unique passwords",
      "Enable two-factor authentication",
      "Regularly update device firmware"
    ],
    difficulty: 'beginner'
  },
  {
    id: 2,
    title: "Unsecured Smart Camera",
    description: "A business installs smart security cameras without proper network security measures.",
    deviceType: "Security cameras",
    attackVector: "Network infiltration through cameras",
    consequences: [
      "Business espionage",
      "Employee privacy violations",
      "Customer data exposure",
      "Regulatory compliance issues"
    ],
    prevention: [
      "Use enterprise-grade security",
      "Implement network segmentation",
      "Enable encryption",
      "Regular security audits"
    ],
    difficulty: 'intermediate'
  },
  {
    id: 3,
    title: "IoT Botnet Recruitment",
    description: "An attacker compromises thousands of IoT devices to create a botnet for DDoS attacks.",
    deviceType: "Multiple consumer IoT devices",
    attackVector: "Mass device exploitation",
    consequences: [
      "Large-scale DDoS attacks",
      "Internet service disruption",
      "Device performance degradation",
      "Legal liability for device owners"
    ],
    prevention: [
      "Keep all devices updated",
      "Use strong network security",
      "Monitor network traffic",
      "Disable unused device features"
    ],
    difficulty: 'advanced'
  }
];

export const iotSecurityQuestions: IoTSecurityQuestion[] = [
  {
    id: 1,
    scenario: iotSecurityScenarios[0],
    question: "What is the most important security step when setting up IoT devices?",
    options: [
      "Place them in convenient locations",
      "Connect them to the main network",
      "Change default passwords",
      "Enable all features"
    ],
    correctAnswer: 2,
    explanation: "Default passwords are often publicly known and make devices easy targets for attackers.",
    tips: [
      "Use unique, strong passwords for each device",
      "Enable two-factor authentication when available",
      "Regularly update device firmware",
      "Consider using a password manager"
    ]
  },
  {
    id: 2,
    scenario: iotSecurityScenarios[1],
    question: "How should smart security cameras be secured in a business environment?",
    options: [
      "Connect to the main business network",
      "Use default settings for simplicity",
      "Implement network segmentation",
      "Disable encryption to improve performance"
    ],
    correctAnswer: 2,
    explanation: "Network segmentation isolates IoT devices from critical business systems, limiting potential damage from compromise.",
    tips: [
      "Use separate VLANs for IoT devices",
      "Implement strong access controls",
      "Regularly monitor device activity",
      "Keep security systems updated"
    ]
  },
  {
    id: 3,
    scenario: iotSecurityScenarios[2],
    question: "What can IoT device owners do to prevent their devices from being used in botnet attacks?",
    options: [
      "Never update device firmware",
      "Use the same password for all devices",
      "Connect all devices to the main network",
      "Keep devices updated and secure"
    ],
    correctAnswer: 3,
    explanation: "Regular updates patch security vulnerabilities that attackers use to recruit devices into botnets.",
    tips: [
      "Enable automatic updates when possible",
      "Monitor device behavior for anomalies",
      "Use strong, unique passwords",
      "Disable unnecessary network features"
    ]
  }
];

export const iotSecurityBestPractices = [
  {
    category: "Device Setup",
    practices: [
      "Change default passwords immediately",
      "Update firmware regularly",
      "Disable unnecessary features",
      "Use strong, unique passwords",
      "Enable two-factor authentication"
    ]
  },
  {
    category: "Network Security",
    practices: [
      "Use network segmentation",
      "Implement strong Wi-Fi security",
      "Monitor network traffic",
      "Use firewalls and intrusion detection",
      "Regular security assessments"
    ]
  },
  {
    category: "Privacy Protection",
    practices: [
      "Review data collection policies",
      "Limit data sharing",
      "Use privacy-focused devices",
      "Regularly review privacy settings",
      "Understand device data usage"
    ]
  },
  {
    category: "Ongoing Maintenance",
    practices: [
      "Regular firmware updates",
      "Security monitoring",
      "Device inventory management",
      "Incident response planning",
      "Security awareness training"
    ]
  }
];

export const iotSecurityChecklist = [
  {
    category: "Before Purchase",
    items: [
      "Research device security features",
      "Check manufacturer's security track record",
      "Review privacy policies",
      "Understand update policies",
      "Consider security certifications"
    ]
  },
  {
    category: "Initial Setup",
    items: [
      "Change all default passwords",
      "Update firmware to latest version",
      "Configure network settings securely",
      "Enable encryption features",
      "Disable unnecessary services"
    ]
  },
  {
    category: "Ongoing Security",
    items: [
      "Monitor for security updates",
      "Review device logs regularly",
      "Check network traffic patterns",
      "Update security configurations",
      "Report security issues to manufacturers"
    ]
  }
];

export const iotRiskLevels = [
  {
    level: 'Low Risk',
    devices: ["Smart light bulbs", "Smart plugs", "Basic sensors"],
    securityFocus: "Basic password security and network isolation"
  },
  {
    level: 'Medium Risk',
    devices: ["Smart thermostats", "Smart appliances", "Fitness trackers"],
    securityFocus: "Strong passwords, encryption, and regular updates"
  },
  {
    level: 'High Risk',
    devices: ["Security cameras", "Smart door locks", "Voice assistants"],
    securityFocus: "Enterprise-grade security, network segmentation, and monitoring"
  }
];
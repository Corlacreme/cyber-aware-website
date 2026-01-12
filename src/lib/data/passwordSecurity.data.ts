export interface PasswordSecurityQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  tips: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface PasswordScenario {
  id: number;
  title: string;
  description: string;
  passwordExample: string;
  isSecure: boolean;
  issues: string[];
  explanation: string;
  recommendations: string[];
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
}

export const passwordSecurityQuestions: PasswordSecurityQuestion[] = [
  {
    id: 1,
    question: "Which of the following passwords is the most secure?",
    options: [
      "password123",
      "P@ssw0rd2023!",
      "MyDogIsTheBest123",
      "Tr0ub4dor&3"
    ],
    correctAnswer: 3,
    explanation: "The most secure password combines uppercase, lowercase, numbers, and special characters with sufficient length.",
    tips: [
      "Use at least 12 characters",
      "Mix uppercase and lowercase letters",
      "Include numbers and special characters",
      "Avoid dictionary words and personal information"
    ],
    difficulty: 'beginner'
  },
  {
    id: 2,
    question: "What is the biggest security risk of using the same password across multiple sites?",
    options: [
      "It's easier to remember",
      "If one site is breached, all your accounts are compromised",
      "It makes your accounts more secure",
      "It speeds up the login process"
    ],
    correctAnswer: 1,
    explanation: "Password reuse is dangerous because a breach on one site exposes all your other accounts using the same password.",
    tips: [
      "Use unique passwords for each account",
      "Use a password manager to generate and store passwords",
      "Prioritize unique passwords for important accounts",
      "Regularly update passwords for sensitive accounts"
    ],
    difficulty: 'beginner'
  },
  {
    id: 3,
    question: "Which of the following is NOT a good practice for password security?",
    options: [
      "Using a password manager",
      "Enabling two-factor authentication",
      "Writing passwords on a sticky note at your desk",
      "Using passphrases instead of single words"
    ],
    correctAnswer: 2,
    explanation: "Writing passwords on sticky notes makes them easily accessible to anyone who can see your workspace.",
    tips: [
      "Use a password manager for secure storage",
      "Enable two-factor authentication wherever possible",
      "Use passphrases with multiple words",
      "Never share passwords via email or messaging"
    ],
    difficulty: 'beginner'
  }
];

export const passwordScenarios: PasswordScenario[] = [
  {
    id: 1,
    title: "Weak Password Example",
    description: "A user creates a password for their email account.",
    passwordExample: "password123",
    isSecure: false,
    issues: [
      "Uses common dictionary word",
      "Contains predictable number sequence",
      "No special characters",
      "Too short"
    ],
    explanation: "This password is extremely weak and can be cracked in seconds by automated tools.",
    recommendations: [
      "Use a minimum of 12 characters",
      "Avoid common words and patterns",
      "Include uppercase, lowercase, numbers, and symbols",
      "Consider using a passphrase like 'Coffee&Muffin@Morning'"
    ],
    difficulty: 'beginner'
  },
  {
    id: 2,
    title: "Moderately Secure Password",
    description: "A user creates a password using common substitutions.",
    passwordExample: "P@ssw0rd2023!",
    isSecure: false,
    issues: [
      "Predictable character substitutions",
      "Common word structure",
      "Predictable year addition",
      "Still relatively short"
    ],
    explanation: "While better than the first example, this password uses predictable patterns that attackers know about.",
    recommendations: [
      "Avoid common substitutions like @ for a or 0 for o",
      "Don't use predictable patterns",
      "Make it longer and more random",
      "Use a password manager to generate truly random passwords"
    ],
    difficulty: 'beginner'
  },
  {
    id: 3,
    title: "Strong Password Example",
    description: "A user creates a secure password using a passphrase approach.",
    passwordExample: "Tr0ub4dor&3",
    isSecure: true,
    issues: [],
    explanation: "This password combines length, character variety, and unpredictability.",
    recommendations: [
      "Use this as a template for creating strong passwords",
      "Consider using a password manager for even better security",
      "Enable two-factor authentication for added protection",
      "Regularly review and update important passwords"
    ],
    difficulty: 'intermediate'
  },
  {
    id: 4,
    title: "Password Reuse Scenario",
    description: "A user uses the same password for email, banking, and social media.",
    passwordExample: "MySecret123!",
    isSecure: false,
    issues: [
      "Password reuse across multiple accounts",
      "If one service is breached, all accounts are compromised",
      "No defense against credential stuffing attacks",
      "Single point of failure for security"
    ],
    explanation: "Using the same password everywhere creates a domino effect where one breach compromises everything.",
    recommendations: [
      "Use unique passwords for each account",
      "Prioritize unique passwords for financial and email accounts",
      "Use a password manager to handle multiple complex passwords",
      "Enable two-factor authentication on important accounts"
    ],
    difficulty: 'beginner'
  }
];

export const passwordBestPractices = [
  {
    category: "Creation",
    practices: [
      "Use at least 12-16 characters",
      "Mix uppercase and lowercase letters",
      "Include numbers and special characters",
      "Avoid dictionary words and personal information",
      "Consider using passphrases with random words"
    ]
  },
  {
    category: "Management",
    practices: [
      "Use a password manager",
      "Enable two-factor authentication",
      "Use unique passwords for each account",
      "Regularly update passwords for sensitive accounts",
      "Monitor for data breaches affecting your accounts"
    ]
  },
  {
    category: "Storage",
    practices: [
      "Never write passwords on paper in visible locations",
      "Use encrypted password managers",
      "Don't share passwords via email or messaging",
      "Use biometric authentication when available",
      "Enable hardware security keys for high-value accounts"
    ]
  }
];
export interface SocialEngineeringScenario {
  id: number;
  title: string;
  description: string;
  context: string;
  attackerGoal: string;
  tactics: string[];
  redFlags: string[];
  correctResponse: string;
  explanation: string;
  preventionTips: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface SocialEngineeringQuestion {
  id: number;
  scenario: SocialEngineeringScenario;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  tips: string[];
}

export const socialEngineeringScenarios: SocialEngineeringScenario[] = [
  {
    id: 1,
    title: "The Urgent IT Request",
    description: "You receive an email from 'IT Support' stating your computer has been infected and needs immediate attention.",
    context: "Working in your office, you get an unexpected email",
    attackerGoal: "Gain access to your computer or credentials",
    tactics: [
      "Creating urgency and fear",
      "Impersonating IT department",
      "Requesting immediate action",
      "Providing malicious links or downloads"
    ],
    redFlags: [
      "Unexpected security warnings",
      "Urgent language demanding immediate action",
      "Links or downloads in the email",
      "Generic sender information"
    ],
    correctResponse: "Contact IT department through official channels to verify the request",
    explanation: "Legitimate IT departments will never send security patches or urgent requests via email links.",
    preventionTips: [
      "Always verify unexpected IT requests through official channels",
      "Never click on security links in emails",
      "Report suspicious emails to your IT department",
      "Be suspicious of urgent requests that bypass normal procedures"
    ],
    difficulty: 'beginner'
  },
  {
    id: 2,
    title: "The Friendly Colleague",
    description: "Someone approaches you claiming to be a new employee who forgot their access badge.",
    context: "Entering your office building",
    attackerGoal: "Gain unauthorized physical access to secure areas",
    tactics: [
      "Building rapport and appearing friendly",
      "Claiming to be a new employee",
      "Asking for help with access",
      "Creating a sense of obligation"
    ],
    redFlags: [
      "No visible employee badge",
      "Vague job description",
      "Asking for access to restricted areas",
      "Appearing too friendly or pushy"
    ],
    correctResponse: "Direct them to reception or security to verify their identity",
    explanation: "Never provide access to strangers, even if they seem friendly or legitimate.",
    preventionTips: [
      "Never share your access badge with anyone",
      "Direct visitors to reception or security",
      "Be suspicious of people asking for access help",
      "Report suspicious individuals to security"
    ],
    difficulty: 'beginner'
  },
  {
    id: 3,
    title: "The Prize Winner",
    description: "You receive a call claiming you've won a prize but need to provide personal information to claim it.",
    context: "Phone call at home or work",
    attackerGoal: "Obtain personal information for identity theft",
    tactics: [
      "Creating excitement about winning",
      "Requesting personal information",
      "Creating urgency to claim the prize",
      "Asking for payment to receive the prize"
    ],
    redFlags: [
      "Unexpected prize notifications",
      "Requests for personal information",
      "Requests for payment to receive prizes",
      "Pressure to act immediately"
    ],
    correctResponse: "Hang up and do not provide any personal information",
    explanation: "Legitimate prize notifications never require payment or extensive personal information over the phone.",
    preventionTips: [
      "Never provide personal information to unsolicited callers",
      "Legitimate prizes don't require payment to claim",
      "Verify prize claims independently",
      "Trust your instincts if something seems too good to be true"
    ],
    difficulty: 'beginner'
  },
  {
    id: 4,
    title: "The Vendor Verification",
    description: "Someone calls claiming to be from a vendor your company uses, asking for account details.",
    context: "Phone call at work",
    attackerGoal: "Obtain account credentials or sensitive business information",
    tactics: [
      "Impersonating known vendors",
      "Asking for account verification",
      "Creating a sense of urgency",
      "Requesting sensitive information"
    ],
    redFlags: [
      "Unsolicited calls requesting information",
      "Asking for sensitive account details",
      "Pressure to provide information quickly",
      "Vague explanations for why information is needed"
    ],
    correctResponse: "Verify the caller's identity through official company channels",
    explanation: "Always verify the identity of callers claiming to be from vendors before sharing any information.",
    preventionTips: [
      "Verify vendor calls through official company contacts",
      "Never provide sensitive information over unsolicited calls",
      "Follow company procedures for vendor verification",
      "Report suspicious vendor calls to management"
    ],
    difficulty: 'intermediate'
  }
];

export const socialEngineeringQuestions: SocialEngineeringQuestion[] = [
  {
    id: 1,
    scenario: socialEngineeringScenarios[0],
    question: "What should you do if you receive an urgent email claiming your computer is infected?",
    options: [
      "Click the provided link immediately to fix the issue",
      "Forward the email to your manager for approval",
      "Call IT department using the official phone number",
      "Ignore the email completely"
    ],
    correctAnswer: 2,
    explanation: "Always verify IT requests through official channels. Never click on links in unexpected security emails.",
    tips: [
      "Contact IT through official phone numbers or in person",
      "Report suspicious emails to your IT department",
      "Never click on security links in emails",
      "Be suspicious of urgent requests that bypass normal procedures"
    ]
  },
  {
    id: 2,
    scenario: socialEngineeringScenarios[1],
    question: "What is the best response when someone asks you to hold the door for them because they forgot their badge?",
    options: [
      "Help them by holding the door open",
      "Ask them to show ID and call security",
      "Tell them you don't have access to that area",
      "Ignore them and walk away"
    ],
    correctAnswer: 1,
    explanation: "Always verify identity through proper channels. Never provide access to strangers.",
    tips: [
      "Direct visitors to reception or security",
      "Never share your access badge with anyone",
      "Be suspicious of people asking for access help",
      "Report suspicious individuals to security"
    ]
  },
  {
    id: 3,
    scenario: socialEngineeringScenarios[2],
    question: "How should you respond to a call claiming you've won a prize but need to pay fees to claim it?",
    options: [
      "Provide the requested payment information",
      "Ask for more details about the prize",
      "Hang up immediately",
      "Give them your personal information to verify"
    ],
    correctAnswer: 2,
    explanation: "Legitimate prizes never require payment. Always hang up on prize scams.",
    tips: [
      "Never pay fees to claim prizes",
      "Hang up on unsolicited prize calls",
      "Verify prize claims independently",
      "Trust your instincts if something seems too good to be true"
    ]
  }
];

export const socialEngineeringDefenseStrategies = [
  {
    category: "Awareness",
    strategies: [
      "Be suspicious of unsolicited requests",
      "Verify identities before providing information",
      "Trust your instincts if something feels wrong",
      "Stay informed about common social engineering tactics"
    ]
  },
  {
    category: "Verification",
    strategies: [
      "Always verify through independent channels",
      "Use official phone numbers and websites",
      "Confirm requests with supervisors when appropriate",
      "Follow company security procedures"
    ]
  },
  {
    category: "Response",
    strategies: [
      "Don't feel pressured to respond immediately",
      "Ask questions to verify legitimacy",
      "Report suspicious attempts to security",
      "Document details of suspicious interactions"
    ]
  }
];
import { PhishingScenario } from '@/src/lib/interfaces/data';

export interface PhishingTestQuestion {
  id: number;
  scenario: PhishingScenario;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  preventionTips: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export const phishingTestQuestions: PhishingTestQuestion[] = [
  {
    id: 1,
    scenario: {
      id: 1,
      type: "email",
      category: "traditional",
      title: "Account Suspension Notice",
      content: "Your email account will be suspended in 24 hours due to suspicious activity. Click here to verify your account immediately: http://gmail-security-check.net/verify",
      sender: "security@gmail.com",
      context: "Received in your work email inbox",
      isPhishing: true,
      difficulty: "easy",
      redFlags: ["Urgent deadline", "Suspicious URL domain", "Generic greeting", "Threatening language"],
      explanation: "This is a classic phishing email using urgency and fear tactics. The URL domain is fake (gmail-security-check.net instead of gmail.com).",
      preventionTips: [
        "Always check the sender's email domain carefully",
        "Hover over links to see the real destination",
        "Google/Gmail will never ask you to verify via email links",
        "When in doubt, log in directly through the official website"
      ]
    },
    question: "What is the most suspicious element in this email?",
    options: [
      "The urgent 24-hour deadline",
      "The suspicious URL domain",
      "The generic greeting",
      "The threatening language"
    ],
    correctAnswer: 1,
    explanation: "The URL domain 'gmail-security-check.net' is not the official Google domain. Always verify URLs before clicking.",
    preventionTips: [
      "Check the sender's email domain carefully",
      "Hover over links to see the real destination",
      "Never click on urgent security links in emails",
      "Log in directly through official websites"
    ],
    difficulty: 'beginner'
  },
  {
    id: 2,
    scenario: {
      id: 2,
      type: "sms",
      category: "traditional",
      title: "Package Delivery Failed",
      content: "Royal Mail: Your package delivery failed. Reschedule delivery and pay £2.99 fee: https://royalmail-redelivery.co.uk/track/AB123456",
      sender: "RoyalMail",
      context: "Text message to your mobile phone",
      isPhishing: true,
      difficulty: "easy",
      redFlags: ["Unexpected delivery", "Payment request", "Suspicious URL", "Generic tracking number"],
      explanation: "Fake delivery scams are very common. Royal Mail doesn't charge redelivery fees via text, and the URL is not the official domain.",
      preventionTips: [
        "Check if you're actually expecting a delivery",
        "Royal Mail uses royalmail.com, not other domains",
        "Never pay unexpected fees via text message links",
        "Contact Royal Mail directly if unsure"
      ]
    },
    question: "How can you verify if this delivery message is legitimate?",
    options: [
      "Click the link to check your package status",
      "Reply to the text message with your tracking number",
      "Check the Royal Mail official website directly",
      "Call the number provided in the text"
    ],
    correctAnswer: 2,
    explanation: "Always check official websites directly instead of clicking links in suspicious messages.",
    preventionTips: [
      "Check if you're actually expecting a delivery",
      "Use official websites to track packages",
      "Never pay fees through text message links",
      "Contact companies directly through official channels"
    ],
    difficulty: 'beginner'
  },
  {
    id: 3,
    scenario: {
      id: 4,
      type: "email",
      category: "traditional",
      title: "Legitimate Bank Communication",
      content: "Your monthly statement is now available. Log in to your online banking to view your statement. If you have questions, call us at 0800 123 4567.",
      sender: "statements@lloydsbank.co.uk",
      context: "Monthly email from your actual bank",
      isPhishing: false,
      difficulty: "easy",
      redFlags: [],
      legitimateAlternative: "This is a legitimate communication",
      explanation: "This is a genuine bank communication. It doesn't ask for personal information, uses the correct domain, and provides official contact information.",
      preventionTips: [
        "Legitimate banks use their official domains",
        "They don't ask for passwords or PINs via email",
        "They provide official phone numbers you can verify",
        "Monthly statements are routine communications"
      ]
    },
    question: "What makes this email legitimate compared to phishing attempts?",
    options: [
      "It uses the correct bank domain",
      "It doesn't ask for personal information",
      "It provides official contact information",
      "All of the above"
    ],
    correctAnswer: 3,
    explanation: "Legitimate emails use official domains, don't request sensitive information, and provide verifiable contact details.",
    preventionTips: [
      "Check that the sender uses the official company domain",
      "Legitimate companies don't ask for passwords via email",
      "Always verify contact information independently",
      "Be cautious of urgent requests for personal information"
    ],
    difficulty: 'beginner'
  }
];

export const beginnerPhishingScenarios: PhishingScenario[] = [
  {
    id: 1,
    type: "email",
    category: "traditional",
    title: "Account Suspension Notice",
    content: "Your email account will be suspended in 24 hours due to suspicious activity. Click here to verify your account immediately: http://gmail-security-check.net/verify",
    sender: "security@gmail.com",
    context: "Received in your work email inbox",
    isPhishing: true,
    difficulty: "easy",
    redFlags: ["Urgent deadline", "Suspicious URL domain", "Generic greeting", "Threatening language"],
    explanation: "This is a classic phishing email using urgency and fear tactics. The URL domain is fake (gmail-security-check.net instead of gmail.com).",
    preventionTips: [
      "Always check the sender's email domain carefully",
      "Hover over links to see the real destination",
      "Google/Gmail will never ask you to verify via email links",
      "When in doubt, log in directly through the official website"
    ]
  },
  {
    id: 2,
    type: "sms",
    category: "traditional",
    title: "Package Delivery Failed",
    content: "Royal Mail: Your package delivery failed. Reschedule delivery and pay £2.99 fee: https://royalmail-redelivery.co.uk/track/AB123456",
    sender: "RoyalMail",
    context: "Text message to your mobile phone",
    isPhishing: true,
    difficulty: "easy",
    redFlags: ["Unexpected delivery", "Payment request", "Suspicious URL", "Generic tracking number"],
    explanation: "Fake delivery scams are very common. Royal Mail doesn't charge redelivery fees via text, and the URL is not the official domain.",
    preventionTips: [
      "Check if you're actually expecting a delivery",
      "Royal Mail uses royalmail.com, not other domains",
      "Never pay unexpected fees via text message links",
      "Contact Royal Mail directly if unsure"
    ]
  },
  {
    id: 3,
    type: "email",
    category: "traditional",
    title: "HMRC Tax Refund",
    content: "You are entitled to a tax refund of £847.32. To claim your refund, please complete the secure form: https://hmrc-refunds.gov-uk.net/claim/ref847832",
    sender: "noreply@hmrc.gov.uk",
    context: "Email received during tax season",
    isPhishing: true,
    difficulty: "medium",
    redFlags: [
      "Unexpected refund",
      "Suspicious URL with extra domain",
      "No personal details",
      "Generic reference number"
    ],
    explanation: "HMRC scams are common during tax season. The URL uses 'gov-uk.net' instead of the official 'gov.uk' domain.",
    preventionTips: [
      "HMRC uses gov.uk domains only",
      "Check your actual tax status through official channels",
      "HMRC will contact you by post for important matters",
      "Be suspicious of unexpected refunds"
    ]
  },
  {
    id: 4,
    type: "email",
    category: "traditional",
    title: "Legitimate Bank Communication",
    content: "Your monthly statement is now available. Log in to your online banking to view your statement. If you have questions, call us at 0800 123 4567.",
    sender: "statements@lloydsbank.co.uk",
    context: "Monthly email from your actual bank",
    isPhishing: false,
    difficulty: "easy",
    redFlags: [],
    legitimateAlternative: "This is a legitimate communication",
    explanation: "This is a genuine bank communication. It doesn't ask for personal information, uses the correct domain, and provides official contact information.",
    preventionTips: [
      "Legitimate banks use their official domains",
      "They don't ask for passwords or PINs via email",
      "They provide official phone numbers you can verify",
      "Monthly statements are routine communications"
    ]
  }
];
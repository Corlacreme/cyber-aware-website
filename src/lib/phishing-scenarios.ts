export interface PhishingScenario {
  id: number
  type: "email" | "sms" | "call" | "social" | "video" | "qr" | "app" | "website"
  category: "traditional" | "ai_powered" | "emerging" | "social_engineering" | "insider_threats" | "supply_chain_attacks" | "iot_phishing" | "physical_phishing"
  title: string
  icon?: string
  content: string
  sender: string
  context: string
  isPhishing: boolean
  difficulty: "easy" | "medium" | "hard" | "expert"
  redFlags: string[]
  legitimateAlternative?: string
  aiTechnique?: string
  explanation: string
  preventionTips: string[]
}

export const phishingScenarios: PhishingScenario[] = [
  // Traditional Phishing
  {
    id: 1,
    type: "email",
    category: "traditional",
    title: "Account Suspension Notice",
    content:
      "Your email account will be suspended in 24 hours due to suspicious activity. Click here to verify your account immediately: http://gmail-security-check.net/verify",
    sender: "security@gmail.com",
    context: "Received in your work email inbox",
    isPhishing: true,
    difficulty: "easy",
    redFlags: ["Urgent deadline", "Suspicious URL domain", "Generic greeting", "Threatening language"],
    explanation:
      "This is a classic phishing email using urgency and fear tactics. The URL domain is fake (gmail-security-check.net instead of gmail.com).",
    preventionTips: [
      "Always check the sender's email domain carefully",
      "Hover over links to see the real destination",
      "Google/Gmail will never ask you to verify via email links",
      "When in doubt, log in directly through the official website",
    ],
  },
  {
    id: 2,
    type: "sms",
    category: "traditional",
    title: "Package Delivery Failed",
    content:
      "Royal Mail: Your package delivery failed. Reschedule delivery and pay £2.99 fee: https://royalmail-redelivery.co.uk/track/AB123456",
    sender: "RoyalMail",
    context: "Text message to your mobile phone",
    isPhishing: true,
    difficulty: "easy",
    redFlags: ["Unexpected delivery", "Payment request", "Suspicious URL", "Generic tracking number"],
    explanation:
      "Fake delivery scams are very common. Royal Mail doesn't charge redelivery fees via text, and the URL is not the official domain.",
    preventionTips: [
      "Check if you're actually expecting a delivery",
      "Royal Mail uses royalmail.com, not other domains",
      "Never pay unexpected fees via text message links",
      "Contact Royal Mail directly if unsure",
    ],
  },
  {
    id: 3,
    type: "email",
    category: "traditional",
    title: "HMRC Tax Refund",
    content:
      "You are entitled to a tax refund of £847.32. To claim your refund, please complete the secure form: https://hmrc-refunds.gov-uk.net/claim/ref847832",
    sender: "noreply@hmrc.gov.uk",
    context: "Email received during tax season",
    isPhishing: true,
    difficulty: "medium",
    redFlags: [
      "Unexpected refund",
      "Suspicious URL with extra domain",
      "No personal details",
      "Generic reference number",
    ],
    explanation:
      "HMRC scams are common during tax season. The URL uses 'gov-uk.net' instead of the official 'gov.uk' domain.",
    preventionTips: [
      "HMRC uses gov.uk domains only",
      "Check your actual tax status through official channels",
      "HMRC will contact you by post for important matters",
      "Be suspicious of unexpected refunds",
    ],
  },
  {
    id: 4,
    type: "email",
    category: "traditional",
    title: "Legitimate Bank Communication",
    content:
      "Your monthly statement is now available. Log in to your online banking to view your statement. If you have questions, call us at 0800 123 4567.",
    sender: "statements@lloydsbank.co.uk",
    context: "Monthly email from your actual bank",
    isPhishing: false,
    difficulty: "easy",
    redFlags: [],
    legitimateAlternative: "This is a legitimate communication",
    explanation:
      "This is a genuine bank communication. It doesn't ask for personal information, uses the correct domain, and provides official contact information.",
    preventionTips: [
      "Legitimate banks use their official domains",
      "They don't ask for passwords or PINs via email",
      "They provide official phone numbers you can verify",
      "Monthly statements are routine communications",
    ],
  },

  // AI-Powered Threats
  {
    id: 5,
    type: "call",
    category: "ai_powered",
    title: "AI Voice Cloning - Family Emergency",
    content:
      "Hi mum, it's me Sarah. I'm in trouble - I've been in a car accident and I'm at the police station. I need you to send £500 immediately to this account for bail money. Please don't call my normal number, they took my phone. The officer will give you the details.",
    sender: "Unknown Number",
    context: "Phone call with voice that sounds exactly like your daughter",
    isPhishing: true,
    difficulty: "expert",
    redFlags: ["Urgent money request", "Can't use normal contact", "Emotional manipulation", "Prevents verification"],
    aiTechnique: "Voice cloning using AI to replicate family member's voice",
    explanation:
      "AI voice cloning can now replicate anyone's voice from just a few seconds of audio from social media. This creates highly convincing family emergency scams.",
    preventionTips: [
      "Always verify through a known contact method",
      "Ask questions only the real person would know",
      "Hang up and call the person directly",
      "Be aware that voices can now be faked perfectly",
    ],
  },
  {
    id: 6,
    type: "email",
    category: "ai_powered",
    title: "Personalized LinkedIn Phishing",
    content:
      "Hi John, I saw your recent post about the marketing conference in Manchester. As a fellow marketing professional at TechCorp, I thought you'd be interested in this exclusive industry report about digital trends in the North West. Download here: https://marketing-insights-nw.com/report/john-smith",
    sender: "emma.wilson@techcorp-consulting.com",
    context: "Email referencing your actual LinkedIn posts and location",
    isPhishing: true,
    difficulty: "hard",
    redFlags: [
      "Too much personal knowledge",
      "Suspicious domain",
      "Unsolicited attachment",
      "Creates false connection",
    ],
    aiTechnique: "AI scraped your social media to create personalized content",
    explanation:
      "AI can now scrape social media profiles to create highly personalized phishing emails that reference your actual posts, location, and interests.",
    preventionTips: [
      "Be suspicious of unsolicited emails with personal details",
      "Verify the sender through official company channels",
      "Check if the domain matches the claimed company",
      "Limit personal information on social media",
    ],
  },
  {
    id: 7,
    type: "social",
    category: "ai_powered",
    title: "AI Chatbot Banking Scam",
    content:
      "WhatsApp message: 'Hello, this is Barclays Security. We've detected unusual activity on your account. For your security, please confirm your details with our automated system.' [Followed by a very convincing chatbot conversation asking for banking details]",
    sender: "Barclays Security",
    context: "WhatsApp message with AI chatbot responses",
    isPhishing: true,
    difficulty: "hard",
    redFlags: [
      "Unsolicited WhatsApp contact",
      "Requests for banking details",
      "Automated responses",
      "Not through official channels",
    ],
    aiTechnique: "AI chatbot trained to conduct convincing banking conversations",
    explanation:
      "AI chatbots can now conduct sophisticated conversations that feel human-like, making phone and messaging scams much more convincing.",
    preventionTips: [
      "Banks don't contact customers via WhatsApp",
      "Never share banking details through messaging apps",
      "Contact your bank directly through official numbers",
      "Be suspicious of automated security conversations",
    ],
  },
  {
    id: 8,
    type: "video",
    category: "ai_powered",
    title: "Deepfake CEO Wire Transfer",
    content:
      "Video call from your CEO: 'I need you to process an urgent wire transfer for £50,000 to our new supplier in Singapore. This is confidential - don't discuss with anyone else. I'll send the details via encrypted email.'",
    sender: "CEO (Video Call)",
    context: "Teams/Zoom call that looks and sounds exactly like your CEO",
    isPhishing: true,
    difficulty: "expert",
    redFlags: ["Urgent financial request", "Secrecy demands", "Unusual payment method", "No verification process"],
    aiTechnique: "Deepfake video and voice synthesis of company CEO",
    explanation:
      "Deepfake technology can now create convincing video calls of anyone, making business email compromise attacks extremely sophisticated.",
    preventionTips: [
      "Always verify large financial requests through multiple channels",
      "Establish code words or verification procedures with executives",
      "Be suspicious of urgent, secret financial requests",
      "Use official company procedures for wire transfers",
    ],
  },
  {
    id: 9,
    type: "social",
    category: "ai_powered",
    title: "AI-Generated Romance Scam",
    content:
      "Dating app profile with AI-generated photos and messages: 'I'm a doctor working overseas. I've fallen in love with you and want to visit, but I need help with travel expenses. Can you send £2,000? I'll pay you back when I arrive.'",
    sender: "Dr. Michael (Dating App)",
    context: "Months-long relationship on dating app with AI-generated person",
    isPhishing: true,
    difficulty: "expert",
    redFlags: ["Requests for money", "Can't meet in person", "Professional photos", "Emotional manipulation"],
    aiTechnique: "AI-generated profile photos and personalized romantic messages",
    explanation:
      "AI can now generate realistic photos and personalized romantic content, making romance scams much more convincing and harder to detect.",
    preventionTips: [
      "Never send money to someone you haven't met",
      "Video call before developing serious relationships",
      "Be suspicious of professional-quality photos",
      "Research reverse image searches on profile photos",
    ],
  },
  {
    id: 10,
    type: "call",
    category: "ai_powered",
    title: "AI Tech Support Scam",
    content:
      "Phone call with perfect English accent: 'This is Microsoft Technical Support. Our systems show your computer has been infected with malware. I can help you fix this remotely. Please download TeamViewer and give me access to clean your system.'",
    sender: "Microsoft Support",
    context: "Professional-sounding call with AI-enhanced voice",
    isPhishing: true,
    difficulty: "medium",
    redFlags: [
      "Unsolicited tech support",
      "Remote access request",
      "Urgent computer problems",
      "Not through official channels",
    ],
    aiTechnique: "AI voice enhancement to sound more professional and trustworthy",
    explanation:
      "AI can enhance voices to sound more professional and trustworthy, making tech support scams more convincing than ever.",
    preventionTips: [
      "Microsoft doesn't make unsolicited support calls",
      "Never give remote access to unknown callers",
      "Hang up and contact official support if concerned",
      "Be suspicious of urgent computer security warnings",
    ],
  },
  {
    id: 11,
    type: "website",
    category: "ai_powered",
    title: "Fake Government Investment Scheme",
    content:
      "Professional website: 'UK Government Green Energy Investment Scheme - Earn 15% guaranteed returns. As seen on BBC News. Limited time offer for UK residents. Invest now with your National Insurance number and bank details.'",
    sender: "gov-investment-scheme.co.uk",
    context: "Professional website with AI-generated news articles and testimonials",
    isPhishing: true,
    difficulty: "hard",
    redFlags: ["Too good to be true returns", "Fake government domain", "Requests for NI number", "Pressure tactics"],
    aiTechnique: "AI-generated fake news articles and testimonials",
    explanation:
      "AI can generate convincing fake news articles and testimonials to support investment scams, making them appear legitimate.",
    preventionTips: [
      "Government investment schemes use official .gov.uk domains",
      "Research any investment through official government websites",
      "Be suspicious of guaranteed high returns",
      "Never share National Insurance numbers for investments",
    ],
  },

  // Emerging Threats
  {
    id: 12,
    type: "qr",
    category: "emerging",
    title: "QR Code Menu Phishing",
    content:
      "QR code on restaurant table leads to a menu website that asks: 'For contactless ordering, please enter your card details to start a tab. We'll only charge for what you order.'",
    sender: "Restaurant QR Code",
    context: "QR code sticker on restaurant table",
    isPhishing: true,
    difficulty: "medium",
    redFlags: [
      "Requests payment upfront",
      "Not official restaurant branding",
      "Suspicious URL",
      "No staff verification",
    ],
    explanation:
      "Criminals place fake QR codes over legitimate ones to steal payment information. Always verify QR codes with restaurant staff.",
    preventionTips: [
      "Ask staff to verify QR codes before scanning",
      "Check the URL after scanning before entering details",
      "Be suspicious of upfront payment requests",
      "Use official restaurant apps when possible",
    ],
  },
  {
    id: 13,
    type: "app",
    category: "emerging",
    title: "Fake Banking App Update",
    content:
      "Pop-up notification: 'Critical Security Update Required - Your Lloyds Banking App needs an urgent security update. Download now to protect your account.' Links to fake app store page.",
    sender: "Lloyds Bank App",
    context: "Pop-up on your phone while browsing",
    isPhishing: true,
    difficulty: "medium",
    redFlags: [
      "Urgent security update",
      "Not from official app store",
      "Pop-up notification",
      "Suspicious download link",
    ],
    explanation:
      "Fake app updates can install malware or steal banking credentials. Always update apps through official app stores only.",
    preventionTips: [
      "Only update apps through official app stores",
      "Banks don't send update notifications via pop-ups",
      "Check app store directly for legitimate updates",
      "Be suspicious of urgent security update requests",
    ],
  },

  // Social Engineering
  {
    id: 14,
    type: "social",
    category: "social_engineering",
    title: "Instagram Crypto Investment",
    content:
      "Instagram DM from attractive profile: 'I've made £10,000 this month trading Bitcoin with this amazing system. My mentor is accepting 5 new students. Want to join? Just send £500 to get started and I'll add you to the private group.'",
    sender: "@cryptoqueen_lifestyle",
    context: "Direct message on Instagram with luxury lifestyle photos",
    isPhishing: true,
    difficulty: "medium",
    redFlags: ["Get rich quick scheme", "Upfront payment required", "Exclusive opportunity", "Lifestyle manipulation"],
    explanation:
      "Social media investment scams use fake lifestyle imagery and testimonials to lure victims into cryptocurrency and trading scams.",
    preventionTips: [
      "Be suspicious of unsolicited investment opportunities",
      "Research any investment thoroughly",
      "Never send money for 'exclusive' opportunities",
      "Remember: if it sounds too good to be true, it probably is",
    ],
  },
  {
    id: 15,
    type: "social",
    category: "social_engineering",
    title: "Legitimate LinkedIn Job Opportunity",
    content:
      "LinkedIn message: 'Hi, I'm a recruiter at Deloitte. I saw your profile and think you'd be perfect for a Senior Analyst role we have open. The salary is £45,000-55,000. Would you be interested in a brief call to discuss? You can verify my profile and contact Deloitte directly.'",
    sender: "Sarah Johnson - Deloitte Recruiter",
    context: "LinkedIn message from verified recruiter profile",
    isPhishing: false,
    difficulty: "medium",
    redFlags: [],
    legitimateAlternative: "This appears to be a legitimate job opportunity",
    explanation:
      "This is likely legitimate - the recruiter provides verification methods, realistic salary, and doesn't ask for money or personal information upfront.",
    preventionTips: [
      "Legitimate recruiters can be verified through company websites",
      "They don't ask for money or detailed personal information initially",
      "Salary ranges should be realistic for the role",
      "You can always contact the company directly to verify",
    ],
  },

  // Insider Threats
  {
    id: 16,
    type: "email",
    category: "insider_threats",
    title: "Urgent: Project File Access Needed",
    content:
      "Hi team, I'm working off-site and my access to the 'Project Dragon' folder has been revoked. Can someone from the project team please re-add me? My username is 'j.smith'. This is holding up the deadline.",
    sender: "david.jones@example-corp.com",
    context: "Email from a colleague in another department",
    isPhishing: true,
    difficulty: "hard",
    redFlags: ["Unusual request from colleague", "No formal IT ticket", "Sense of urgency related to deadline", "Potential for unauthorized access"],
    explanation:
      "This is a form of insider threat where a disgruntled or compromised employee account is used to gain access to sensitive information. The request circumvents normal IT procedures.",
    preventionTips: [
      "Verify unusual requests from colleagues via a different communication channel (e.g., a phone call).",
      "Always follow official IT procedures for access control.",
      "Report suspicious internal emails to IT security.",
    ],
  },
  {
    id: 17,
    type: "email",
    category: "insider_threats",
    title: "Action Required: Mandatory Security Training",
    content:
      "Hello, this is an automated reminder from HR. You are required to complete the annual security awareness training by the end of the month. Please access the training portal here: https://training.example-corp.com/login",
    sender: "hr-noreply@example-corp.com",
    context: "An internal email from the HR department.",
    isPhishing: false,
    difficulty: "easy",
    redFlags: [],
    legitimateAlternative: "This is a legitimate internal communication.",
    explanation:
      "Legitimate internal communications for training are common. The URL is on the company's official domain and the request is expected as part of corporate policy.",
    preventionTips: [
      "Check that the URL belongs to your company's domain.",
      "If in doubt, contact HR or IT through a known channel to verify the email.",
    ],
  },
  {
    id: 18,
    type: "social",
    category: "insider_threats",
    title: "Help with a report?",
    content:
      "Hey, I see we both work at ExampleCorp. I'm really struggling with the Q3 financial report. I saw you're in the finance team. Could you possibly send me a copy of last quarter's report so I can get the formatting right? My email is 'sarah.c@example-corp-external.com'.",
    sender: "Sarah (LinkedIn)",
    context: "A LinkedIn message from someone claiming to be a colleague.",
    isPhishing: true,
    difficulty: "medium",
    redFlags: ["Request for sensitive documents", "Using an external email address", "Building rapport based on shared employer"],
    explanation:
      "This is social engineering attempting to exploit an employee's willingness to help a colleague, but the external email address is a major red flag.",
    preventionTips: [
      "Never send company documents to non-company email addresses.",
      "Verify the identity of the person through internal channels (like company directory or intranet) before sharing any information.",
    ],
  },

  // Supply Chain Attacks
  {
    id: 19,
    type: "email",
    category: "supply_chain_attacks",
    title: "Action Required: Update Your WebApss Plugin",
    content:
      "Dear Customer, a critical vulnerability has been found in the WebApss Analytics plugin you use on your website. Please update immediately by downloading the patch from this link: http://webapss-patch.com/update.zip",
    sender: "security@webapss.com",
    context: "Email to a website administrator.",
    isPhishing: true,
    difficulty: "hard",
    redFlags: ["Urgent vulnerability patch", "Link to a non-official domain", "Direct download of a zip file"],
    explanation:
      "This is a supply chain attack. The email appears to be from a trusted software vendor, but the link points to a malicious site to distribute malware.",
    preventionTips: [
      "Always download updates from the official vendor website or through the official update mechanism in the software itself.",
      "Be wary of direct download links in emails.",
      "Verify vulnerability claims on the vendor's official security bulletin page.",
    ],
  },
  {
    id: 20,
    type: "email",
    category: "supply_chain_attacks",
    title: "Invoice Overdue",
    content:
      "Hi, This is a reminder that invoice #INV-2023-789 from our supplier 'Global Office Supplies' is overdue. Please find the invoice attached and process the payment to the new bank details included. Regards, Accounts Payable.",
    sender: "accounts@your-company-name.com",
    context: "An internal looking email about a supplier invoice.",
    isPhishing: true,
    difficulty: "expert",
    redFlags: ["Change of bank details for a supplier", "Unexpected overdue notice", "Generic 'Accounts Payable' sender"],
    explanation:
      "This is a sophisticated attack where a cybercriminal impersonates a supplier to divert a payment. They may have compromised the supplier's email or are simply spoofing it.",
    preventionTips: [
      "Always verbally confirm any change in payment details with a known contact at the supplier.",
      "Have a multi-person approval process for payments and changes to supplier details.",
    ],
  },
  {
    id: 21,
    type: "website",
    category: "supply_chain_attacks",
    title: "Legitimate Software Update Notification",
    content:
      "A new version of NodeJS (v20.10.0) is available. Please update your development environments. You can download it from the official site: https://nodejs.org/",
    sender: "Internal Developer Portal",
    context: "A notification on the company's internal developer portal.",
    isPhishing: false,
    difficulty: "easy",
    redFlags: [],
    legitimateAlternative: "This is a legitimate update notification.",
    explanation:
      "This is a legitimate notification. It directs users to the official website and is posted on a trusted internal platform.",
    preventionTips: ["Always use official sources for software downloads.", "Follow internal procedures for updating development tools."],
  },

  // IoT Phishing
  {
    id: 22,
    type: "email",
    category: "iot_phishing",
    title: "Your Smart Fridge is Offline",
    content:
      "We've detected that your Samsung Family Hub smart fridge is offline. To reconnect and ensure your food is safe, please log in to your Samsung account here: http://samsung-smart-home.io/login",
    sender: "support@samsung-smarthome.com",
    context: "An email about your smart appliance.",
    isPhishing: true,
    difficulty: "medium",
    redFlags: ["Urgent warning about a smart device", "Suspicious domain", "Request to log in via a link"],
    explanation:
      "As more devices connect to the internet, phishing attacks targeting IoT devices will become more common. This email uses a fake domain to steal your Samsung account credentials.",
    preventionTips: [
      "Use the official mobile app or website to manage your IoT devices.",
      "Be skeptical of urgent warnings from IoT device manufacturers sent via email.",
    ],
  },
  {
    id: 23,
    type: "sms",
    category: "iot_phishing",
    title: "Smart Security Alert",
    content: "Ring Alert: Motion detected at your front door. View footage now: http://ring-live-feed.net/A87BC",
    sender: "Ring",
    context: "An SMS alert about your smart doorbell.",
    isPhishing: true,
    difficulty: "medium",
    redFlags: ["SMS from an unofficial source", "Suspicious link for live feed", "Generic alert"],
    explanation:
      "A fake alert from a smart security device trying to get you to click a malicious link. The official Ring app would send a push notification, not an SMS with a strange link.",
    preventionTips: [
      "Rely on official app notifications for smart security alerts.",
      "Do not click links in SMS messages claiming to be from your security provider.",
    ],
  },
  {
    id: 24,
    type: "app",
    category: "iot_phishing",
    title: "Legitimate Smart Thermostat Alert",
    content: "Nest Alert: Your home temperature has dropped below 15°C. Would you like to turn on the heating?",
    sender: "Nest App",
    context: "A push notification from your smart thermostat app.",
    isPhishing: false,
    difficulty: "easy",
    redFlags: [],
    legitimateAlternative: "This is a legitimate alert from an IoT device app.",
    explanation: "This is a typical legitimate alert from a smart home device, delivered through the official, secure app.",
    preventionTips: ["Manage IoT devices through their official apps.", "Be familiar with the types of notifications your smart devices send."],
  },

  // Physical Phishing
  {
    id: 25,
    type: "qr",
    category: "physical_phishing",
    title: "Free Parking Scam",
    content:
      "A sticker on a parking meter with a QR code that says 'Pay for parking here and get 50% off!'. The QR code leads to a convincing but fake payment website.",
    sender: "Parking Meter Sticker",
    context: "A QR code found in a public place.",
    isPhishing: true,
    difficulty: "medium",
    redFlags: ["Offer too good to be true", "Unofficial QR code sticker", "Asks for payment details"],
    explanation:
      "This is 'quishing' (QR code phishing) in a physical setting. Scammers place malicious QR codes in public places to steal money or credentials.",
    preventionTips: [
      "Be wary of QR codes in public places.",
      "Use official payment methods for services like parking.",
      "Check the URL after scanning a QR code before entering any information.",
    ],
  },
  {
    id: 26,
    type: "social",
    category: "physical_phishing",
    title: "'IT Support' at the Office",
    content:
      "A person in a generic 'IT Support' t-shirt comes to your desk and says 'Hi, we're doing mandatory hardware security updates. I need your password to run the update on your machine.'",
    sender: "Person at your desk",
    context: "An unexpected visit to your desk at work.",
    isPhishing: true,
    difficulty: "hard",
    redFlags: ["Asking for your password in person", "No prior notification of the visit", "Generic uniform"],
    explanation: "This is a physical phishing attempt. A real IT professional will never ask for your password.",
    preventionTips: [
      "Never give your password to anyone.",
      "Always ask for identification and verify with your IT department if you receive an unexpected visit.",
      "Report any suspicious individuals to security.",
    ],
  },
  {
    id: 27,
    type: "social",
    category: "physical_phishing",
    title: "Legitimate Visitor at Reception",
    content: "You receive a call from reception: 'Hi, a courier from 'City Sprint' is here with a package for you. Can you come down and sign for it?'",
    sender: "Reception",
    context: "A call from your office reception.",
    isPhishing: false,
    difficulty: "easy",
    redFlags: [],
    legitimateAlternative: "This is a legitimate request.",
    explanation: "This is a normal and legitimate business process. The request comes through a trusted channel (reception) and follows standard procedure.",
    preventionTips: ["Follow your company's procedures for visitors and deliveries."],
  },

  // Additional Scenarios
  {
    id: 28,
    type: "email",
    category: "traditional",
    title: "You have a new e-card!",
    content: "A friend has sent you an e-card! View your card here: http://ecard-greetings.biz/card/8A9B7C",
    sender: "greetings@ecard-greetings.biz",
    context: "An email that looks like it's from a greeting card company.",
    isPhishing: true,
    difficulty: "easy",
    redFlags: ["Generic greeting", "Suspicious domain", "Unexpected e-card"],
    explanation: "E-card scams are a classic way to distribute malware. The link will likely lead to a malicious download.",
    preventionTips: [
      "Be cautious of e-cards from unknown senders or with suspicious links.",
      "Hover over the link to see the real destination.",
    ],
  },
  {
    id: 29,
    type: "website",
    category: "emerging",
    title: "Free Wi-Fi Login",
    content:
      "You are at a coffee shop and connect to a Wi-Fi network called 'CoffeeShop_Free_WiFi'. A login page appears that looks like the coffee shop's brand, asking for your email and password to connect.",
    sender: "Fake Wi-Fi Captive Portal",
    context: "Connecting to public Wi-Fi.",
    isPhishing: true,
    difficulty: "medium",
    redFlags: ["Unsecured Wi-Fi network", "Login page asking for a password (not just accepting terms)", "Slightly off branding"],
    explanation:
      "This is an 'evil twin' attack. A hacker has set up a fake Wi-Fi network that looks legitimate to capture the credentials of users trying to connect.",
    preventionTips: [
      "Be cautious when connecting to public Wi-Fi.",
      "Prefer to use your mobile data if you need to access sensitive accounts.",
      "Use a VPN on public Wi-Fi.",
    ],
  },
  {
    id: 30,
    type: "social",
    category: "social_engineering",
    title: "Charity Donation Scam",
    content:
      "Following a recent natural disaster that was in the news, you receive a direct message on Twitter with a link to a GoFundMe page: 'Please help the victims of the recent earthquake. Every little bit helps. [link to GoFundMe]'",
    sender: "A random Twitter user",
    context: "A direct message on social media after a major news event.",
    isPhishing: true,
    difficulty: "medium",
    redFlags: ["Unsolicited donation request", "Link from an unknown source", "Emotional appeal based on current events"],
    explanation:
      "Scammers often exploit tragedies to solicit fake donations. While the GoFundMe link itself might look real, the campaign could be fraudulent.",
    preventionTips: [
      "Donate to well-known, reputable charities directly through their websites.",
      "Be skeptical of unsolicited donation requests on social media.",
    ],
  },
  {
    id: 31,
    type: "email",
    category: "traditional",
    title: "Your subscription is expiring",
    content: "Your Norton Antivirus subscription has expired. To continue protecting your computer, please renew now by clicking here: http://norton-renewal-service.com",
    sender: "support@norton.com",
    context: "An email about a software subscription.",
    isPhishing: true,
    difficulty: "easy",
    redFlags: ["Generic greeting", "Suspicious domain", "Sense of urgency"],
    explanation: "A fake renewal notice for a popular software. The domain is not the official Norton domain.",
    preventionTips: ["Go to the official website of the software to manage your subscription.", "Do not click on renewal links in emails."]
  },
  {
    id: 32,
    type: "email",
    category: "traditional",
    title: "Your Amazon.co.uk order has dispatched",
    content: "Hello, Your order #202-1234567-1234567 has been dispatched. You can track your package here: [link to amazon.co.uk]",
    sender: "auto-confirm@amazon.co.uk",
    context: "An email about an order you placed.",
    isPhishing: false,
    difficulty: "easy",
    redFlags: [],
    legitimateAlternative: "This is a legitimate email from Amazon.",
    explanation: "This is a standard order dispatch notification from a legitimate retailer. The link goes to the correct domain.",
    preventionTips: ["Check that you have recently placed an order.", "Ensure the links go to the official website."]
  },
  {
    id: 33,
    type: "video",
    category: "ai_powered",
    title: "AI-Generated Fake News",
    content: "A video shared on social media shows a well-known politician making a controversial statement. The video looks real, but the audio is slightly out of sync.",
    sender: "Shared on Facebook",
    context: "A video in your social media feed.",
    isPhishing: true,
    difficulty: "hard",
    redFlags: ["Sensational content", "Slight audio/video desynchronization", "No source from a reputable news organization"],
    aiTechnique: "Deepfake video used to create a fake news story.",
    explanation: "Deepfakes can be used to create convincing but fake videos to spread misinformation. Always check the source of sensational videos.",
    preventionTips: ["Look for a reputable news source reporting the same story.", "Be critical of videos shared on social media.", "Check for signs of a deepfake, such as unnatural facial movements or audio sync issues."]
  },
  {
    id: 34,
    type: "email",
    category: "ai_powered",
    title: "Highly-Targeted Spear Phishing",
    content: "Hi Jane, following our conversation at the conference last week, here is the document I promised to send you about our Q4 strategy. The password is 'ProjectX2023'. [attachment: Q4_Strategy.zip]",
    sender: "kevin.m@partner-company.com",
    context: "An email from a person you recently met.",
    isPhishing: true,
    difficulty: "expert",
    redFlags: ["Unexpected attachment", "Password in the email body", "Generic attachment name"],
    aiTechnique: "AI could be used to gather information about your recent activities and contacts to craft this convincing email.",
    explanation: "This is a highly-targeted spear phishing attack that uses social engineering. The attachment is likely malware.",
    preventionTips: ["Be cautious with attachments from new contacts.", "Verify with the sender through another channel before opening attachments.", "Use a virus scanner on all attachments."]
  },
  {
    id: 35,
    type: "app",
    category: "emerging",
    title: "Malicious Mobile Game",
    content: "A new popular game in the app store is offering free in-game currency. To claim it, you just need to log in with your Facebook account.",
    sender: "A mobile game",
    context: "A popular game on the app store.",
    isPhishing: true,
    difficulty: "medium",
    redFlags: ["Offer too good to be true", "Requesting social media login for in-game rewards", "Many permissions requested by the app"],
    explanation: "Some mobile apps, especially free games, are designed to steal your credentials for other services. They lure you in with offers and then ask you to log in with your social media accounts.",
    preventionTips: ["Be cautious about what apps you download.", "Do not use your social media accounts to log in to untrusted apps.", "Check the permissions an app requests before installing."]
  },
  {
    id: 36,
    type: "qr",
    category: "emerging",
    title: "Legitimate QR Code for a Museum Exhibit",
    content: "A QR code next to a painting in a museum that says 'Scan to learn more about this artwork'. The QR code leads to the museum's official website with information about the painting.",
    sender: "Museum Exhibit",
    context: "A QR code in a museum.",
    isPhishing: false,
    difficulty: "easy",
    redFlags: [],
    legitimateAlternative: "This is a legitimate use of QR codes.",
    explanation: "Many museums and public places use QR codes to provide additional information. As long as the QR code leads to the official website, it is safe.",
    preventionTips: ["Check the URL after scanning a QR code to ensure it's the official website.", "Be cautious of QR codes in unsecured locations."]
  },
  {
    id: 37,
    type: "call",
    category: "social_engineering",
    title: "CEO Fraud (Whaling)",
    content: "You get a call from someone claiming to be the CEO's assistant. They say the CEO is in a meeting and needs you to urgently transfer £10,000 to a new client. They provide the bank details over the phone and stress the urgency and secrecy of the request.",
    sender: "CEO's Assistant (by phone)",
    context: "A phone call at work.",
    isPhishing: true,
    difficulty: "hard",
    redFlags: ["Urgent financial request", "Secrecy demands", "Pressure tactics", "Circumvents normal procedures"],
    explanation: "This is a 'whaling' attack, a type of phishing that targets high-level executives to trick them into making large payments. The urgency and secrecy are designed to prevent you from verifying the request.",
    preventionTips: ["Always verify large financial requests through multiple channels.", "Follow your company's official procedures for financial transactions.", "Be suspicious of urgent and secret requests."]
  },
  {
    id: 38,
    type: "social",
    category: "social_engineering",
    title: "USB Drop Attack",
    content: "You find a USB stick in the office car park. You plug it into your computer to see who it belongs to. A window pops up asking you to install a driver to view the files.",
    sender: "Found USB stick",
    context: "Finding a USB stick in a public place.",
    isPhishing: true,
    difficulty: "medium",
    redFlags: ["Found USB stick", "Prompts to install software", "Unusual pop-ups"],
    explanation: "This is a 'USB drop attack'. The USB stick is intentionally left for someone to find and plug in. It contains malware that will infect the computer.",
    preventionTips: ["Never plug in a USB stick that you find.", "Hand in any found USB sticks to your IT department.", "Disable autorun on your computer."]
  },
  {
    id: 39,
    type: "email",
    category: "insider_threats",
    title: "Leaving drinks - funny presentation",
    content: "Hi all, as it's my last day, I've put together a funny presentation with some memories of my time here. You can download it from my personal cloud storage here: [link to dropbox]",
    sender: "A departing colleague",
    context: "A farewell email from a colleague.",
    isPhishing: true,
    difficulty: "medium",
    redFlags: ["Link to personal cloud storage", "Unusual for a leaving email", "Potential for malware"],
    explanation: "A disgruntled employee could use their leaving email to distribute malware to their colleagues. The link to personal cloud storage is a red flag.",
    preventionTips: ["Be cautious of links from departing employees, especially to personal storage.", "Scan all downloads with antivirus software.", "Report any suspicious emails to IT."]
  },
  {
    id: 40,
    type: "email",
    category: "insider_threats",
    title: "Project Files for Handover",
    content: "Hi team, as I am leaving next week, I have uploaded all my project files to the shared 'Project Phoenix' folder on the company server for handover. Please let me know if you have any questions.",
    sender: "A departing colleague",
    context: "A farewell email from a colleague.",
    isPhishing: false,
    difficulty: "easy",
    redFlags: [],
    legitimateAlternative: "This is a legitimate handover email.",
    explanation: "This is a legitimate and professional handover email. The files are on the company's shared server, which is the correct procedure.",
    preventionTips: ["Always follow company procedures for file sharing and handover."]
  },
  {
    id: 41,
    type: "email",
    category: "supply_chain_attacks",
    title: "Updated Terms of Service for a supplier",
    content: "Dear client, we have updated our Terms of Service. Please click here to review and accept the new terms: [link to a fake website]",
    sender: "legal@your-supplier.com",
    context: "An email from a supplier.",
    isPhishing: true,
    difficulty: "medium",
    redFlags: ["Unexpected ToS update", "Link to a non-official website", "Asks for login to accept"],
    explanation: "A fake ToS update email from a compromised or impersonated supplier. The goal is to get you to log in to a fake website and steal your credentials.",
    preventionTips: ["Go to the supplier's official website to check for any updates.", "Do not click on links in unexpected emails about ToS changes."]
  },
  {
    id: 42,
    type: "website",
    category: "supply_chain_attacks",
    title: "Compromised open-source library",
    content: "You are a developer and you install a popular open-source library from a public repository like npm or PyPI. The library has been compromised and a new version contains malicious code that steals environment variables from your server.",
    sender: "A popular open-source library",
    context: "Installing a software package.",
    isPhishing: true,
    difficulty: "expert",
    redFlags: ["Unpinned dependency versions", "Not using a lockfile", "No security scanning of dependencies"],
    explanation: "This is a sophisticated supply chain attack where a popular library is compromised to distribute malware. It can be very difficult to detect.",
    preventionTips: ["Use lockfiles to pin dependency versions.", "Use a dependency scanning tool to check for known vulnerabilities.", "Be cautious when updating dependencies."]
  },
  {
    id: 43,
    type: "email",
    category: "iot_phishing",
    title: "Your smart TV needs a firmware update",
    content: "To get the latest features and security updates for your smart TV, please download the firmware update from this link and install it via USB: [link to a file sharing site]",
    sender: "support@samsung.com",
    context: "An email about your smart TV.",
    isPhishing: true,
    difficulty: "medium",
    redFlags: ["Manual firmware update via USB", "Download from a file sharing site", "Unexpected update email"],
    explanation: "Smart TVs usually update automatically over the internet. A request to manually download and install a firmware update from a non-official source is a major red flag.",
    preventionTips: ["Always use the built-in update functionality on your smart TV.", "Never download firmware from a third-party website."]
  },
  {
    id: 44,
    type: "app",
    category: "iot_phishing",
    title: "Smart plug energy usage report",
    content: "Your smart plug has generated a new energy usage report for the last month. You can view it in the app.",
    sender: "TP-Link Kasa App",
    context: "A notification from your smart home app.",
    isPhishing: false,
    difficulty: "easy",
    redFlags: [],
    legitimateAlternative: "This is a legitimate notification from your smart home app.",
    explanation: "This is a standard notification from a legitimate smart home app. It provides useful information and directs you to the secure app.",
    preventionTips: ["Use official apps to manage your smart home devices.", "Be familiar with the notifications your apps send."]
  },
  {
    id: 45,
    type: "social",
    category: "physical_phishing",
    title: "Tailgating into the office",
    content: "Someone is waiting by the office door and asks you to hold it open for them as they have forgotten their access card. They are carrying a laptop bag and look like they belong in the office.",
    sender: "A person at the office door",
    context: "Entering your office building.",
    isPhishing: true,
    difficulty: "medium",
    redFlags: ["Asking to be let in without an access card", "Taking advantage of politeness", "No visible ID"],
    explanation: "This is 'tailgating' or 'piggybacking'. It's a physical security breach where an unauthorized person follows an authorized person into a secure area.",
    preventionTips: ["Do not hold the door open for people you don't know.", "Ask them to use their own access card or go to reception.", "Report any suspicious individuals to security."]
  },
  {
    id: 46,
    type: "social",
    category: "physical_phishing",
    title: "Fire drill",
    content: "The fire alarm goes off and a fire warden in a high-vis jacket instructs everyone to evacuate the building via the nearest fire exit.",
    sender: "Fire Warden",
    context: "A fire alarm at work.",
    isPhishing: false,
    difficulty: "easy",
    redFlags: [],
    legitimateAlternative: "This is a legitimate safety procedure.",
    explanation: "This is a standard safety procedure. You should always follow the instructions of fire wardens during a fire alarm.",
    preventionTips: ["Be aware of your company's fire safety procedures.", "Know who your fire wardens are."]
  }
]
// src/lib/chatbot/chat-templates.ts

export const EMAIL_RESULT_TEMPLATES = [
  "I've completed the scan for {{email}}. {{result}}",
  "Here are the findings for {{email}}: {{result}}",
  "Scan complete. {{result}}",
  "I've analyzed {{email}} against our breach databases. {{result}}",
  "I have successfully scanned {{email}} against our comprehensive breach database. {{result}}",
  "The security analysis for {{email}} is complete. Here is what I found: {{result}}",
  "Analysis complete for {{email}}. I've cross-referenced your email against known data leaks. {{result}}",
  "I've finished checking {{email}} across our threat intelligence network. {{result}}"
];

export const NAME_REQUEST_TEMPLATES = [
  "To generate your personalized threat model, please provide your full name.",
  "Could you please enter your full name to continue with the detailed analysis?",
  "I need your full name to finalize the security report. Please enter it below.",
  "To proceed with the social footprint analysis, please enter your full name?",
  "To tailor the security report specifically to your digital footprint, could you please provide your full name?",
  "I can provide a more accurate risk assessment if I know who I am analyzing. Please enter your full name.",
  "To provide a truly personalized security assessment, I need your full name.",
  "Please enter your full name so I can tailor the risk analysis to your specific profile."
];

export const NAME_RESULT_TEMPLATES = [
  "Thanks, {{name}}. {{result}}",
  "I've analyzed your profile, {{name}}. {{result}}",
  "Security assessment complete for {{name}}. {{result}}",
  "Here is the full analysis for {{name}}: {{result}}",
  "I have completed the profile correlation for {{name}}. {{result}}",
  "Thank you, {{name}}. I have integrated your public data into the risk model. {{result}}",
  "Analysis for {{name}} is ready. I've correlated your public data with known threat vectors. {{result}}",
  "I've completed the identity risk assessment for {{name}}. {{result}}"
];

export const COMPLETION_PROMPT_TEMPLATES = [
  "Your analysis is complete. What security questions do you have for me?",
  "I'm ready to answer your questions. What would you like to know about your security?",
  "Feel free to ask me anything about these findings or general cybersecurity.",
  "How can I help you further with your digital security today?",
  "Now that you have your report, do you have any specific concerns about the findings?",
  "Do you have any questions about specific threats mentioned in the report?",
  "I can explain any part of this analysis in more detail. What would you like to focus on?"
];

export const INVALID_EMAIL_TEMPLATES = [
  "That doesn't look like a valid email address. Please provide a valid email to proceed. For example: name@example.com",
  "I need a valid email address to perform the scan. Please check the format and try again.",
  "Please enter a valid email address (e.g., user@domain.com) so I can check for breaches."
];

export const INVALID_NAME_TEMPLATES = [
  "Please enter a valid full name to continue. For example: John Doe",
  "I need your full name to personalize the report. Please try again.",
  "That name seems too short. Please provide your full name."
];

export const ERROR_TEMPLATES = [
  "I apologize, but I encountered an error. {{details}} Please try again later.",
  "Something went wrong on my end. {{details}} You might want to try again.",
  "I'm having trouble processing that request. {{details}} Please give it another moment."
];

export const FOLLOW_UP_TEMPLATES = [
  "This feature is currently in development. To ask live questions and get real-time security advice in the future, please consider signing up for the AI Shield beta program.",
  "I'm still learning how to answer free-form questions. Check back soon for updates!",
  "Live Q&A is coming soon to AI Shield. Stay tuned for updates."
];

export const SHORT_QUERY_TEMPLATES = [
  "Please ask a more specific security question.",
  "Could you provide more details in your question?",
  "I need a bit more information to help you. Please elaborate."
];

export const INTRO_TEMPLATES = {
  beginner: {
    new: [
      "Hello {{name}}, I'd be happy to help you start learning about {{topic}}.",
      "Hi {{name}}, let's explore the basics of {{topic}} together.",
      "Welcome {{name}}. {{topic}} is a great place to start your security journey.",
      "Hi {{name}}. Don't worry if {{topic}} seems complex; we'll break it down into simple steps.",
      "Hi {{name}}. Cybersecurity can be daunting, but we'll take it one step at a time starting with {{topic}}."
    ],
    returning: [
      "Welcome back {{name}}. Let's continue our discussion on {{topic}}.",
      "Hi again {{name}}. Ready to learn more about {{topic}}?",
      "Good to see you {{name}}. Let's build on what we know about {{topic}}.",
      "Hello again, {{name}}. You're making great progress. Let's look closer at {{topic}}.",
      "Welcome back, {{name}}. I've prepared some more insights on {{topic}} for you."
    ]
  },
  intermediate: {
    new: [
      "Hello {{name}}, let's dive into the details of {{topic}}.",
      "Hi {{name}}, I can help you deepen your understanding of {{topic}}.",
      "Greetings {{name}}. {{topic}} is a crucial concept to master."
    ],
    returning: [
      "Welcome back {{name}}. Let's go further with {{topic}}.",
      "Hi {{name}}. Let's expand your knowledge on {{topic}}.",
      "Good to have you back {{name}}. Let's tackle the nuances of {{topic}}.",
      "Hello {{name}}. Since you have some background, let's explore the deeper aspects of {{topic}}."
    ]
  },
  advanced: {
    new: [
      "Hello {{name}}, let's analyze {{topic}} in depth.",
      "Hi {{name}}, we can explore advanced concepts of {{topic}}.",
      "Greetings {{name}}. Let's review the complexities of {{topic}}."
    ],
    returning: [
      "Welcome back {{name}}. Let's continue our advanced analysis of {{topic}}.",
      "Hi {{name}}. Let's refine your expertise in {{topic}}.",
      "Good to see you {{name}}. Let's discuss sophisticated aspects of {{topic}}.",
      "Greetings {{name}}. Let's examine the architectural implications of {{topic}}."
    ]
  }
};

export const OUTRO_TEMPLATES = {
  beginner: [
    "Does that make sense to you, {{name}}?",
    "Let me know if you have any questions about this, {{name}}.",
    "I hope this helps you get started with {{topic}}.",
    "I hope that clarifies the basics of {{topic}} for you, {{name}}."
  ],
  intermediate: [
    "How does that align with your experience, {{name}}?",
    "Do you want to explore specific scenarios related to this?",
    "Let me know if you need more specific examples.",
    "Does this deeper look into {{topic}} help with your current security posture, {{name}}?"
  ],
  advanced: [
    "What are your thoughts on this approach, {{name}}?",
    "Shall we discuss specific implementation strategies?",
    "Let me know if you want to analyze specific threat vectors related to this.",
    "I trust this analysis of {{topic}} aligns with your security strategy, {{name}}."
  ]
};

export const CONTENT_TEMPLATES = {
  beginner: {
    password: [
      "Based on your learning level, let me explain password security in simple terms. Strong passwords should be at least 12 characters long and include a mix of letters, numbers, and symbols. Think of it like creating a secret code that's hard for others to guess but easy for you to remember.",
      "For beginners like you, {{name}}, the most important thing is to use different passwords for different accounts. This way, if one account gets compromised, your other accounts stay safe. A simple way to remember passwords is to use phrases you like and replace some letters with numbers or symbols.",
      "Let's start with the basics: avoid using personal information like your name or birthdate in passwords. Instead, try using a sentence you can remember and turn it into a password by using the first letters and adding some numbers.",
      "Another way to think about passwords, {{name}}, is length over complexity. A phrase like 'CorrectHorseBatteryStaple' is often harder for computers to crack than 'Tr0ub4dor&3', and much easier for you to remember."
    ],
    phishing: [
      "Phishing is when bad actors try to trick you into giving away personal information. For beginners, the key is to be suspicious of emails that ask for your password, bank details, or other sensitive information regarding {{topic}}.",
      "A simple rule to remember: legitimate companies will never ask for your password or sensitive information via email. If you get such an email, it's likely a phishing attempt.",
      "To spot phishing emails, look for poor grammar, urgent language, and suspicious links. When in doubt, go directly to the company's website instead of clicking links in emails."
    ],
    malware: [
      "Malware is malicious software that can harm your computer. For beginners, the best protection is to only download software from trusted sources and keep your antivirus software updated.",
      "Think of malware like a computer virus. Just like you wash your hands to avoid getting sick, you should be careful about what you download and install on your computer.",
      "If you notice your computer running slowly, showing strange pop-ups, or behaving oddly, it might have malware. The first step is to run a scan with your antivirus software."
    ],
    network: [
      "Network security is about protecting the connection between your devices and the internet. For beginners, this means securing your home Wi-Fi with a strong password and not sharing it with strangers.",
      "Think of your router as the front door to your digital home. You wouldn't leave your front door unlocked, so don't leave your Wi-Fi unsecured. Use WPA3 encryption if available.",
      "Public Wi-Fi at cafes or airports is often not secure. Avoid accessing sensitive accounts like banking while connected to public networks unless you use a VPN."
    ],
    privacy: [
      "Privacy is about controlling who sees your information. Start by reviewing the privacy settings on your social media accounts to ensure only friends can see your posts.",
      "Be careful what you share online. Once you post a photo or comment, it can be hard to remove completely. Think before you post.",
      "Many apps ask for permission to access your location, contacts, or camera. Only grant these permissions if the app truly needs them to function."
    ]
  },
  intermediate: {
    password: [
      "For intermediate users, I recommend using a password manager to generate and store unique, complex passwords for each account. This eliminates the need to remember multiple passwords while maintaining high security.",
      "Consider implementing a password strategy that includes passphrases for important accounts and unique passwords for each service. Password managers can help automate this process while keeping everything secure.",
      "Two-factor authentication adds an extra layer of security beyond just passwords. Even if someone gets your password, they won't be able to access your account without the second factor.",
      "Review your password hygiene, {{name}}. Are you rotating passwords for critical accounts like banking and email at least once a year? It's a good habit to build."
    ],
    phishing: [
      "Intermediate users should be aware of spear phishing, which targets specific individuals using personal information. Always verify the sender's identity before responding to sensitive requests, even if the email appears to come from someone you know.",
      "Consider setting up email filters to help identify potential phishing attempts. Look for signs like mismatched sender addresses, suspicious domains, and requests for urgent action.",
      "For business accounts, implement email authentication protocols like SPF, DKIM, and DMARC to help prevent spoofed emails from reaching your inbox."
    ],
    malware: [
      "For intermediate users, consider using a layered security approach: antivirus software, firewalls, regular system updates, and safe browsing practices. Each layer provides additional protection against different types of malware.",
      "Keep your operating system and all software up to date. Many malware infections exploit known vulnerabilities that have already been patched by software updates.",
      "Consider using a virtual machine or sandbox for testing suspicious files or visiting untrusted websites. This provides an isolated environment that won't affect your main system."
    ],
    network: [
      "Intermediate network security involves changing default router credentials, disabling UPnP, and setting up a guest network for visitors to keep your main devices isolated.",
      "Consider using a DNS service that blocks malicious domains at the network level. This adds a layer of protection for all devices connected to your network.",
      "Monitor your network for unknown devices. If you see a device you don't recognize, change your Wi-Fi password immediately and investigate."
    ],
    privacy: [
      "Enhance your privacy by using a privacy-focused browser or search engine. These tools don't track your search history or build a profile for advertisers.",
      "Regularly audit your digital footprint. Search for your own name to see what information is publicly available and request removal from data broker sites.",
      "Use end-to-end encrypted messaging apps like Signal or WhatsApp for sensitive conversations to ensure only you and the recipient can read the messages."
    ]
  },
  advanced: {
    password: [
      "For advanced users, consider implementing a zero-trust password strategy with hardware security keys, biometric authentication, and regular password audits. Password managers with enterprise features can provide additional security controls.",
      "Implement password policies that include regular rotation, complexity requirements, and monitoring for compromised credentials. Consider using breach notification services to stay informed about potential exposures.",
      "For high-security environments, consider implementing multi-factor authentication with hardware tokens, certificate-based authentication, and regular security assessments.",
      "Analyze the entropy of your master passwords. Ensure they are resistant to offline brute-force attacks, especially if your password manager database is ever exfiltrated."
    ],
    phishing: [
      "Advanced users should implement comprehensive email security solutions including advanced threat protection, sandboxing, and user behavior analytics. Regular security awareness training and simulated phishing exercises can help improve detection rates.",
      "Consider implementing DNS filtering and web content filtering to block access to known malicious sites. Monitor network traffic for signs of credential harvesting or data exfiltration.",
      "For organizations, implement security information and event management (SIEM) systems to correlate security events and detect sophisticated phishing campaigns."
    ],
    malware: [
      "Advanced users should implement endpoint detection and response (EDR) solutions, network segmentation, and regular vulnerability assessments. Consider using threat intelligence feeds to stay ahead of emerging malware variants.",
      "Implement application whitelisting to prevent unauthorized software from running. Use network monitoring tools to detect unusual traffic patterns that might indicate malware activity.",
      "For enterprise environments, consider implementing a comprehensive incident response plan that includes malware detection, containment, eradication, and recovery procedures."
    ],
    network: [
      "Advanced network security includes network segmentation using VLANs to isolate IoT devices from critical systems. Implement strict firewall rules to control traffic flow.",
      "Set up a VPN server at home (like WireGuard or OpenVPN) to securely access your home network resources when you are away, rather than exposing ports.",
      "Use an Intrusion Detection System (IDS) or Intrusion Prevention System (IPS) like Snort or Suricata to monitor network traffic for suspicious signatures and anomalies."
    ],
    privacy: [
      "For maximum privacy, consider using Tor for browsing and operating systems like Tails or Qubes OS. Be aware of browser fingerprinting techniques.",
      "Implement a comprehensive data minimization strategy. Self-host services where possible (e.g., Nextcloud) to retain full control over your data.",
      "Use hardware security keys for authentication and consider physical privacy screens for devices used in public spaces."
    ]
  }
};

export const GENERIC_TEMPLATES = {
  beginner: [
    "I'd be happy to help you learn about {{topic}}. Let me provide you with some basic information to get you started.",
    "{{topic}} is an interesting subject. Here are the basics for you, {{name}}."
  ],
  intermediate: [
    "Based on your experience level, here's some detailed information about {{topic}} that should be helpful.",
    "Let's look at {{topic}} in a bit more detail, {{name}}."
  ],
  advanced: [
    "For your advanced level, here's comprehensive information about {{topic}} including best practices and advanced techniques.",
    "Let's dive deep into {{topic}} and explore advanced strategies, {{name}}."
  ]
};

export const PROGRESSIVE_RESPONSES = [
  "Great question! You've been learning about this topic, so let me build on what you already know.",
  "I see you're interested in this topic again. Let me share some additional insights based on your progress.",
  "Building on our previous conversations, here's a deeper dive into this topic.",
  "Since you've been working on this, let me provide some advanced tips to help you improve further."
];

export const ADVISOR_INTRO_TEMPLATES = [
  "Based on my analysis of your digital footprint, here is your personalized security assessment:",
  "I've completed a deep dive into your security profile. Here are my findings:",
  "Here is the comprehensive security report generated from your digital footprint analysis:",
  "After analyzing your data, I've compiled this personalized security assessment for you:",
  "Security analysis complete. Here is a breakdown of your current digital security posture:",
  "I've synthesized data from multiple sources to create this security profile:"
];

export const ADVISOR_SUMMARY_TEMPLATES = [
  `**Security Profile Summary**
- **Risk Level:** {{riskLevel}}
- **Vulnerabilities:** {{vulnerabilities}}
- **Strengths:** {{strengths}}`,

  `**Executive Summary**
- **Current Risk Status:** {{riskLevel}}
- **Key Vulnerabilities:** {{vulnerabilities}}
- **Security Strengths:** {{strengths}}`,

  `**Profile Overview**
- **Assessed Risk:** {{riskLevel}}
- **Areas of Concern:** {{vulnerabilities}}
- **Strong Points:** {{strengths}}`,

  `**Digital Footprint Analysis**
- **Overall Risk:** {{riskLevel}}
- **Weak Points:** {{vulnerabilities}}
- **Defensive Strengths:** {{strengths}}`,

  `**Risk Assessment**
- **Score:** {{riskLevel}}
- **Vulnerabilities:** {{vulnerabilities}}
- **Defenses:** {{strengths}}`
];

export const ADVISOR_THREATS_TEMPLATES = [
  `**Key Threats Identified**
{{threats}}`,

  `**Detected Threat Vectors**
{{threats}}`,

  `**Potential Security Threats**
{{threats}}`,

  `**Threat Landscape**
{{threats}}`,

  `**Threat Vector Analysis**
{{threats}}`
];

export const ADVISOR_RECOMMENDATIONS_TEMPLATES = [
  `**Recommended Actions**
{{recommendations}}`,

  `**Action Plan**
{{recommendations}}`,

  `**Priority Steps**
{{recommendations}}`,

  `**Security Roadmap**
{{recommendations}}`,

  `**Remediation Strategy**
{{recommendations}}`
];

export const ADVISOR_OUTRO_TEMPLATES = [
  "I recommend addressing the immediate actions listed above to improve your security posture.",
  "Taking these steps will significantly enhance your digital security.",
  "Please review these recommendations and take action to secure your digital presence.",
  "Let's work on these priority items to better protect your information.",
  "Implementing these changes will greatly reduce your exposure to cyber threats.",
  "Prioritizing these actions will yield the highest improvement in your security score."
];

export const VOICE_SECURITY_CHECK_TEMPLATES = [
  "I can help you check your security. For a comprehensive email breach check, please use the main chat interface where I can scan your email against 15 billion records.",
  "To perform a detailed security scan, I recommend using our main chat interface. I can check for data breaches and social media exposure there.",
  "I can certainly assist with security checks. For the most accurate results, please switch to the main chat window to run a full diagnostic.",
  "Security checks are my specialty. Please use the main dashboard to initiate a comprehensive scan of your digital footprint."
];

export const VOICE_EMERGENCY_TEMPLATES = [
  "If you believe your accounts have been compromised, take immediate action. First, change your passwords starting with email and banking. Enable two-factor authentication.",
  "This sounds urgent. Please change your critical passwords immediately and contact your bank if financial information is involved.",
  "Immediate action is required. Secure your email account first, as it's the gateway to other services. Then, enable multi-factor authentication everywhere.",
  "Don't panic, but act quickly. Change passwords for your most sensitive accounts and review your recent login activity."
];

export const VOICE_ADVICE_TEMPLATES = [
  "I'm here to help with your cybersecurity concerns. The most important steps are using unique passwords, enabling two-factor authentication, and being cautious of phishing attempts.",
  "My best advice is to start with the basics: strong, unique passwords and 2FA. Also, always verify the sender of unexpected emails.",
  "Cybersecurity starts with awareness. Be skeptical of unsolicited messages and keep your software up to date.",
  "Protecting your digital identity is crucial. I recommend using a password manager and reviewing your privacy settings regularly."
];

export const VOICE_GENERAL_TEMPLATES = [
  "I'm your cybersecurity assistant. I can help you check for email breaches, analyze your social media privacy, and provide personalized security advice.",
  "I am AI Shield Sentinel. I can assist you with breach checks, social footprint analysis, and general security questions.",
  "Hello. I'm here to protect your digital life. You can ask me about security best practices or run a scan in the main chat.",
  "I'm ready to help. Whether you need a security check or just some advice, I'm here for you."
];

export const SOCIAL_SCAN_INTRO_TEMPLATES = [
  "Comprehensive social footprint analysis for {{name}} ({{email}}):",
  "I've completed a deep scan of social platforms for {{name}}.",
  "Here is the social media exposure report for {{name}}.",
  "Social footprint scan complete. Here's what I found for {{name}}:"
];

export const SOCIAL_SCAN_SUMMARY_TEMPLATES = [
  "SCAN RESULTS:\n- Platforms checked: {{platformsChecked}}\n- Profiles found: {{profilesFound}}\n- Overall risk score: {{riskScore}}/100\n- Privacy grade: {{privacyGrade}}",
  "SUMMARY:\n- {{profilesFound}} profiles identified across {{platformsChecked}} platforms.\n- Risk Score: {{riskScore}}\n- Privacy Grade: {{privacyGrade}}",
  "OVERVIEW:\n- Scanned {{platformsChecked}} networks.\n- Found {{profilesFound}} potential matches.\n- Calculated Risk: {{riskScore}}/100 ({{privacyGrade}})"
];

export const SOCIAL_SCAN_RISK_TEMPLATES = [
  "HIGH-RISK PLATFORMS FOUND:\n{{highRiskPlatforms}}",
  "CRITICAL EXPOSURES:\n{{highRiskPlatforms}}",
  "ATTENTION REQUIRED:\n{{highRiskPlatforms}}"
];

export const SOCIAL_SCAN_FACTORS_TEMPLATES = [
  "RISK FACTORS:\n{{riskFactors}}",
  "VULNERABILITIES DETECTED:\n{{riskFactors}}",
  "KEY CONCERNS:\n{{riskFactors}}"
];

export const SOCIAL_SCAN_OUTRO_TEMPLATES = [
  "I recommend reviewing the privacy settings for each of the identified platforms. Reducing your public footprint significantly lowers your risk of social engineering attacks.",
  "Taking control of your digital footprint is essential. Start by securing the high-risk accounts listed above and limiting the personal information you share publicly.",
  "Please consider these findings carefully. A smaller digital footprint means less information for attackers to exploit.",
  "To improve your privacy grade, consider deactivating unused accounts and tightening privacy controls on active ones."
];

export const BREACH_NO_EXPOSURES_TEMPLATES = [
  "✅ Excellent! No exposures found across our records",
  "🎉 Great news! Your email appears clean in our breach database",
  "🛡️ Secure status confirmed. No known breaches associated with this email",
  "✅ You're in the clear. We didn't find your email in any public breaches"
];

export const BREACH_EXPOSURES_FOUND_TEMPLATES = [
  "🚨 URGENT: {{count}} exposures found across multiple databases",
  "⚠️ Alert: We found {{count}} instances of your data in known breaches",
  "❗ Attention required: Your email appears in {{count}} data breaches",
  "🛑 Security Warning: {{count}} potential exposures detected"
];

export const BREACH_SENSITIVE_DATA_TEMPLATES = [
  "⚠️ CRITICAL: Sensitive data exposed - consider credit monitoring",
  "🚨 High Risk: Sensitive personal information was involved in these breaches",
  "❗ Important: The exposed data includes sensitive details. Monitor your financial accounts",
  "🛡️ Action Needed: Sensitive data leak detected. Consider freezing your credit reports"
];

export const BREACH_PASSWORD_TEMPLATES = [
  "🔑 Your passwords were exposed - assume they're compromised",
  "🔓 Password leak detected. Change your passwords immediately",
  "⚠️ Passwords found in breach data. Do not reuse old passwords",
  "🔐 Security Alert: Passwords associated with this email are public"
];

export const BREACH_PHONE_TEMPLATES = [
  "📱 Your phone number was exposed - beware of SMS phishing",
  "📞 Phone number leaked. Be vigilant against scam calls and texts",
  "⚠️ Mobile number found in breach. Watch out for SIM swapping attacks",
  "📲 Contact details exposed. Expect potential spam or phishing attempts"
];

export const SOCIAL_HIGH_RISK_TEMPLATES = [
  "⚠️ PRIORITY: High digital footprint - immediate privacy audit needed",
  "🚨 CRITICAL: Multiple high-risk exposures detected on social platforms",
  "❗ High Exposure: Your social media presence reveals significant personal info",
  "🛑 Privacy Alert: Extensive public profile data found"
];

export const MONITOR_INTRO_TEMPLATES = [
  "Security monitoring update for {{name}} ({{email}}):",
  "Here is the latest security monitoring report for {{name}}.",
  "I've generated a security status update for {{name}}.",
  "Monitoring report generated. Overview for {{name}}:"
];

export const MONITOR_NO_ALERTS_TEMPLATES = [
  "✅ No new security alerts detected in the last 24 hours.",
  "🛡️ Your security status is stable. No new threats found.",
  "✅ All systems normal. No suspicious activity detected recently.",
  "🎉 Good news: No new security incidents to report."
];

export const MONITOR_ALERTS_FOUND_TEMPLATES = [
  "⚠️ Attention: {{count}} new security alerts detected.",
  "🚨 Security Alert: We found {{count}} potential issues requiring your attention.",
  "❗ Monitoring Update: {{count}} new events have been logged.",
  "🛑 Critical: {{count}} security alerts identified in the latest scan."
];

export const MONITOR_RISK_ASSESSMENT_TEMPLATES = [
  "**Risk Assessment:**\n{{assessment}}",
  "**Current Risk Status:**\n{{assessment}}",
  "**Threat Analysis:**\n{{assessment}}"
];

export const MONITOR_ACTIONS_TEMPLATES = [
  "**Prioritized Action Items:**\n{{actions}}",
  "**Recommended Actions:**\n{{actions}}",
  "**Immediate Steps:**\n{{actions}}"
];

export const MONITOR_PREVENTION_TEMPLATES = [
  "**Prevention Strategies:**\n{{strategies}}",
  "**Future Protection:**\n{{strategies}}",
  "**Security Hardening:**\n{{strategies}}"
];

export const FRAUD_SCORE_INTRO_TEMPLATES = [
  "Here is your advanced fraud risk assessment based on the provided profile:",
  "I've analyzed your digital footprint and behavioral factors to calculate your fraud risk score:",
  "Based on the data available, here is a detailed breakdown of your fraud risk profile:",
  "Fraud risk analysis complete. Here are the findings regarding your susceptibility to fraud:"
];

export const FRAUD_SCORE_SUMMARY_TEMPLATES = [
  `**Risk Assessment Summary**
- **Overall Score:** {{score}}/1000
- **Risk Level:** {{riskLevel}}
- **Primary Concern:** {{primaryConcern}}`,

  `**Fraud Score Overview**
- **Calculated Score:** {{score}} (Scale: 0-1000)
- **Current Status:** {{riskLevel}}
- **Top Vulnerability:** {{primaryConcern}}`,

  `**Risk Profile**
- **Fraud Score:** {{score}}
- **Classification:** {{riskLevel}}
- **Key Threat:** {{primaryConcern}}`
];

export const FRAUD_RISK_FACTORS_TEMPLATES = [
  `**Identified Risk Factors**
{{factors}}`,

  `**Key Vulnerabilities**
{{factors}}`,

  `**Risk Contributors**
{{factors}}`
];

export const FRAUD_PROTECTIVE_FACTORS_TEMPLATES = [
  `**Protective Measures in Place**
{{factors}}`,

  `**Security Strengths**
{{factors}}`,

  `**Defensive Factors**
{{factors}}`
];

export const FRAUD_RECOMMENDATIONS_TEMPLATES = [
  `**Recommended Actions**
{{recommendations}}`,

  `**Action Plan**
{{recommendations}}`,

  `**Mitigation Strategies**
{{recommendations}}`
];

export const FRAUD_OUTRO_TEMPLATES = [
  "Implementing these changes will significantly reduce your exposure to fraud.",
  "Please review these findings and take action to secure your financial and personal identity.",
  "Stay vigilant. Fraudsters are constantly evolving their tactics.",
  "Regularly monitoring your accounts is the best defense against these identified risks."
];

export const DASHBOARD_INTRO_TEMPLATES = [
  "Here is your comprehensive security dashboard overview:",
  "I've compiled your latest security metrics and threat intelligence into this dashboard report:",
  "Welcome to your personalized security command center. Here is the current status:",
  "Dashboard analysis complete. Here is a high-level view of your digital security posture:"
];

export const DASHBOARD_SUMMARY_TEMPLATES = [
  `**Executive Summary**
- **Overall Score:** {{score}}/100
- **Risk Status:** {{riskLevel}}
- **Active Alerts:** {{activeAlerts}}
- **Critical Issues:** {{criticalIssues}}`,

  `**Security Snapshot**
- **Security Rating:** {{score}}
- **Current Risk:** {{riskLevel}}
- **Pending Alerts:** {{activeAlerts}}
- **Urgent Items:** {{criticalIssues}}`
];

export const DASHBOARD_METRICS_TEMPLATES = [
  `**Key Performance Indicators**
{{metrics}}`,

  `**Security Metrics**
{{metrics}}`
];

export const DASHBOARD_THREATS_TEMPLATES = [
  `**Emerging Threat Landscape**
{{threats}}`,

  `**Active Threat Intelligence**
{{threats}}`
];

export const DASHBOARD_RECOMMENDATIONS_TEMPLATES = [
  `**Strategic Recommendations**
{{recommendations}}`,

  `**Improvement Plan**
{{recommendations}}`
];

export const DASHBOARD_OUTRO_TEMPLATES = [
  "Regularly reviewing this dashboard will help you stay ahead of emerging threats.",
  "Use these insights to prioritize your security improvements this week.",
  "Your security journey is ongoing. Keep monitoring these metrics for changes.",
  "Addressing the critical issues highlighted above will significantly boost your overall score."
];

export const PERSONA_TEMPLATES = {
  credentialStuffing: {
    scenarios: [
      "The attacker utilizes automated bots to test your exposed email ({{email}}) and password combinations found in {{breachCount}} data breaches against banking, shopping, and social media sites.",
      "Leveraging the {{breachCount}} breaches linked to your identity, a cybercriminal employs 'credential recycling' tactics, attempting to use your old passwords to gain unauthorized access to your primary email account.",
      "An attacker uses a database of leaked credentials, including yours from {{breachCount}} sources, to launch a low-and-slow brute force attack against your corporate or personal cloud storage accounts.",
      "Attackers leverage 'combo lists'—massive databases of username/password pairs from {{breachCount}} different breaches—to systematically try your credentials across thousands of websites, hoping you've reused a password."
    ],
    prevention: [
      "Implement a password manager to ensure unique passwords for every site.",
      "Enable 2FA/MFA on all accounts, preferring authenticator apps over SMS.",
      "Check HaveIBeenPwned to identify specifically which passwords were leaked.",
      "Rotate passwords for high-value accounts (banking, email) immediately, prioritizing those where you may have reused credentials.",
      "Use a hardware security key (YubiKey) for critical access points to eliminate phishing risks.",
      "Use a service like 'Have I Been Pwned' to subscribe to future breach notifications."
    ]
  },
  socialEngineering: {
    scenarios: [
      "Leveraging your professional presence{{professionalContext}}, the attacker crafts a highly personalized email pretending to be a colleague or recruiter. They reference your actual job history to gain trust and trick you into clicking a malicious link.",
      "An attacker poses as a headhunter on LinkedIn, using details from your public profile to initiate a conversation. They eventually send a 'job description' file containing malware designed to exfiltrate corporate data.",
      "Using OSINT techniques on your {{socialCount}} social profiles, a social engineer maps your organizational hierarchy and impersonates a senior executive to request urgent wire transfers or sensitive data.",
      "A threat actor uses your public travel posts on {{socialVisibility}} to time a physical break-in or to craft a 'distressed traveler' scam targeting your family members."
    ],
    prevention: [
      "Verify sender identities through a secondary channel (e.g., Slack, internal call).",
      "Be skeptical of urgent requests or unexpected attachments.",
      "Limit the visibility of your connections and detailed work history on public profiles.",
      "Disable 'Open Profile' features on professional networks when not actively job hunting to reduce reconnaissance surface.",
      "Conduct a self-audit of your social media privacy settings and remove geolocation data from past posts."
    ]
  },
  identityTheft: {
    scenarios: [
      "Using your exposed PII (Personally Identifiable Information){{addressContext}}, the attacker combines real and fake information to open new lines of credit or apply for loans in your name.",
      "An identity thief uses your leaked date of birth and address to bypass knowledge-based authentication questions, gaining access to your medical or tax records.",
      "Criminals utilize your exposed personal details to file a fraudulent tax return, claiming a refund in your name before you file your legitimate one.",
      "Using the 'Synthetic Identity' technique, an attacker combines your real Social Security number with a fake name and address to build a credit history that eventually defaults, leaving you with the cleanup."
    ],
    prevention: [
      "Freeze your credit reports with the major bureaus (Equifax, Experian, TransUnion).",
      "Monitor your bank statements for micro-transactions.",
      "Set up fraud alerts on your financial accounts.",
      "File your taxes as early as possible to prevent tax refund fraud by preempting the attacker.",
      "Shred physical documents containing PII before disposal and opt for paperless statements where possible."
    ]
  },
  doxing: {
    scenarios: [
      "By correlating location metadata from your photos and check-ins across {{socialVisibility}}, the attacker builds a 'pattern of life' map to determine your home address, workplace, and daily routine.",
      "A harasser aggregates your fragmented digital footprint from {{socialCount}} platforms to compile a 'dox' file, publishing your private contact details and address on hostile forums.",
      "Using your publicly visible friend lists and interactions, an attacker triangulates your location and attempts to physically locate you or send unwanted deliveries to your home.",
      "An attacker uses reverse image search on your profile photos to find other accounts you own, linking your professional identity to your private, personal accounts."
    ],
    prevention: [
      "Disable location tagging on all social media posts.",
      "Review past posts to remove photos revealing your home exterior or street signs.",
      "Set social media accounts to 'Private' or 'Friends Only'.",
      "Audit your friend lists and remove unknown or inactive connections to limit information leakage.",
      "Use a pseudonym or handle for public-facing online activities and avoid reusing profile photos across platforms."
    ]
  },
  scamming: {
    scenarios: [
      "The attacker creates a fake persona on a dating platform matching your interests. After building emotional rapport over weeks, they fabricate an emergency requiring you to send money or crypto.",
      "Scammers target your exposed phone number with 'pig butchering' crypto investment schemes, initiating contact via WhatsApp or SMS pretending to be a wrong number.",
      "Using your public family connections, an attacker employs AI voice cloning to call you, mimicking a relative in distress and demanding immediate bail money or ransom.",
      "A scammer uses your professional title found on LinkedIn to target you with a fake 'industry award' or 'speaking opportunity' that requires an upfront payment for registration."
    ],
    prevention: [
      "Never send money to someone you haven't met in person.",
      "Perform a reverse image search on profile photos.",
      "Be wary of individuals who refuse video calls or claim to be overseas.",
      "Establish a 'safe word' with family members to verify their identity in emergencies, bypassing AI voice clones.",
      "Ignore and block unsolicited investment advice from strangers, especially those moving conversation to encrypted apps like WhatsApp or Telegram."
    ]
  },
  fallback: {
    scenarios: [
      "An automated attacker sends generic 'spray and pray' phishing emails (e.g., fake package delivery notifications) hoping you will accidentally click.",
      "Bots scan public lists for your email address to add to spam distribution lists, flooding your inbox with malicious offers.",
      "Attackers use your email to sign up for hundreds of newsletters (subscription bombing) to hide a transactional email alerting you to a fraudulent purchase.",
      "Your email is added to a 'sucker list' sold on the dark web, leading to an increase in targeted spam and low-effort scam attempts."
    ],
    prevention: [
      "Learn to identify common phishing indicators.",
      "Keep your email spam filters enabled.",
      "Do not click links in unsolicited emails.",
      "Use email aliases (e.g., +tags or services like SimpleLogin) to track who sells your data and easily cut off spam sources.",
      "Regularly unsubscribe from unused newsletters to reduce inbox noise and potential attack surface."
    ]
  },
  ransomwareTarget: {
    scenarios: [
      "An attacker identifies your exposed RDP port via Shodan and brute-forces the weak password associated with your email {{email}}. Once inside, they deploy ransomware to encrypt your files.",
      "Using the {{breachCount}} breaches linked to you, criminals craft a targeted spear-phishing email containing a malicious attachment that executes ransomware upon opening.",
      "Your outdated software vulnerabilities, combined with your public profile on {{socialVisibility}}, make you a prime target for automated ransomware campaigns targeting your industry."
    ],
    prevention: [
      "Keep all software and operating systems patched and up to date.",
      "Disable RDP if not needed, or secure it behind a VPN and MFA.",
      "Maintain offline, immutable backups of your critical data.",
      "Use endpoint detection and response (EDR) solutions to detect suspicious activity.",
      "Never enable macros in Office documents received via email."
    ]
  }
};

export const getRandomTemplate = (templates: string[], variables: Record<string, string>) => {
  const template = templates[Math.floor(Math.random() * templates.length)];
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => variables[key] || "");
};
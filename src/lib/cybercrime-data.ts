export interface TrendData {
  category: string;
  title: string;
  severity: "low" | "medium" | "high" | "critical";
  growth: string;
  description: string;
  commonScams: string[];
  targetDemographics: string[];
  preventionTips: string[];
  realExamples: string[];
  reportingChannels: string[];
}

export interface LiveThreat {
  id: string;
  type: string;
  target: string;
  time: string;
  severity: "Critical" | "High" | "Medium" | "Low";
}

export const cybercrimeData: Record<string, TrendData> = {
  benefits: {
    category: "Benefits & Social Security",
    title: "Benefits Fraud & Identity Theft",
    severity: "critical",
    growth: "+340% since 2020",
    description:
      "Criminals are exploiting government benefit systems through identity theft, fake applications, and account takeovers. The shift to online services during COVID-19 created new vulnerabilities.",
    commonScams: [
      "Universal Credit application fraud using stolen identities",
      "PIP (Personal Independence Payment) assessment scams",
      "Fake HMRC tax credit notifications",
      "Pension liberation fraud targeting retirement funds",
      "Child benefit account takeovers",
      "Housing benefit overpayment scams",
      "Disability benefit assessment phishing",
      "State pension deferral fraud",
    ],
    targetDemographics: [
      "Elderly individuals (65+)",
      "People with disabilities",
      "Low-income families",
      "Recent immigrants",
      "Unemployed individuals",
      "Single parents",
    ],
    preventionTips: [
      "Never share your National Insurance number via email or phone",
      "Use official government websites (.gov.uk) only",
      "Set up text alerts for benefit account changes",
      "Regularly check your credit report for fraudulent applications",
      "Report suspicious benefit-related communications immediately",
      "Use strong passwords and 2FA on government service accounts",
    ],
    realExamples: [
      "£8.4 billion lost to benefit fraud in 2022-23 according to DWP",
      "Criminals using stolen identities to claim Universal Credit during pandemic",
      "Fake PIP assessment letters requesting bank details",
      "Pension scams promising 'guaranteed' high returns",
    ],
    reportingChannels: [
      "DWP Fraud Hotline: 0800 854 440",
      "HMRC Fraud Hotline: 0800 788 887",
      "Action Fraud: 0300 123 2040",
      "Citizens Advice Bureau",
      "Local council fraud teams",
    ],
  },
  employment: {
    category: "Employment & Career",
    title: "Job Scams & Employment Fraud",
    severity: "high",
    growth: "+180% since 2021",
    description:
      "Employment scams have evolved with remote work trends, targeting job seekers with fake opportunities, advance fee frauds, and identity theft schemes disguised as legitimate recruitment.",
    commonScams: [
      "Fake remote work opportunities requiring upfront payments",
      "Identity theft through fake job applications",
      "Pyramid schemes disguised as employment opportunities",
      "Fake recruitment agencies requesting fees",
      "Work-from-home envelope stuffing scams",
      "Cryptocurrency trading job scams",
      "Fake government job postings",
      "Employment visa sponsorship fraud",
    ],
    targetDemographics: [
      "Recent graduates",
      "Unemployed individuals",
      "Career changers",
      "Remote work seekers",
      "International job seekers",
      "People seeking flexible work",
    ],
    preventionTips: [
      "Research companies thoroughly before applying",
      "Never pay upfront fees for job opportunities",
      "Verify job postings through official company websites",
      "Be suspicious of jobs requiring minimal qualifications for high pay",
      "Use reputable job boards and recruitment agencies",
      "Never provide bank details or full personal information in initial applications",
    ],
    realExamples: [
      "Fake Amazon work-from-home jobs requesting £200 startup fees",
      "Cryptocurrency trading positions requiring personal investment",
      "Fake NHS recruitment drives stealing personal information",
      "Pyramid schemes disguised as marketing opportunities",
    ],
    reportingChannels: [
      "Action Fraud: 0300 123 2040",
      "ACAS (Advisory, Conciliation and Arbitration Service)",
      "Trading Standards",
      "Job board reporting systems",
      "Company HR departments for verification",
    ],
  },
  debt: {
    category: "Debt & Money Management",
    title: "Debt Collection & Financial Scams",
    severity: "critical",
    growth: "+250% since 2020",
    description:
      "Fraudsters exploit financial stress by impersonating debt collectors, offering fake debt relief services, and targeting vulnerable individuals with high-pressure tactics and false legal threats.",
    commonScams: [
      "Fake debt collection calls with immediate payment demands",
      "Debt consolidation scams requiring upfront fees",
      "Fake bailiff threats and enforcement notices",
      "Payday loan scams with hidden charges",
      "Credit repair services that worsen credit scores",
      "Fake court summons for non-existent debts",
      "Loan modification scams targeting mortgage holders",
      "Cryptocurrency debt relief schemes",
    ],
    targetDemographics: [
      "People in financial difficulty",
      "Homeowners facing foreclosure",
      "Individuals with poor credit",
      "Small business owners",
      "Students with loan debt",
      "Elderly on fixed incomes",
    ],
    preventionTips: [
      "Verify debt collectors through official channels",
      "Request written validation of any claimed debts",
      "Never provide bank details over the phone",
      "Understand your rights under debt collection laws",
      "Seek free advice from Citizens Advice or StepChange",
      "Be wary of upfront fees for debt relief services",
    ],
    realExamples: [
      "Fake HMRC debt collection calls demanding immediate payment",
      "Fraudulent bailiff companies threatening property seizure",
      "Debt management companies charging fees without providing services",
      "Fake court documents demanding payment for non-existent debts",
    ],
    reportingChannels: [
      "Financial Conduct Authority (FCA)",
      "Citizens Advice Bureau",
      "StepChange Debt Charity",
      "Action Fraud: 0300 123 2040",
      "Local Trading Standards",
    ],
  },
  consumer: {
    category: "Consumer Protection",
    title: "Online Shopping & Consumer Fraud",
    severity: "high",
    growth: "+200% since 2020",
    description:
      "E-commerce fraud has exploded with fake online stores, counterfeit goods, subscription traps, and sophisticated phishing schemes targeting online shoppers across all platforms.",
    commonScams: [
      "Fake online stores selling non-existent products",
      "Counterfeit goods on social media marketplaces",
      "Subscription traps with hidden recurring charges",
      "Fake delivery notifications stealing payment details",
      "Romance scams leading to gift card purchases",
      "Cryptocurrency investment scams via social media",
      "Fake charity appeals during crisis events",
      "Tech support scams targeting online shoppers",
    ],
    targetDemographics: [
      "Online shoppers of all ages",
      "Social media users",
      "Bargain hunters",
      "Elderly consumers",
      "Tech-savvy millennials",
      "Holiday shoppers",
    ],
    preventionTips: [
      "Shop only on secure websites (https://)",
      "Research sellers and read reviews carefully",
      "Use secure payment methods, avoid wire transfers",
      "Be suspicious of deals that seem too good to be true",
      "Check return policies and contact information",
      "Use credit cards for better fraud protection",
    ],
    realExamples: [
      "Fake designer goods sold through Instagram ads",
      "Non-existent electronics sold on fake Amazon-lookalike sites",
      "Subscription services that are impossible to cancel",
      "Fake COVID-19 testing kits and treatments",
    ],
    reportingChannels: [
      "Action Fraud: 0300 123 2040",
      "Trading Standards",
      "Citizens Advice Consumer Service",
      "Platform reporting systems (eBay, Amazon, etc.)",
      "Bank fraud departments",
    ],
  },
  housing: {
    category: "Housing & Property",
    title: "Property & Rental Fraud",
    severity: "critical",
    growth: "+160% since 2021",
    description:
      "Housing fraud targets both renters and buyers through fake listings, advance fee scams, mortgage fraud, and sophisticated property investment schemes, often exploiting housing market pressures.",
    commonScams: [
      "Fake rental properties requiring deposits before viewing",
      "Mortgage application fraud using stolen identities",
      "Property investment scams promising guaranteed returns",
      "Fake landlord scams targeting tenants",
      "Moving company scams holding belongings hostage",
      "Home improvement contractor fraud",
      "Fake government housing assistance programs",
      "Timeshare resale scams",
    ],
    targetDemographics: [
      "First-time home buyers",
      "Renters in competitive markets",
      "Property investors",
      "Elderly homeowners",
      "People facing eviction",
      "International students seeking accommodation",
    ],
    preventionTips: [
      "Always view properties in person before paying deposits",
      "Verify landlord/agent credentials through official channels",
      "Use secure payment methods and get receipts",
      "Research property ownership through Land Registry",
      "Get multiple quotes for home improvement work",
      "Be wary of pressure tactics and upfront fees",
    ],
    realExamples: [
      "Fake London rental properties advertised at below-market rates",
      "Mortgage fraud rings using stolen identities to purchase properties",
      "Fake government housing grants requiring upfront fees",
      "Moving company scams demanding extra payments for delivery",
    ],
    reportingChannels: [
      "Action Fraud: 0300 123 2040",
      "Local council housing departments",
      "Property Ombudsman",
      "National Trading Standards",
      "Police (for serious fraud)",
    ],
  },
  family: {
    category: "Family Law & Courts",
    title: "Legal & Family-Related Fraud",
    severity: "medium",
    growth: "+120% since 2020",
    description:
      "Scammers exploit family legal issues through fake legal services, court document fraud, child support scams, and immigration status threats, often targeting vulnerable families in crisis.",
    commonScams: [
      "Fake legal services for divorce and custody cases",
      "Court document fraud and fake summons",
      "Child support collection scams",
      "Fake legal aid services requiring upfront payments",
      "Immigration status threats demanding immediate payment",
      "Fake family mediation services",
      "Adoption and surrogacy scams",
      "Fake warrant and arrest threats",
    ],
    targetDemographics: [
      "Divorced or separating couples",
      "Single parents",
      "Immigrants and refugees",
      "People facing legal issues",
      "Families in crisis",
      "Elderly facing estate issues",
    ],
    preventionTips: [
      "Verify legal professionals through official bar associations",
      "Confirm court documents through official court systems",
      "Seek free legal advice from Citizens Advice",
      "Never pay upfront fees for legal services without verification",
      "Understand your rights regarding legal proceedings",
      "Report suspicious legal communications to authorities",
    ],
    realExamples: [
      "Fake divorce lawyers charging fees without providing services",
      "Fraudulent court documents demanding immediate payment",
      "Fake child support enforcement agencies",
      "Immigration scams threatening deportation unless fees are paid",
    ],
    reportingChannels: [
      "Solicitors Regulation Authority (SRA)",
      "Legal Ombudsman",
      "Citizens Advice Bureau",
      "Action Fraud: 0300 123 2040",
      "Local court administration offices",
    ],
  },
  immigration: {
    category: "Immigration & Visa Services",
    title: "Immigration & Visa Fraud",
    severity: "critical",
    growth: "+280% since 2020",
    description:
      "Immigration fraud exploits vulnerable individuals through fake visa services, employment sponsorship scams, citizenship fraud, and threats related to immigration status, often targeting recent immigrants and refugees.",
    commonScams: [
      "Fake visa application services charging excessive fees",
      "Employment sponsorship scams requiring upfront payments",
      "Fake immigration lawyers providing false documentation",
      "Citizenship test scams with guaranteed pass promises",
      "Fake deportation threats demanding immediate payment",
      "Marriage visa scams exploiting relationship fraud",
      "Student visa scams for non-existent educational institutions",
      "Asylum application fraud targeting refugees",
    ],
    targetDemographics: [
      "Recent immigrants",
      "Asylum seekers and refugees",
      "International students",
      "People seeking work visas",
      "Families applying for reunification",
      "Individuals with uncertain immigration status",
    ],
    preventionTips: [
      "Use only official government websites for visa applications",
      "Verify immigration advisors through official registers",
      "Understand that government agencies don't demand immediate payment",
      "Seek free advice from legitimate immigrant support organizations",
      "Be wary of guaranteed outcomes for immigration applications",
      "Report threats or suspicious immigration-related communications",
    ],
    realExamples: [
      "Fake Home Office calls threatening immediate deportation",
      "Fraudulent immigration lawyers charging for services they cannot provide",
      "Fake job sponsorship offers requiring upfront payments",
      "Counterfeit immigration documents sold to vulnerable individuals",
    ],
    reportingChannels: [
      "Home Office Immigration Enforcement",
      "Office of the Immigration Services Commissioner (OISC)",
      "Action Fraud: 0300 123 2040",
      "Citizens Advice Immigration Service",
      "Local immigrant support organizations",
    ],
  },
  health: {
    category: "Health & Medical Services",
    title: "Healthcare & Medical Fraud",
    severity: "high",
    growth: "+190% since 2020",
    description:
      "Health-related fraud has surged with fake medical treatments, insurance scams, prescription fraud, and exploitation of health anxieties, particularly targeting elderly and chronically ill individuals.",
    commonScams: [
      "Fake COVID-19 treatments and testing kits",
      "Health insurance scams targeting the uninsured",
      "Prescription drug scams and counterfeit medications",
      "Fake medical device sales and miracle cures",
      "Medical identity theft for fraudulent treatments",
      "Fake health screening and diagnostic services",
      "Telemedicine scams with unlicensed practitioners",
      "Medical debt collection fraud",
    ],
    targetDemographics: [
      "Elderly individuals with chronic conditions",
      "People without health insurance",
      "Individuals with rare or serious illnesses",
      "Mental health patients",
      "People seeking alternative treatments",
      "Caregivers and family members",
    ],
    preventionTips: [
      "Verify medical professionals through official registers",
      "Use only licensed pharmacies for prescriptions",
      "Be skeptical of miracle cures and guaranteed treatments",
      "Protect your NHS number and medical information",
      "Verify health insurance offers through official channels",
      "Report suspicious medical services or treatments",
    ],
    realExamples: [
      "Fake COVID-19 vaccines sold online during pandemic",
      "Counterfeit cancer treatments targeting desperate patients",
      "Medical identity theft for fraudulent NHS treatments",
      "Fake health insurance policies leaving people unprotected",
    ],
    reportingChannels: [
      "NHS Counter Fraud Authority",
      "General Medical Council (GMC)",
      "Medicines and Healthcare products Regulatory Agency (MHRA)",
      "Action Fraud: 0300 123 2040",
      "Local NHS Trust fraud departments",
    ],
  },
}

export const fetchLiveThreats = async (): Promise<LiveThreat[]> => {
  // In a production environment, this would fetch from a real threat intelligence API
  // const response = await fetch('https://api.cyberaware.com/v1/threats/live');
  // return response.json();

  // Simulating network latency and dynamic data retrieval
  await new Promise((resolve) => setTimeout(resolve, 1500));

  return [
    {
      id: '1',
      type: 'Phishing Campaign',
      target: 'Banking Credentials',
      time: '2m ago',
      severity: 'High',
    },
    {
      id: '2',
      type: 'Ransomware Variant',
      target: 'Healthcare Systems',
      time: '15m ago',
      severity: 'Critical',
    },
    {
      id: '3',
      type: 'Data Leak',
      target: 'Social Media API',
      time: '1h ago',
      severity: 'Medium',
    },
    {
      id: '4',
      type: 'Zero-Day Exploit',
      target: 'Cloud Infrastructure',
      time: '2h ago',
      severity: 'Critical',
    },
  ];
};

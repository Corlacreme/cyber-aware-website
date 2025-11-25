"use strict";(()=>{var e={};e.id=9314,e.ids=[9314],e.modules={20399:e=>{e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},30517:e=>{e.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},35956:(e,i,t)=>{t.r(i),t.d(i,{originalPathname:()=>v,patchFetch:()=>E,requestAsyncStorage:()=>y,routeModule:()=>h,serverHooks:()=>f,staticGenerationAsyncStorage:()=>g});var r={};t.r(r),t.d(r,{POST:()=>m});var a=t(49303),s=t(88716),o=t(60670),n=t(87070),c=t(51590),l=t(50720);async function p(e){let i={primaryThreats:[],attackScenarios:[],riskFactors:[]};return e.breachData?.totalExposures>0&&(i.primaryThreats.push("Credential stuffing attacks","Targeted phishing","Identity theft"),i.attackScenarios.push({scenario:"Credential Stuffing Attack",likelihood:e.breachData.totalExposures>5?"high":"medium",impact:"high",description:"Attackers use your exposed passwords to try accessing other accounts, banking on password reuse.",prevention:["Use unique passwords for every account","Enable 2FA on all important accounts","Use a password manager","Monitor for unauthorized logins"]}),e.breachData.sensitiveDataExposed&&i.riskFactors.push({factor:"Sensitive Data Exposure",severity:"critical",explanation:"Your sensitive personal information has been exposed in data breaches.",mitigation:["Monitor credit reports regularly","Consider credit freezing","Set up fraud alerts","Be extra vigilant for identity theft"]})),e.socialData?.profilesFound>10&&(i.primaryThreats.push("Social engineering","Spear phishing","Romance scams"),i.attackScenarios.push({scenario:"Personalized Social Engineering",likelihood:"high",impact:"medium",description:"Attackers use your public social media information to create convincing, personalized scam attempts.",prevention:["Limit personal information sharing","Review privacy settings regularly","Be suspicious of unsolicited contact","Verify requests through alternative channels"]})),e.socialData?.profilesFound>0&&(i.primaryThreats.push("AI voice cloning","Deepfake impersonation"),i.attackScenarios.push({scenario:"AI Voice Cloning Scam",likelihood:"medium",impact:"high",description:"Criminals use AI to clone your voice from social media videos to scam your family and friends.",prevention:["Establish family code words","Verify emergency calls through known numbers","Limit video content with clear voice samples","Educate family about voice cloning scams"]})),i}async function u(e,i){let t=[];return e.breachData?.totalExposures>0&&t.push({category:"immediate",priority:"critical",title:"Emergency Password Reset",description:`Your email has been found in ${e.breachData.totalExposures} data breaches. Immediate action required.`,actionSteps:["Change passwords for all accounts associated with this email","Start with banking, email, and social media accounts","Use strong, unique passwords for each account","Enable 2FA immediately on all changed accounts"],timeframe:"Next 24 hours",difficulty:"medium",impact:"high",resources:["Password manager recommendations","2FA setup guides"]}),e.socialData?.profilesFound>5&&t.push({category:"short_term",priority:"high",title:"Social Media Privacy Audit",description:`Found profiles on ${e.socialData.profilesFound} platforms with varying privacy levels.`,actionSteps:["Review privacy settings on all discovered platforms","Remove or limit personal information visibility","Disable location sharing where possible","Audit friend/connection lists"],timeframe:"Next 7 days",difficulty:"medium",impact:"high",resources:["Platform-specific privacy guides","Social media security checklist"]}),t.push({category:"long_term",priority:"medium",title:"Comprehensive Security Infrastructure",description:"Build a robust personal cybersecurity framework.",actionSteps:["Implement a password manager across all devices","Set up security monitoring for important accounts","Create a personal incident response plan","Regular security audits and updates"],timeframe:"Next 30-90 days",difficulty:"hard",impact:"high",resources:["Security tool recommendations","Personal security planning guides"]}),t.push({category:"ongoing",priority:"medium",title:"Continuous Security Monitoring",description:"Maintain ongoing awareness of your digital security posture.",actionSteps:["Monthly breach monitoring checks","Quarterly social media privacy audits","Annual comprehensive security reviews","Stay informed about emerging threats"],timeframe:"Ongoing",difficulty:"easy",impact:"medium",resources:["Monitoring service recommendations","Security news sources"]}),t}async function d(e,i,t){if(!process.env.OPENAI_API_KEY)return`PERSONALIZED CYBERSECURITY ADVISORY

Based on your comprehensive security assessment, here's your personalized action plan:

THREAT PROFILE:
• Risk Level: ${e.riskLevel.toUpperCase()}
• Primary Threats: ${i.primaryThreats.join(", ")}
• Key Vulnerabilities: ${e.vulnerabilities.join(", ")}

IMMEDIATE ACTIONS (Next 24-48 hours):
${t.filter(e=>"immediate"===e.category).map(e=>`• ${e.title}: ${e.description}`).join("\n")}

SHORT-TERM IMPROVEMENTS (Next 1-2 weeks):
${t.filter(e=>"short_term"===e.category).map(e=>`• ${e.title}: ${e.description}`).join("\n")}

Your security posture requires immediate attention in key areas. Focus on password security and privacy settings first.`;let{text:r}=await (0,c._4)({model:(0,l.fr)("gpt-4o"),system:"You are an elite cybersecurity consultant providing personalized, actionable security advice. You have deep expertise in threat modeling, risk assessment, and practical security implementations. Provide comprehensive, professional advice that's both technical and accessible. IMPORTANT: Return only plain text, no JSON objects or structured data.",prompt:`COMPREHENSIVE SECURITY CONSULTATION for ${e.name} (${e.email})

SECURITY PROFILE ANALYSIS:
Risk Level: ${e.riskLevel}
Breach Exposures: ${e.breachData?.totalExposures||0}
Social Platforms: ${e.socialData?.profilesFound||0}
Threat Vectors: ${e.threatVectors.join(", ")}
Vulnerabilities: ${e.vulnerabilities.join(", ")}
Strengths: ${e.strengths.join(", ")}

PERSONALIZED THREAT MODEL:
Primary Threats: ${i.primaryThreats.join(", ")}

Attack Scenarios:
${i.attackScenarios.map(e=>`
- ${e.scenario} (${e.likelihood} likelihood, ${e.impact} impact)
  ${e.description}
`).join("")}

Risk Factors:
${i.riskFactors.map(e=>`
- ${e.factor} (${e.severity} severity)
  ${e.explanation}
`).join("")}

PERSONALIZED RECOMMENDATIONS:
Immediate Actions (Next 24-48 hours):
${t.filter(e=>"immediate"===e.category).map(e=>`• ${e.title}: ${e.description}`).join("\n")}

Short-term Improvements (Next 1-2 weeks):
${t.filter(e=>"short_term"===e.category).map(e=>`• ${e.title}: ${e.description}`).join("\n")}

Long-term Strategy (Next 30-90 days):
${t.filter(e=>"long_term"===e.category).map(e=>`• ${e.title}: ${e.description}`).join("\n")}

Ongoing Monitoring:
${t.filter(e=>"ongoing"===e.category).map(e=>`• ${e.title}: ${e.description}`).join("\n")}

Provide a comprehensive, personalized cybersecurity consultation that includes:

1. **EXECUTIVE SUMMARY** - Your overall security posture and key concerns
2. **PERSONALIZED THREAT LANDSCAPE** - Specific threats you face based on your profile
3. **RISK PRIORITIZATION** - Which risks to address first and why
4. **DETAILED ACTION PLAN** - Step-by-step implementation guide
5. **ADVANCED SECURITY STRATEGIES** - Sophisticated protection measures
6. **EMERGING THREAT AWARENESS** - Future risks to monitor
7. **PERSONAL SECURITY PHILOSOPHY** - Long-term mindset and practices
8. **INCIDENT RESPONSE PLANNING** - What to do if you're compromised

Make this feel like a high-end security consultation with specific, actionable advice tailored to their unique risk profile. Include technical details where appropriate but keep it accessible. Return ONLY the consultation text, no JSON or structured objects.`});return r}async function m(e){try{let i,t;let{email:r,name:a,breachData:s,socialData:o,query:c}=await e.json();if(!r)return n.NextResponse.json({error:"Email is required"},{status:400});let l={email:r,name:a||"User",breachData:s,socialData:o,riskLevel:(i=0,(s?.totalExposures&&(i+=10*s.totalExposures,s.sensitiveDataExposed&&(i+=20)),o?.profilesFound&&(i+=2*o.profilesFound,o.highRiskPlatforms&&(i+=5*o.highRiskPlatforms)),i>75)?"critical":i>50?"high":i>25?"medium":"low"),threatVectors:function(e,i){let t=[];return e?.totalExposures>0&&t.push("Email-based attacks","Credential stuffing","Password spraying"),i?.profilesFound>5&&t.push("Social engineering","Spear phishing","OSINT reconnaissance"),i?.profilesFound>0&&t.push("AI-powered impersonation","Deepfake attacks"),t}(s,o),vulnerabilities:function(e,i){let t=[];return e?.totalExposures>3&&t.push("High breach exposure"),e?.sensitiveDataExposed&&t.push("Sensitive data compromised"),i?.profilesFound>10&&t.push("Extensive digital footprint"),i?.highRiskPlatforms>2&&t.push("High-risk platform exposure"),t}(s,o),strengths:function(e,i){let t=[];return e?.totalExposures||t.push("No known breach exposures"),i?.profilesFound<5&&t.push("Limited digital footprint"),i?.highRiskPlatforms||t.push("No high-risk platform exposure"),t}(s,o)},m=await p(l),h=await u(l,m),y=await d(l,m,h);return n.NextResponse.json({message:y,profile:{email:l.email,name:l.name,riskLevel:l.riskLevel,threatVectors:l.threatVectors,vulnerabilities:l.vulnerabilities,strengths:l.strengths},threatModel:{primaryThreats:m.primaryThreats,attackScenarios:m.attackScenarios.map(e=>({scenario:e.scenario,likelihood:e.likelihood,impact:e.impact,description:e.description,prevention:e.prevention})),riskFactors:m.riskFactors.map(e=>({factor:e.factor,severity:e.severity,explanation:e.explanation,mitigation:e.mitigation}))},recommendations:h.map(e=>({category:e.category,priority:e.priority,title:e.title,description:e.description,timeframe:e.timeframe,difficulty:e.difficulty,impact:e.impact})),securityScore:(t=100,l.breachData?.totalExposures&&(t-=5*l.breachData.totalExposures,l.breachData.sensitiveDataExposed&&(t-=20)),l.socialData?.profilesFound&&(t-=2*l.socialData.profilesFound,l.socialData.highRiskPlatforms&&(t-=5*l.socialData.highRiskPlatforms)),Math.max(0,t)),nextSteps:h.filter(e=>"immediate"===e.category).map(e=>e.title),riskLevel:l.riskLevel})}catch(e){return console.error("AI advisor error:",e),n.NextResponse.json({error:"Failed to generate personalized security advice"},{status:500})}}let h=new a.AppRouteRouteModule({definition:{kind:s.x.APP_ROUTE,page:"/api/security/ai-advisor/route",pathname:"/api/security/ai-advisor",filename:"route",bundlePath:"app/api/security/ai-advisor/route"},resolvedPagePath:"C:\\Users\\vatol\\Secondary\\City Tech Dropbox\\Oluwasegun Atolagbe\\Repo\\CyberAware\\cyber-aware-website\\app\\api\\security\\ai-advisor\\route.ts",nextConfigOutput:"",userland:r}),{requestAsyncStorage:y,staticGenerationAsyncStorage:g,serverHooks:f}=h,v="/api/security/ai-advisor/route";function E(){return(0,o.patchFetch)({serverHooks:f,staticGenerationAsyncStorage:g})}}};var i=require("../../../../webpack-runtime.js");i.C(e);var t=e=>i(i.s=e),r=i.X(0,[9276,5972,3615],()=>t(35956));module.exports=r})();
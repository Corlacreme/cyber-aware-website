"use strict";(()=>{var e={};e.id=2072,e.ids=[2072],e.modules={20399:e=>{e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},30517:e=>{e.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},45655:(e,s,i)=>{i.r(s),i.d(s,{originalPathname:()=>h,patchFetch:()=>f,requestAsyncStorage:()=>d,routeModule:()=>p,serverHooks:()=>y,staticGenerationAsyncStorage:()=>m});var t={};i.r(t),i.d(t,{POST:()=>c});var a=i(49303),r=i(88716),o=i(60670),n=i(87070),l=i(51590),u=i(50720);async function c(e){try{let{email:s,name:i}=await e.json();if(!s||!i)return n.NextResponse.json({error:"Email and name are required"},{status:400});let t=await fetch(`${e.nextUrl.origin}/api/security/email-check`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:s})}),a=await t.json(),r=await fetch(`${e.nextUrl.origin}/api/security/social-footprint`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:i,email:s})}),o=await r.json(),c=a.totalExposures?Math.min(100,15*a.totalExposures):0,p=o.analysis?.overallRiskScore||0,d=Math.round((c+p)/2),m=d>75?"critical":d>50?"high":d>25?"medium":"low",y="";if(process.env.OPENAI_API_KEY){let{text:e}=await (0,l._4)({model:(0,u.fr)("gpt-4o"),system:"You are a senior cybersecurity consultant providing a comprehensive digital security assessment. Be thorough, professional, and provide a structured analysis with clear action items.",prompt:`Complete digital security assessment for ${i} (${s}):

EMAIL SECURITY ANALYSIS:
- Total exposures found: ${a.totalExposures||0}
- Breach databases checked: ${a.sourcesChecked?.join(", ")||"Standard sources"}
- Data types exposed: ${a.comprehensiveAnalysis?.dataTypesExposed?.join(", ")||"None"}
- Sensitive breaches: ${a.comprehensiveAnalysis?.sensitiveBreaches||0}
- Risk level: ${a.riskLevel}

SOCIAL MEDIA FOOTPRINT:
- Platforms found: ${o.analysis?.totalProfilesFound||0}
- High-risk platforms: ${o.analysis?.highRiskPlatforms||0}
- OSINT findings: ${o.analysis?.osintFindings?.length||0}
- Social risk score: ${p}/100

OVERALL ASSESSMENT:
- Combined risk score: ${d}/100
- Risk classification: ${m}

Provide a comprehensive executive summary that includes:

1. **EXECUTIVE SUMMARY** - Overall security posture and key findings
2. **CRITICAL VULNERABILITIES** - Immediate threats requiring urgent attention
3. **EMAIL SECURITY STATUS** - Detailed breach analysis and implications
4. **DIGITAL FOOTPRINT ANALYSIS** - Social media exposure and privacy risks
5. **THREAT LANDSCAPE** - Specific attack vectors you're vulnerable to
6. **IMMEDIATE ACTION PLAN** - Top 5 urgent steps (next 24-48 hours)
7. **STRATEGIC SECURITY ROADMAP** - Long-term improvements (next 30-90 days)
8. **ONGOING MONITORING** - Continuous security practices

Structure this as a professional security briefing with clear priorities and timelines.`});y=e}else y=`COMPREHENSIVE DIGITAL SECURITY ASSESSMENT

EXECUTIVE SUMMARY:
Your digital security assessment reveals a ${m} risk profile based on ${a.totalExposures||0} email exposures and ${o.analysis?.totalProfilesFound||0} social media profiles found.

KEY FINDINGS:
• Email breach exposures: ${a.totalExposures||0}
• Social media platforms: ${o.analysis?.totalProfilesFound||0}
• High-risk social platforms: ${o.analysis?.highRiskPlatforms||0}
• Overall risk score: ${d}/100

IMMEDIATE ACTIONS NEEDED:
1. Change passwords for all accounts associated with ${s}
2. Enable two-factor authentication on all important accounts
3. Review privacy settings on discovered social media platforms
4. Monitor accounts for suspicious activity
5. Consider using a password manager

LONG-TERM RECOMMENDATIONS:
• Regular security audits of your digital footprint
• Implement comprehensive password hygiene
• Limit personal information sharing on social media
• Stay informed about emerging cyber threats
• Consider professional cybersecurity monitoring services

This assessment provides a baseline for improving your digital security posture.`;let h=[...a.recommendations||[],...o.recommendations||[],"\uD83D\uDD04 Regularly monitor your digital footprint","\uD83D\uDCDA Stay educated about emerging cyber threats","\uD83D\uDEE1️ Consider professional cybersecurity monitoring","\uD83D\uDCF1 Secure all your devices with strong authentication","\uD83C\uDF10 Use VPN for sensitive online activities"];return n.NextResponse.json({message:y,riskLevel:m,overallRiskScore:d,recommendations:[...new Set(h)],emailAnalysis:{totalExposures:a.totalExposures||0,breachCount:a.breachCount||0,pasteCount:a.pasteCount||0,sourcesChecked:a.sourcesChecked||[],riskLevel:a.riskLevel,comprehensiveAnalysis:a.comprehensiveAnalysis},socialAnalysis:{totalProfilesFound:o.analysis?.totalProfilesFound||0,highRiskPlatforms:o.analysis?.highRiskPlatforms||0,platforms:o.analysis?.platforms||[],osintFindings:o.analysis?.osintFindings||[],overallRiskScore:p,riskLevel:o.analysis?.riskLevel},assessment:{emailRisk:a.riskLevel,socialRisk:o.analysis?.riskLevel||"low",overallRisk:m,timestamp:new Date().toISOString(),nextReviewDate:new Date(Date.now()+2592e6).toISOString()}})}catch(e){return console.error("Full assessment error:",e),n.NextResponse.json({error:"Failed to complete comprehensive security assessment"},{status:500})}}let p=new a.AppRouteRouteModule({definition:{kind:r.x.APP_ROUTE,page:"/api/security/full-assessment/route",pathname:"/api/security/full-assessment",filename:"route",bundlePath:"app/api/security/full-assessment/route"},resolvedPagePath:"C:\\Users\\vatol\\Secondary\\City Tech Dropbox\\Oluwasegun Atolagbe\\Repo\\CyberAware\\cyber-aware-website\\app\\api\\security\\full-assessment\\route.ts",nextConfigOutput:"",userland:t}),{requestAsyncStorage:d,staticGenerationAsyncStorage:m,serverHooks:y}=p,h="/api/security/full-assessment/route";function f(){return(0,o.patchFetch)({serverHooks:y,staticGenerationAsyncStorage:m})}}};var s=require("../../../../webpack-runtime.js");s.C(e);var i=e=>s(s.s=e),t=s.X(0,[9276,5972,3615],()=>i(45655));module.exports=t})();
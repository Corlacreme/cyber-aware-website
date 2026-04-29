'use client'

import { useEffect, useState } from 'react'
import Script from 'next/script'
import clarity from '@microsoft/clarity'

export function Analytics() {
  const [consent, setConsent] = useState<string | null>(null)

  const umamiWebsiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID
  const umamiSrc = process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL || 'https://cloud.umami.is/script.js'
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID
  const bingId = process.env.NEXT_PUBLIC_BING_ID

  useEffect(() => {
    const status = sessionStorage.getItem('cookie-consent-status')
    setConsent(status)

    if (status === 'declined') {
      return
    }

    if (clarityId) {
      console.log("Analytics: Initializing Clarity")
      clarity.init(clarityId)
    } else {
      console.warn("Analytics: Clarity ID missing from environment")
    }

      if (bingId && typeof window !== 'undefined') {
        (function(w: any, d: Document, t: string, r: string, u: string) {
          var f: any, n: any, i: any;
          w[u] = w[u] || [], f = function() {
            var o: any = { ti: bingId };
            o.q = w[u], w[u] = new (window as any).UET(o), w[u].push("pageLoad")
          }, n = d.createElement(t), n.src = r, n.async = true, n.onload = n.onreadystatechange = function() {
            var s = (this as any).readyState;
            s && "loaded" !== s && "complete" !== s || (f(), n.onload = n.onreadystatechange = null)
          }, i = d.getElementsByTagName(t)[0], i.parentNode.insertBefore(n, i)
        })(window, document, "script", "//bat.bing.com/bat.js", "uetq");
      }
  }, [clarityId, bingId])

  if (consent === 'declined') {
    return null
  }

  return (
    <>
      {/* Umami Analytics */}
      {umamiWebsiteId && (
        <Script
          src={umamiSrc}
          data-website-id={umamiWebsiteId}
          strategy="afterInteractive"
        />
      )}

    </>
  )
}
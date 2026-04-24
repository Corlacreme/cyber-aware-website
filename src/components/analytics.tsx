'use client'

import { useEffect } from 'react'
import Script from 'next/script'
import clarity from '@microsoft/clarity'

export function Analytics() {
  const umamiWebsiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID
  const umamiSrc = process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL || 'https://cloud.umami.is/script.js'
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID

  useEffect(() => {
    if (clarityId) {
      clarity.init(clarityId)
    }
  }, [clarityId])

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
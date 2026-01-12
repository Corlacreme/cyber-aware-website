'use client'

import { useEffect } from 'react'

export function PwaInstaller() {
  useEffect(() => {
    if (
 'serviceWorker' in navigator &&
      (process.env.NODE_ENV === 'production' || process.env.NEXT_PUBLIC_VERCEL_ENV === 'preview')
    ) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
      })
    }
  }, [])

  return null
}
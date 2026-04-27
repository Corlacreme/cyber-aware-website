"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/src/components/ui/button"
import { Card, CardContent } from "@/src/components/ui/card"
import { Cookie, ShieldCheck } from "lucide-react"
import Link from "next/link"

export function CookieConsent() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    // Delay showing the banner slightly to ensure hydration and avoid layout shift
    const timer = setTimeout(() => {
      const consent = sessionStorage.getItem("cookie-consent-status")
      if (!consent) {
        setIsOpen(true)
      }
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  const handleAction = (status: "accepted" | "declined") => {
    sessionStorage.setItem("cookie-consent-status", status)
    setIsOpen(false)
    
    // Trigger a reload or notification for analytics scripts to initialize/terminate
    if (status === "accepted") {
      window.location.reload() 
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6 pointer-events-none"
        >
          <Card className="max-w-4xl mx-auto border-purple-100 shadow-2xl bg-white/95 backdrop-blur-sm pointer-events-auto overflow-hidden">
            <div className="h-1 w-full bg-gradient-to-r from-purple-500 to-pink-500" />
            <CardContent className="p-5 md:p-6">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="flex items-start gap-4 flex-1">
                  <div className="bg-purple-50 p-3 rounded-2xl shrink-0 hidden sm:block border border-purple-100">
                    <Cookie className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1 flex items-center gap-2">
                      Privacy & Cookies
                      <ShieldCheck className="h-4 w-4 text-green-500" />
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      We use cookies to enhance your experience and analyze platform traffic through 
                      <b> Microsoft Clarity</b> and <b>Umami</b>. Your data is used strictly for security 
                      diagnostics and UI improvements. Read our{" "}
                      <Link href="/cookies" className="text-purple-600 font-medium hover:underline">Cookie Policy</Link> for full details.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
                  <Button 
                    variant="ghost" 
                    className="text-gray-500 hover:text-gray-900 sm:w-32"
                    onClick={() => handleAction("declined")}
                  >
                    Essential Only
                  </Button>
                  <Button 
                    className="bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-200 sm:w-32"
                    onClick={() => handleAction("accepted")}
                  >
                    Accept All
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
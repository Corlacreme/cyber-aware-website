"use client"

import { useState, useRef, useEffect } from "react"

interface SpeechRecognitionOptions {
  onResult?: (transcript: string, isFinal: boolean) => void
  onError?: (error: any) => void
  onEnd?: () => void
}

export function useSpeechRecognition({ onResult, onError, onEnd }: SpeechRecognitionOptions = {}) {
  const [isListening, setIsListening] = useState(false)
  const [isSupported, setIsSupported] = useState(false)
  const recognitionRef = useRef<any>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      if (SpeechRecognition) {
        setIsSupported(true)
        const recognition = new SpeechRecognition()
        recognition.continuous = false
        recognition.interimResults = true
        recognition.lang = "en-GB"

        recognition.onresult = (event: any) => {
          const transcript = Array.from(event.results)
            .map((result: any) => result[0])
            .map((result: any) => result.transcript)
            .join("")
          
          if (onResult) {
            onResult(transcript, event.results[0].isFinal)
          }
        }

        recognition.onerror = (event: any) => {
          if (onError) {
            onError(event.error)
          }
          setIsListening(false)
        }

        recognition.onend = () => {
          if (onEnd) {
            onEnd()
          }
          setIsListening(false)
        }
        
        recognitionRef.current = recognition
      }
    }
  }, [onResult, onError, onEnd])

  const startListening = () => {
    if (recognitionRef.current) {
      setIsListening(true)
      recognitionRef.current.start()
    }
  }

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
      setIsListening(false)
    }
  }

  return {
    isListening,
    isSupported,
    startListening,
    stopListening,
  }
}

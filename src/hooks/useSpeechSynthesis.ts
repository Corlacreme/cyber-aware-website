"use client"

import { useState, useRef, useEffect } from "react"

/**
 *  * Custom React hook for text-to-speech using the Web Speech API.
 *  * Supports British English voice selection, customizable rate/pitch/volume.
 *  *
 *  * @returns {{isSpeaking: boolean, speak: (text: string) => void, stop: () => void}}
 *  */

export function useSpeechSynthesis() {
  const [isSpeaking, setIsSpeaking] = useState(false)
  const synthRef = useRef<SpeechSynthesis | null>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      synthRef.current = window.speechSynthesis
    }
  }, [])

  const speak = (text: string) => {
    if (synthRef.current) {
      synthRef.current.cancel()

      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.9
      utterance.pitch = 1
      utterance.volume = 0.8

      const voices = synthRef.current.getVoices()
      const britishVoice = voices.find((voice) => voice.lang === "en-GB") || voices[0]
      if (britishVoice) {
        utterance.voice = britishVoice
      }

      utterance.onstart = () => setIsSpeaking(true)
      utterance.onend = () => setIsSpeaking(false)
      utterance.onerror = () => setIsSpeaking(false)

      synthRef.current.speak(utterance)
    }
  }

  const stop = () => {
    if (synthRef.current) {
      synthRef.current.cancel()
      setIsSpeaking(false)
    }
  }

  return {
    isSpeaking,
    speak,
    stop,
  }
}

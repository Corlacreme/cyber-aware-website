"use client"

import Navigation from "@/src/components/Navigation"
import Footer from "@/src/components/Footer"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card"
import { Shield, MessageCircle } from "lucide-react"
import { useSpeechRecognition } from "@/src/hooks/useSpeechRecognition"
import { useSpeechSynthesis } from "@/src/hooks/useSpeechSynthesis"
import { UnsupportedBrowser } from "@/src/components/unsupported-browser"
import { VoiceControls } from "@/src/components/voice-controls"
import { StatusIndicators } from "@/src/components/status-indicators"
import { ConversationHistory } from "@/src/components/conversation-history"
import { QuickCommands } from "@/src/components/quick-commands"
import { DemoModal } from "@/src/components/demo-modal"

import { VoiceMessage } from "@/src/types"

export default function VoiceAssistant() {
  const [messages, setMessages] = useState<VoiceMessage[]>([
    {
      id: "1",
      type: "assistant",
      content:
        "Hello! I'm your voice-enabled security assistant. You can speak to me about your cybersecurity concerns, and I'll provide personalized advice. How can I help protect you today?",
      timestamp: new Date(),
    },
  ])
  const [transcript, setTranscript] = useState("")

  const { isSpeaking, speak, stop: stopSpeaking } = useSpeechSynthesis()

  const handleVoiceInput = async (text: string) => {
    const userMessage: VoiceMessage = {
      id: Date.now().toString(),
      type: "user",
      content: text,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])

    try {
      // Send to security API for processing
      const response = await fetch("/api/security/voice-query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: text }),
      })

      const data = await response.json()

      const assistantMessage: VoiceMessage = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: data.response || "I'm sorry, I couldn't process that request. Please try again.",
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
      speak(assistantMessage.content)
    } catch (error) {
      console.error("Voice query error:", error)
      const errorMessage: VoiceMessage = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: "I'm experiencing technical difficulties. Please try again later.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    }
  }

  const { isListening, isSupported, startListening, stopListening } = useSpeechRecognition({
    onResult: (transcript, isFinal) => {
      setTranscript(transcript)
      if (isFinal) {
        handleVoiceInput(transcript)
      }
    },
    onError: (error) => {
      console.error("Speech recognition error:", error)
    },
  })

  if (!isSupported) {
    return <UnsupportedBrowser />
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navigation />
      <div className="max-w-4xl mx-auto px-4 py-20">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Shield className="h-12 w-12 text-purple-400 mr-3" />
              <h1 className="text-4xl font-bold text-white">Voice Security Assistant</h1>
            </div>
            <p className="text-gray-300 text-lg">Speak naturally about your security concerns</p>
          </div>

          <Card className="bg-white/10 backdrop-blur-lg border-white/20 mb-6">
            <CardContent className="p-6">
              <VoiceControls
                isListening={isListening}
                isSpeaking={isSpeaking}
                startListening={startListening}
                stopListening={stopListening}
                stopSpeaking={stopSpeaking}
              />

              <StatusIndicators isListening={isListening} isSpeaking={isSpeaking} />

              {transcript && (
                <div className="mt-4 p-3 bg-gray-800 rounded-lg">
                  <p className="text-gray-300 text-sm">You're saying:</p>
                  <p className="text-white">{transcript}</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-lg border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <MessageCircle className="h-5 w-5 mr-2" />
                Conversation History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ConversationHistory messages={messages} speak={speak} />
            </CardContent>
          </Card>

          <QuickCommands />
          <DemoModal />
        </div>
        <Footer />
    </main>
  )
}
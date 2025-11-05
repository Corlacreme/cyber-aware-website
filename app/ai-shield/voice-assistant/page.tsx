"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Mic, MicOff, Volume2, VolumeX, Shield, MessageCircle } from "lucide-react"

interface VoiceMessage {
  id: string
  type: "user" | "assistant"
  content: string
  timestamp: Date
  audioUrl?: string
}

export default function VoiceAssistant() {
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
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
  const [isSupported, setIsSupported] = useState(false)

  const recognitionRef = useRef<any>(null)
  const synthRef = useRef<SpeechSynthesis | null>(null)

  useEffect(() => {
    // Check for speech recognition support
    if (typeof window !== "undefined") {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      if (SpeechRecognition) {
        setIsSupported(true)
        recognitionRef.current = new SpeechRecognition()
        recognitionRef.current.continuous = false
        recognitionRef.current.interimResults = true
        recognitionRef.current.lang = "en-GB"

        recognitionRef.current.onresult = (event: any) => {
          const transcript = Array.from(event.results)
            .map((result: any) => result[0])
            .map((result: any) => result.transcript)
            .join("")

          setTranscript(transcript)

          if (event.results[0].isFinal) {
            handleVoiceInput(transcript)
          }
        }

        recognitionRef.current.onerror = (event: any) => {
          console.error("Speech recognition error:", event.error)
          setIsListening(false)
        }

        recognitionRef.current.onend = () => {
          setIsListening(false)
        }
      }

      synthRef.current = window.speechSynthesis
    }
  }, [])

  const startListening = () => {
    if (recognitionRef.current && isSupported) {
      setIsListening(true)
      setTranscript("")
      recognitionRef.current.start()
    }
  }

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
      setIsListening(false)
    }
  }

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

      // Speak the response
      speakText(assistantMessage.content)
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

  const speakText = (text: string) => {
    if (synthRef.current) {
      // Cancel any ongoing speech
      synthRef.current.cancel()

      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.9
      utterance.pitch = 1
      utterance.volume = 0.8

      // Try to use a British English voice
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

  const stopSpeaking = () => {
    if (synthRef.current) {
      synthRef.current.cancel()
      setIsSpeaking(false)
    }
  }

  if (!isSupported) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-white/10 backdrop-blur-lg border-white/20">
              <CardContent className="p-8 text-center">
                <MicOff className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-white mb-4">Voice Assistant Not Supported</h2>
                <p className="text-gray-300 mb-4">
                  Your browser doesn't support speech recognition. Please use a modern browser like Chrome, Edge, or
                  Safari.
                </p>
                <Button onClick={() => (window.location.href = "/")} className="bg-purple-600 hover:bg-purple-700">
                  Back to Text Chat
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Shield className="h-12 w-12 text-purple-400 mr-3" />
              <h1 className="text-4xl font-bold text-white">Voice Security Assistant</h1>
            </div>
            <p className="text-gray-300 text-lg">Speak naturally about your security concerns</p>
          </div>

          {/* Voice Controls */}
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 mb-6">
            <CardContent className="p-6">
              <div className="flex items-center justify-center space-x-4">
                <Button
                  onClick={isListening ? stopListening : startListening}
                  className={`px-8 py-4 text-lg ${
                    isListening ? "bg-red-600 hover:bg-red-700" : "bg-green-600 hover:bg-green-700"
                  }`}
                  disabled={isSpeaking}
                >
                  {isListening ? (
                    <>
                      <MicOff className="h-6 w-6 mr-2" />
                      Stop Listening
                    </>
                  ) : (
                    <>
                      <Mic className="h-6 w-6 mr-2" />
                      Start Speaking
                    </>
                  )}
                </Button>

                <Button
                  onClick={isSpeaking ? stopSpeaking : () => {}}
                  className={`px-6 py-4 ${isSpeaking ? "bg-orange-600 hover:bg-orange-700" : "bg-gray-600"}`}
                  disabled={!isSpeaking}
                >
                  {isSpeaking ? (
                    <>
                      <VolumeX className="h-5 w-5 mr-2" />
                      Stop Speaking
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-5 w-5 mr-2" />
                      Assistant Silent
                    </>
                  )}
                </Button>
              </div>

              {/* Status Indicators */}
              <div className="flex justify-center space-x-4 mt-4">
                {isListening && (
                  <Badge className="bg-green-100 text-green-800 border-green-200">
                    <Mic className="h-3 w-3 mr-1" />
                    Listening...
                  </Badge>
                )}
                {isSpeaking && (
                  <Badge className="bg-blue-100 text-blue-800 border-blue-200">
                    <Volume2 className="h-3 w-3 mr-1" />
                    Speaking...
                  </Badge>
                )}
              </div>

              {/* Live Transcript */}
              {transcript && (
                <div className="mt-4 p-3 bg-gray-800 rounded-lg">
                  <p className="text-gray-300 text-sm">You're saying:</p>
                  <p className="text-white">{transcript}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Conversation History */}
          <Card className="bg-white/10 backdrop-blur-lg border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <MessageCircle className="h-5 w-5 mr-2" />
                Conversation History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {messages.map((message) => (
                  <div key={message.id} className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[80%] rounded-lg p-4 ${
                        message.type === "user" ? "bg-purple-600 text-white" : "bg-white/20 text-white backdrop-blur-sm"
                      }`}
                    >
                      <div className="whitespace-pre-wrap">{message.content}</div>
                      <div className="text-xs opacity-70 mt-2 flex items-center justify-between">
                        <span>{message.timestamp.toLocaleTimeString()}</span>
                        {message.type === "assistant" && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => speakText(message.content)}
                            className="h-6 w-6 p-0 text-white/70 hover:text-white"
                          >
                            <Volume2 className="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Voice Commands */}
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 mt-6">
            <CardHeader>
              <CardTitle className="text-white text-lg">Try These Voice Commands:</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="space-y-2">
                  <p className="text-purple-300 font-semibold">Security Checks:</p>
                  <ul className="text-gray-300 space-y-1">
                    <li>"Check if my email has been breached"</li>
                    <li>"What's my current risk level?"</li>
                    <li>"Scan my social media presence"</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <p className="text-purple-300 font-semibold">Security Advice:</p>
                  <ul className="text-gray-300 space-y-1">
                    <li>"How do I enable two-factor authentication?"</li>
                    <li>"What should I do if I've been scammed?"</li>
                    <li>"Help me secure my social media"</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

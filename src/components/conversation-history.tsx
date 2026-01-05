import { Button } from "@/src/components/ui/button"
import { Volume2 } from "lucide-react"
import { VoiceMessage } from "@/src/lib/interfaces"


interface ConversationHistoryProps {
  messages: VoiceMessage[]
  speak: (text: string) => void
}

export function ConversationHistory({ messages, speak }: ConversationHistoryProps) {
  return (
    <div aria-live="polite" aria-atomic="true" className="space-y-4 max-h-96 overflow-y-auto">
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
                  onClick={() => speak(message.content)}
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
  )
}

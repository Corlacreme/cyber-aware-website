import { Button } from "@/src/components/ui/button"
import { Mic, MicOff, Volume2, VolumeX } from "lucide-react"

interface VoiceControlsProps {
  isListening: boolean
  isSpeaking: boolean
  startListening: () => void
  stopListening: () => void
  stopSpeaking: () => void
}

export function VoiceControls({
  isListening,
  isSpeaking,
  startListening,
  stopListening,
  stopSpeaking,
}: VoiceControlsProps) {
  return (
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
  )
}

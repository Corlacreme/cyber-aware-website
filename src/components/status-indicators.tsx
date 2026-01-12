import { Badge } from "@/src/components/ui/badge"
import { Mic, Volume2 } from "lucide-react"

interface StatusIndicatorsProps {
  isListening: boolean
  isSpeaking: boolean
}

export function StatusIndicators({ isListening, isSpeaking }: StatusIndicatorsProps) {
  return (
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
  )
}

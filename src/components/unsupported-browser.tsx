import { Card, CardContent } from "@/src/components/ui/card"
import { Button } from "@/src/components/ui/button"
import { MicOff } from "lucide-react"

export function UnsupportedBrowser() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-white/10 backdrop-blur-lg border-white/20">
            <CardContent className="p-8 text-center">
              <MicOff className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white mb-4">Voice Assistant Not Supported</h2>
              <p className="text-gray-300 mb-4">
                Your browser doesn&apos;t support speech recognition. Please use a modern browser like Chrome, Edge, or
                Safari.
              </p>
              <Button onClick={() => (window.location.href = "/ai-shield")} className="bg-purple-600 hover:bg-purple-700">
                Back to Text Chat
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

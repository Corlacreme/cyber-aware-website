import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card"

export function QuickCommands() {
  return (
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
  )
}

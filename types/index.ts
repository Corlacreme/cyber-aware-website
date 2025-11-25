export interface VoiceMessage {
    id: string
    type: "user" | "assistant"
    content: string
    timestamp: Date
    audioUrl?: string
}

export interface Message {
  id: string;
  type: "user" | "assistant";
  content: string;
  timestamp: Date;
  riskLevel?: "low" | "medium" | "high" | "critical";
  recommendations?: string[];
  data?: any;
}

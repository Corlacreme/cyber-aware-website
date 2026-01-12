"use client";

import ReactMarkdown from 'react-markdown';
import { Badge } from "@/src/components/ui/badge";
import { Shield, AlertTriangle, CheckCircle, Eye } from "lucide-react";
import { Message } from "@/src/lib/interfaces"; // Updated to use new interfaces module
import { useEffect, useState } from 'react'; // For timestamp client-side rendering

interface ChatMessageProps {
  message: Message;
}

// Utility function to get risk color
const getRiskColor = (level?: string) => {
    switch (level) {
      case "low":
      case "very_low":
        return "bg-green-100 text-green-800 border-green-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "critical":
      case "very_high":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
};

// Utility function to get risk icon
const getRiskIcon = (level?: string) => {
    switch (level) {
      case "low":
      case "very_low":
        return <CheckCircle className="h-4 w-4" />
      case "medium":
        return <Eye className="h-4 w-4" />
      case "high":
      case "critical":
      case "very_high":
        return <AlertTriangle className="h-4 w-4" />
      default:
        return <Shield className="h-4 w-4" />
    }
};


export function ChatMessage({ message }: ChatMessageProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div
      key={message.id}
      className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[85%] rounded-lg p-4 ${
          message.type === "user" ? "bg-purple-600 text-white" : "bg-gray-100 text-gray-800"
        }`}
      >
        <div className="whitespace-pre-wrap">
          <ReactMarkdown>{message.content}</ReactMarkdown>
        </div>

        {message.riskLevel && (
          <div className="mt-3">
            <Badge
              className={`${getRiskColor(message.riskLevel)} flex items-center space-x-1`}
            >
              {getRiskIcon(message.riskLevel)}
              <span className="capitalize">{message.riskLevel.replace("_", " ")} Risk</span>
            </Badge>
          </div>
        )}

        {message.recommendations && message.recommendations.length > 0 && (
          <div className="mt-3">
            <h4 className="font-semibold mb-2">🛡️ Key Recommendations:</h4>
            <ul className="list-disc list-inside space-y-1 text-sm">
              {message.recommendations.slice(0, 5).map((rec, index) => (
                <li key={index}>{rec}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="text-xs opacity-70 mt-2">
          {isClient ? message.timestamp.toLocaleTimeString() : ""}
        </div>
      </div>
    </div>
  );
}

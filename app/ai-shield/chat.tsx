"use client";

import { useEffect, useRef } from "react";
import Link from "next/link"
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { ScrollArea } from "@/src/components/ui/scroll-area";
import { Send, Brain, Mic } from "lucide-react";
import { ChatMessage } from "@/src/components/chat-message"; // Import ChatMessage component
import { useChatLogic } from "@/src/hooks/useChatLogic";

export default function AIShieldPageContent() {
  const { messages, input, setInput, isLoading, currentStep, processMessage } = useChatLogic();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  return (
    <div className="flex flex-col h-full w-full bg-white">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-white/80 backdrop-blur-sm z-10">
        <div className="flex items-center gap-3">
          <div className="bg-purple-100 p-2 rounded-lg">
            <Brain className="h-5 w-5 text-purple-600" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-gray-900">AI Shield Sentinel</h2>
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-xs text-gray-500 font-medium">Active & Monitoring</span>
            </div>
          </div>
        </div>
      </div>

      {/* Part 1: Scrollable Messages Window */}
      <div className="flex-1 overflow-hidden relative bg-gray-50/30">
        <ScrollArea className="h-full w-full px-6">
          <div className="py-6 space-y-6">
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}

            {isLoading && (
              <div className="flex justify-start w-full animate-in fade-in duration-300">
                <div className="bg-white border border-gray-100 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-3">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                  </div>
                  <span className="text-sm text-gray-500 font-medium">
                    {currentStep === "email"
                      ? "Scanning databases..."
                      : currentStep === "name"
                      ? "Verifying identity..."
                      : "Analyzing..."}
                  </span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} className="h-4" />
          </div>
        </ScrollArea>
      </div>

      {/* Part 2: Input Area with Mic and Send */}
      <div className="p-4 bg-white border-t border-gray-100">
        <div className="flex items-center gap-3 max-w-3xl mx-auto w-full">
          <Link href="/ai-shield/voice-assistant">
          <Button
            variant="ghost"
            size="icon"
            className="h-12 w-12 rounded-full text-gray-400 hover:text-purple-600 hover:bg-purple-50 transition-colors"
            onClick={() => {}} // Placeholder for mic functionality
            title="Voice Input"
          >
            <Mic className="h-5 w-5" />
          </Button>
          </Link>

          <div className="flex-1 relative">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                currentStep === "email"
                  ? "Enter your email address..."
                  : currentStep === "name"
                  ? "Enter your full name..."
                  : "Type your message here..."
              }
              onKeyDown={(e) => e.key === "Enter" && processMessage()}
              disabled={isLoading}
              className="h-12 rounded-full border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-purple-100 focus:border-purple-300 pl-6 pr-4 transition-all shadow-sm"
            />
          </div>

          <Button
            onClick={processMessage}
            disabled={isLoading || !input.trim()}
            className={`h-12 w-12 rounded-full shadow-md transition-all duration-200 ${
              input.trim()
                ? "bg-purple-600 hover:bg-purple-700 text-white translate-x-0"
                : "bg-gray-100 text-gray-300 cursor-not-allowed"
            }`}
          >
            <Send className="h-5 w-5 ml-0.5" />
          </Button>
        </div>
        <div className="text-center mt-3">
          <p className="text-[10px] text-gray-400 font-medium">
            Protected by End-to-End Encryption • CyberAware Shield™
          </p>
        </div>
      </div>
    </div>
  );
}

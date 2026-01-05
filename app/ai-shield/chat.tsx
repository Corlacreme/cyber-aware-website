"use client";

import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { ScrollArea } from "@/src/components/ui/scroll-area";
import { Send, Brain } from "lucide-react";
import { Message } from "@/src/types"; // Import Message interface
import { apiClient } from "@/src/lib/api-client"; 
import { ChatMessage } from "@/src/components/chat-message"; // Import ChatMessage component
import { useUser } from "@/src/context/UserContext";

export const useChatLogic = () => {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState<"email" | "name" | "complete">( "email" );
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", 
      type: "assistant", 
      content: `🛡️ **Welcome to AI Shield Sentinel - Your Complete Cybersecurity Command Center**\n\nI'm your advanced AI security advisor with comprehensive protection capabilities:\n\n🔍 **Email Breach Check** - Scan against **15+ billion compromised accounts** from major data breaches\n🌐 **Social Footprint Analysis** - Discover your digital presence across **50+ social platforms**  \n🤖 **AI-Powered Advice** - Get personalized security recommendations from advanced AI\n🎤 **Voice Assistant** - Speak your security concerns naturally\n📊 **Security Dashboard** - Monitor your complete security posture in real-time\n🎯 **Fraud Score** - Calculate your comprehensive fraud risk with advanced algorithms`, 
      timestamp: new Date() 
    },
    {
      id: "2",
      type: "assistant",
      content: "**Ready to secure your digital life?** To begin your comprehensive security assessment, please share your email address.",
      timestamp: new Date(),
    },
  ]);
  const { userEmail, setUserEmail, setUserName } = useUser();

  const addMessage = (message: Message) => setMessages(prev => [...prev, message]);

  const processMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: input,
      timestamp: new Date(),
    };

    addMessage(userMessage);
    setIsLoading(true);
    const currentInput = input;
    setInput("");

    try {
      if (currentStep === "email") {
        await handleEmailStep(currentInput);
      } else if (currentStep === "name") {
        await handleNameStep(currentInput);
      } else {
        if (currentInput.trim().length < 5) {
          const errorMessage: Message = {
            id: (Date.now() + 1).toString(),
            type: "assistant",
            content: "Please ask a more specific security question.",
            timestamp: new Date(),
          };

          addMessage(errorMessage);
          setIsLoading(false);
          return;
        }
        handleFollowUpQuestion();
      }
    } catch (error) {
      console.error("Error processing message:", error);
      const errorMessage: Message = { 
        id: (Date.now() + 1).toString(), 
        type: "assistant", 
        content: "I apologize, but I encountered an error. This is a demo environment. Please try again later.", 
        timestamp: new Date(), 
        riskLevel: "medium" 
      };
      addMessage(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmailStep = async (currentInput: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(currentInput)) {
      addMessage({ 
        id: (Date.now() + 1).toString(), 
        type: "assistant", 
        content: "That doesn't look like a valid email address. Please provide a valid email to proceed. For example: name@example.com", 
        timestamp: new Date() 
      });
      return;
    }

    setUserEmail(currentInput);

    try {      
      const data = await apiClient.checkBreaches(currentInput);
      addMessage({ 
        id: (Date.now() + 1).toString(), 
        type: "assistant", 
        content: data.message || "I've completed the initial scan.", 
        timestamp: new Date() 
      });
      addMessage({
        id: (Date.now() + 2).toString(),
        type: "assistant",
        content: "Now, to personalize your security report, could you please provide your full name?",
        timestamp: new Date(),
      });
      setCurrentStep("name");
    } catch (apiError) {
      console.warn("API fallback: comprehensive-breach-check failed. Using demo response.", apiError);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: "I apologize, but I couldn't complete the email scan due to an API error. Please try again later.",
        timestamp: new Date(),
      };
      addMessage(errorMessage);
    }
  };

  const handleNameStep = async (currentInput: string) => {
    if (currentInput.trim().length < 2 || currentInput.trim().split(" ").length < 2) {
      addMessage({ 
        id: (Date.now() + 1).toString(), 
        type: "assistant", 
        content: "Please enter a valid full name to continue. For example: John Doe", 
        timestamp: new Date() 
      });
      return;
    }

    setUserName(currentInput);

    try {
      const { aiAdvisorData } = await apiClient.getFullAnalysis(userEmail, currentInput);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: `Thanks, ${currentInput}.\n\n` + (aiAdvisorData.message || "I've completed your security analysis. Please check the results above."),
        timestamp: new Date(),
        riskLevel: aiAdvisorData.riskLevel || aiAdvisorData.results?.riskLevel || aiAdvisorData.fraudScore?.riskLevel,
        recommendations: (Array.isArray(aiAdvisorData.recommendations) ? aiAdvisorData.recommendations.filter((rec: any) => typeof rec === "string").slice(0, 5) : aiAdvisorData.results?.recommendations?.filter((rec: any) => typeof rec === "string").slice(0, 5)) || [],
        data: { riskLevel: aiAdvisorData.riskLevel, securityScore: aiAdvisorData.securityScore, summary: aiAdvisorData.summary },
      };

      addMessage(assistantMessage);
      setCurrentStep("complete");
      addMessage({
        id: (Date.now() + 2).toString(),
        type: "assistant",
        content: `Your analysis is complete, ${currentInput}. What security questions do you have for me?`,
        timestamp: new Date(),
      });
    } catch (apiError) {
      console.warn("API fallback: Full analysis failed. Using demo response.", apiError);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: "I apologize, but I couldn't complete the full analysis due to an API error. Please try again later.",
        timestamp: new Date(),
      };
      addMessage(errorMessage);
    }
  };

  const handleFollowUpQuestion = () => {
    const followUpMessage: Message = {
      id: (Date.now() + 1).toString(),
      type: "assistant",
      content: "This feature is currently in development. To ask live questions and get real-time security advice in the future, please consider signing up for the AI Shield beta program.",
      timestamp: new Date(),
    };
    addMessage(followUpMessage);
  };

  return { messages, input, setInput, isLoading, currentStep, processMessage };
};

export default function AIShieldPageContent() {
  const { messages, input, setInput, isLoading, currentStep, processMessage } = useChatLogic();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  return (
    <div className="relative">
      <Card className="bg-white/60 backdrop-blur-sm flex flex-col h-[75vh] max-h-[700px] min-h-[500px]">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Brain className="h-5 w-5 mr-2" /> AI Security Advisor
          </CardTitle>
        </CardHeader>

        <CardContent className="flex-grow flex flex-col p-4 overflow-hidden">
          <ScrollArea className="flex-grow pr-4" ref={scrollAreaRef}>
            <div aria-live="polite" aria-atomic="true" className="space-y-4">
              {messages.map((message) => (
                <ChatMessage key={message.id} message={message}  />
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 text-gray-800 rounded-lg p-3">
                    <div className="flex items-center space-x-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-800"></div>

                      <span>
                        {currentStep === "email"
                          ? "Scanning 15+ billion breach records..."
                          : currentStep === "name"
                          ? "Analyzing 50+ social platforms..."
                          : "Generating AI-powered insights..."}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          <div className="flex space-x-2 mt-4 shrink-0">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                currentStep === "email"
                  ? "Enter your email address..."
                  : currentStep === "name"
                  ? "Enter your full name..."
                  : "Ask a security question..."
              }
              onKeyPress={(e) => e.key === "Enter" && processMessage()}
              disabled={isLoading}
              className="bg-white border-gray-300 text-gray-900 placeholder-gray-400"
            />

            <Button
              onClick={processMessage}
              disabled={isLoading || !input.trim()}
              className="bg-purple-600 hover:bg-purple-700"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

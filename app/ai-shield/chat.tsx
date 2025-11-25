"use client";

import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Brain } from "lucide-react";
import { Message } from "@/types"; // Import Message interface
import { ChatMessage } from "@/components/chat-message"; // Import ChatMessage component

interface AIShieldPageContentProps {
  userEmail: string;
  setUserEmail: (email: string) => void;
  setUserName: (name: string) => void;
}

const useChatLogic = ({ userEmail, setUserEmail, setUserName }: AIShieldPageContentProps) => {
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
      const response = await fetch("/api/security/comprehensive-breach-check", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ email: currentInput }),
            }
          );

      const data = await response.json();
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
      addMessage({ 
        id: (Date.now() + 1).toString(),     
        type: "assistant", 
        content: "Great! Let's move to the next step.", 
        timestamp: new Date() 
      });
      addMessage({
        id: (Date.now() + 2).toString(),
        type: "assistant",
        content: "To personalize your security report, could you please provide your full name?",
        timestamp: new Date(),
      });
      setCurrentStep("name");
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
      // In a real scenario, you might chain these or use Promise.all
      const socialResponse = await fetch("/api/security/social-platforms-scan", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: userEmail, name: currentInput }) });
      if (!socialResponse.ok) throw new Error("Social scan API call failed");
      const socialData = await socialResponse.json();

      const breachResponse = await fetch("/api/security/comprehensive-breach-check", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: userEmail }) });
      if (!breachResponse.ok) throw new Error("Breach check API call failed");
      const breachData = await breachResponse.json();

      const aiAdvisorResponse = await fetch("/api/security/ai-advisor", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: userEmail, name: currentInput, breachData: breachData.results, socialData: socialData.results }) });
      if (!aiAdvisorResponse.ok) throw new Error("AI advisor API call failed");
      const data = await aiAdvisorResponse.json();

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: `Thanks, ${currentInput}.\n\n` + (data.message || "I've completed your security analysis. Please check the results above."),
        timestamp: new Date(),
        riskLevel: data.riskLevel || data.results?.riskLevel || data.fraudScore?.riskLevel,
        recommendations: (Array.isArray(data.recommendations) ? data.recommendations.filter((rec: any) => typeof rec === "string").slice(0, 5) : data.results?.recommendations?.filter((rec: any) => typeof rec === "string").slice(0, 5)) || [],
        data: { riskLevel: data.riskLevel, securityScore: data.securityScore, summary: data.summary },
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
      showDemoReport(currentInput);
    }
  };

  const showDemoReport = (name: string) => {
          const demoReportMessage: Message = {
            id: (Date.now() + 1).toString(),
            type: "assistant",
            content: `Thanks, ${name}. Here is a **demo** of your AI Shield security report. For a complete and real-time analysis, please sign up for our beta.\n\n---\n\n### Simulated Security Analysis\n\n*   **Data Breaches:** Your email was found in a simulated data breach from a major e-commerce site (2022).\n*   **Social Media Footprint:** We found 2 public profiles linked to your name that may require privacy setting adjustments.\n*   **Overall Risk Score:** 68/100 (Medium Risk)`,
            timestamp: new Date(),
            riskLevel: "medium",
            recommendations: [
              "Enable Two-Factor Authentication (2FA) on all key accounts.",
              "Review and tighten privacy settings on your social media profiles.",
              "Use a password manager to create and store unique, strong passwords.",
            ],
          };

          const ctaMessage: Message = {
            id: (Date.now() + 2).toString(),
            type: "assistant",
            content:
              "Our full AI Shield Sentinel goes much deeper, scanning billions of breach records and analyzing your full digital footprint in real-time.\n\n**[Click here to sign up for the beta and get your real, comprehensive security report.](/register/ai-shield)**",
            timestamp: new Date(),
          };
    const followUpPrompt: Message = {
        id: (Date.now() + 3).toString(),
        type: "assistant",
        content: `Now, ${name}, you can ask me any security-related questions about your report or other topics.`,
        timestamp: new Date(),
    };

    setMessages(prev => [...prev, demoReportMessage, ctaMessage, followUpPrompt]);
    setCurrentStep("complete");
  };


  const handleFollowUpQuestion = () => {
    const followUpMessage: Message = {
      id: (Date.now() + 1).toString(),
      type: "assistant",
      content: "This is a demo environment. To ask live questions and get real-time security advice, please sign up for the AI Shield beta program using the form at this link: https://cyberawaregroup.org/register/ai-shield",
      timestamp: new Date(),
    };
    addMessage(followUpMessage);
  };

  return { messages, input, setInput, isLoading, currentStep, processMessage };
};

export default function AIShieldPageContent(props: AIShieldPageContentProps) {
  const { messages, input, setInput, isLoading, currentStep, processMessage } = useChatLogic(props);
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
      <Card className="bg-white/60 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Brain className="h-5 w-5 mr-2" /> AI Security Advisor
          </CardTitle>
        </CardHeader>

        <CardContent>
          <ScrollArea className="h-96 mb-4 pr-4" ref={scrollAreaRef}>
            <div className="space-y-4">
              {messages.map((message) => (
                <ChatMessage key={message.id} message={message}  />
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 text-gray-800 rounded-lg p-4">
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

          <div className="flex space-x-2">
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

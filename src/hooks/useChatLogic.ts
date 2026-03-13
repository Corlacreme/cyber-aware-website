import { useState, useEffect } from "react";
import { Message } from "@/src/types";
import { apiClient } from "@/src/lib/api-client";
import { readUIMessageStream } from 'ai';
import { useUser } from "@/src/context/UserContext";
import {
  EMAIL_RESULT_TEMPLATES,
  NAME_REQUEST_TEMPLATES,
  NAME_RESULT_TEMPLATES,
  COMPLETION_PROMPT_TEMPLATES,
  INVALID_EMAIL_TEMPLATES,
  INVALID_NAME_TEMPLATES,
  ERROR_TEMPLATES,
  getRandomTemplate
} from "@/src/lib/chatbot/chat-templates";

export const useChatLogic = () => {
  const { userEmail, userName, setUserEmail, setUserName } = useUser();
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState<"email" | "name" | "complete">( "email" );
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    if (userName && userEmail) {
      setCurrentStep("complete");
      setMessages([
        {
          id: "1",
          type: "assistant",
          content: `Welcome back, **${userName}**! I'm ready to assist with your security needs. What can I help you with today?`,
          timestamp: new Date(),
        },
      ]);
    } else {
      setMessages([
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
    }
  }, [userEmail, userName]);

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
        if (currentInput.trim().length < 5) { // Keep short query validation
          addMessage({ id: (Date.now() + 1).toString(), type: "assistant", content: "Your query is too short. Please provide more details.", timestamp: new Date() });
          setIsLoading(false);
          return;
        }
        await handleFollowUp();
      }
    } catch (error) {
      console.error("Error processing message:", error);
      const errorMessage: Message = { 
        id: (Date.now() + 1).toString(), 
        type: "assistant", 
        content: getRandomTemplate(ERROR_TEMPLATES, { details: "This is a demo environment." }), 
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
        content: getRandomTemplate(INVALID_EMAIL_TEMPLATES, {}), 
        timestamp: new Date() 
      });
      return;
    }

    setUserEmail(currentInput);

    try {      
      const data = await apiClient.checkBreaches(currentInput);
      
      const resultMessage = getRandomTemplate(EMAIL_RESULT_TEMPLATES, {
        email: currentInput,
        result: data.message || "I've completed the initial scan."
      });

      addMessage({ 
        id: (Date.now() + 1).toString(), 
        type: "assistant", 
        content: resultMessage, 
        timestamp: new Date() 
      });

      const nameRequestMessage = getRandomTemplate(NAME_REQUEST_TEMPLATES, {});

      addMessage({
        id: (Date.now() + 2).toString(),
        type: "assistant",
        content: nameRequestMessage,
        timestamp: new Date(),
      });
      setCurrentStep("name");
    } catch (apiError) {
      console.warn("API fallback: comprehensive-breach-check failed. Using demo response.", apiError);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: getRandomTemplate(ERROR_TEMPLATES, { details: "I couldn't complete the email scan due to an API error." }),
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
        content: getRandomTemplate(INVALID_NAME_TEMPLATES, {}), 
        timestamp: new Date() 
      });
      return;
    }

    setUserName(currentInput);

    try {
      const { aiAdvisorData } = await apiClient.getFullAnalysis(userEmail, currentInput);
      
      const resultMessage = getRandomTemplate(NAME_RESULT_TEMPLATES, {
        name: currentInput,
        result: aiAdvisorData.message || "I've completed your security analysis. Please check the results above."
      });

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: resultMessage,
        timestamp: new Date(),
        riskLevel: aiAdvisorData.riskLevel || aiAdvisorData.results?.riskLevel || aiAdvisorData.fraudScore?.riskLevel,
        recommendations: (Array.isArray(aiAdvisorData.recommendations) ? aiAdvisorData.recommendations.filter((rec: any) => typeof rec === "string").slice(0, 5) : aiAdvisorData.results?.recommendations?.filter((rec: any) => typeof rec === "string").slice(0, 5)) || [],
        data: { riskLevel: aiAdvisorData.riskLevel, securityScore: aiAdvisorData.securityScore, summary: aiAdvisorData.summary },
      };

      addMessage(assistantMessage);
      setCurrentStep("complete");

      const completionMessage = getRandomTemplate(COMPLETION_PROMPT_TEMPLATES, { name: currentInput });

      addMessage({
        id: (Date.now() + 2).toString(),
        type: "assistant",
        content: completionMessage,
        timestamp: new Date(),
      });
    } catch (apiError) {
      console.warn("API fallback: Full analysis failed. Using demo response.", apiError);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: getRandomTemplate(ERROR_TEMPLATES, { details: "I couldn't complete the full analysis due to an API error." }),
        timestamp: new Date(),
      };
      addMessage(errorMessage);
    }
  };

  const handleFollowUp = async () => {
    const assistantMessageId = (Date.now() + 1).toString();

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        body: JSON.stringify({ messages }),
        headers: { 'Content-Type': 'application/json' },
      });

      if (!response.body) {
        throw new Error('The response body is empty.');
      }

      let assistantMessage: Message | undefined = undefined;

      for await (const message of readUIMessageStream({ stream: response.body as any })) {
        if (message.role === 'assistant') {
          const structuredData = (message.parts.find(part => part.type.startsWith('data-')) as any)?.data;

          const newContent = structuredData?.response ?? '';

          if (!assistantMessage) {
            assistantMessage = {
              id: assistantMessageId,
              type: 'assistant',
              content: newContent,
              timestamp: new Date(),
              recommendations: structuredData?.recommendations ?? [],
              riskLevel: structuredData?.riskLevel,
            };
            addMessage(assistantMessage);
          } else {
            setMessages(prev => prev.map(m => m.id === assistantMessageId ? { ...m, content: newContent, recommendations: structuredData?.recommendations, riskLevel: structuredData?.riskLevel } : m));
          }
        }
      }
    } catch (apiError) {
      console.warn("API call failed for follow-up.", apiError);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: getRandomTemplate(ERROR_TEMPLATES, { details: "I couldn't process your request due to an API error." }),
        timestamp: new Date(),
      };
      addMessage(errorMessage);
    }
  };

  return { messages, input, setInput, isLoading, currentStep, processMessage };
};
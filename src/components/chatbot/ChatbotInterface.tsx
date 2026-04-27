// src/components/chatbot/ChatbotInterface.tsx
// Main chatbot interface component

"use client";

import React, { useState, useRef, useEffect } from 'react';
import { useChatbot, useChatbotActions, useChatbotState } from './ChatbotProvider';
import { ChatMessage } from '../chat-message';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Send, Loader2, RefreshCw, X, Bot, User } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Alert, AlertDescription } from '../ui/alert';

interface ChatbotInterfaceProps {
  className?: string;
  userId?: string;
  title?: string;
  placeholder?: string;
  showHeader?: boolean;
  showStats?: boolean;
  maxMessages?: number;
}

export function ChatbotInterface({
  className = "",
  userId,
  title = "CyberAware Assistant",
  placeholder = "Ask me about cybersecurity...",
  showHeader = true,
  showStats = false,
  maxMessages = 50
}: ChatbotInterfaceProps) {
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { 
    sendMessage, 
    clearConversation, 
    getHistory, 
    getContext,
    getStats 
  } = useChatbot();

  const { isLoading, error } = useChatbotState();

  // Auto-scroll to bottom
  useEffect(() => {
    scrollToBottom();
  }, [history.length]);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const message = inputValue.trim();
    setInputValue('');
    setIsTyping(true);

    try {
      await sendMessage(message);
    } catch (error) {
      console.error('Failed to send message:', error);
    } finally {
      setIsTyping(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      handleSendMessage(e);
    }
  };

  const clearChat = () => {
    clearConversation();
    setInputValue('');
    inputRef.current?.focus();
  };

  const retryLastMessage = async () => {
    const history = getHistory();
    const lastUserMessage = history
      .filter(msg => msg.type === 'user')
      .slice(-1)[0];

    if (lastUserMessage) {
      setInputValue(lastUserMessage.content);
      await handleSendMessage({ preventDefault: () => {} } as any);
    }
  };

  const history = getHistory();
  const context = getContext();
  const stats = getStats();

  return (
    <div className={`flex flex-col h-full bg-background ${className}`}>
      {showHeader && (
        <Card className="border-0 rounded-t-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div className="flex items-center space-x-2">
              <Bot className="h-5 w-5 text-primary" />
              <CardTitle className="text-lg">{title}</CardTitle>
              {isLoading && (
                <Badge variant="secondary" className="flex items-center space-x-1">
                  <Loader2 className="h-3 w-3 animate-spin" />
                  <span>Thinking...</span>
                </Badge>
              )}
            </div>
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={clearChat}
                disabled={isLoading}
              >
                <X className="h-4 w-4 mr-2" />
                Clear
              </Button>
              {history.some(msg => msg.type === 'user') && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={retryLastMessage}
                  disabled={isLoading}
                >
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Retry
                </Button>
              )}
            </div>
          </CardHeader>
          {error && (
            <Alert variant="destructive" className="mx-6 mb-4">
              <AlertDescription>
                {error.message}
              </AlertDescription>
            </Alert>
          )}
        </Card>
      )}

      <ScrollArea className="flex-1 p-4">
        <div className="max-w-3xl mx-auto space-y-4">
          {history.length === 0 ? (
            <div className="text-center text-muted-foreground py-8">
              <Bot className="h-12 w-12 mx-auto mb-4 text-primary opacity-50" />
              <p className="text-lg">Hello! I&apos;m your CyberAware Assistant.</p>
              <p className="text-sm">Ask me anything about cybersecurity, passwords, phishing, or online safety.</p>
            </div>
          ) : (
            history.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))
          )}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-muted rounded-lg p-3 max-w-xs">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      <Card className="border-0 rounded-b-lg">
        <CardContent className="p-4">
          <form onSubmit={handleSendMessage} className="flex space-x-2">
            <div className="relative flex-1">
              <Input
                ref={inputRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={placeholder}
                disabled={isLoading}
                className="pr-10"
              />
              <div className="absolute right-2 top-1/2 transform -translate-y-1/2 text-muted-foreground">
                <User className="h-4 w-4" />
              </div>
            </div>
            <Button 
              type="submit" 
              disabled={!inputValue.trim() || isLoading}
              className="flex items-center space-x-2"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              <span>Send</span>
            </Button>
          </form>
          
          {showStats && (
            <div className="mt-4 text-xs text-muted-foreground">
              <div className="grid grid-cols-2 gap-2">
                <span>Messages: {history.length}</span>
                <span>Session: {context.interactionHistory.topics.length} topics</span>
                <span>Level: {context.preferences.learningLevel}</span>
                <span>Style: {context.preferences.responseStyle}</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// Simple chatbot component for easy integration
export function SimpleChatbot({
  userId,
  className,
  ...props
}: Omit<ChatbotInterfaceProps, 'showHeader' | 'showStats'> & { userId?: string }) {
  return (
    <div className={className}>
      <ChatbotInterface
        userId={userId}
        showHeader={true}
        showStats={false}
        {...props}
      />
    </div>
  );
}

// Embedded chatbot component
export function EmbeddedChatbot({
  userId,
  className,
  ...props
}: Omit<ChatbotInterfaceProps, 'showHeader' | 'showStats'> & { userId?: string }) {
  return (
    <div className={`fixed bottom-4 right-4 w-96 h-96 bg-background border rounded-lg shadow-lg ${className}`}>
      <ChatbotInterface
        userId={userId}
        showHeader={true}
        showStats={false}
        {...props}
      />
    </div>
  );
}
"use client";

import { useState, useEffect } from "react";
import "@chatscope/chat-ui-kit-styles/dist/default/styles.min.css";
import {
  MainContainer,
  ChatContainer,
  MessageList,
  Message,
  MessageInput,
  Avatar,
  TypingIndicator,
} from "@chatscope/chat-ui-kit-react";

interface ChatMessage {
  message: string;
  sentTime: string;
  sender: string;
  direction: "incoming" | "outgoing";
  position: "single" | "first" | "normal" | "last";
}

export const AIChatEnterprise = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Initial welcome message
    setMessages([
      {
        message: "👋 Welcome to Solventus Labs! I'm your AI assistant. How can I help you today?",
        sentTime: new Date().toLocaleTimeString(),
        sender: "AI",
        direction: "incoming",
        position: "single"
      }
    ]);
  }, []);

  const handleSend = async (innerHtml: string, textContent: string) => {
    const newMessage: ChatMessage = {
      message: textContent,
      sentTime: new Date().toLocaleTimeString(),
      sender: "User",
      direction: "outgoing",
      position: "single"
    };

    setMessages(prevMessages => [...prevMessages, newMessage]);
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(textContent);
      const aiMessage: ChatMessage = {
        message: aiResponse,
        sentTime: new Date().toLocaleTimeString(),
        sender: "AI",
        direction: "incoming",
        position: "single"
      };
      
      setMessages(prevMessages => [...prevMessages, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (input: string): string => {
    const lowerInput = input.toLowerCase();
    
    if (lowerInput.includes("service") || lowerInput.includes("what do you do")) {
      return "We offer cutting-edge solutions in:\n\n🤖 AI Integration & Custom LLM implementations\n💻 Web Development with Next.js, React, Vue\n📱 Mobile Apps using React Native, Flutter\n☁️ Cloud Solutions on AWS, Azure, GCP\n\nWhat interests you most?";
    }
    
    if (lowerInput.includes("price") || lowerInput.includes("cost") || lowerInput.includes("quote")) {
      return "Our pricing varies based on project scope:\n\n💼 Small projects: $5K - $15K\n🚀 Medium projects: $15K - $35K\n🏢 Enterprise solutions: $35K+\n\nWould you like a detailed quote for your specific needs?";
    }
    
    if (lowerInput.includes("ai") || lowerInput.includes("artificial intelligence")) {
      return "We're experts in AI integration! We work with:\n\n• OpenAI GPT models\n• Claude & Anthropic\n• Custom ML/AI solutions\n• Chatbots & virtual assistants\n• AI-powered automation\n\nWhat's your AI use case?";
    }
    
    if (lowerInput.includes("web") || lowerInput.includes("website") || lowerInput.includes("app")) {
      return "We build modern, responsive web applications using:\n\n⚡ Next.js & React\n🎨 Tailwind CSS & UI libraries\n🔒 Secure authentication\n📊 Database integration\n🚀 Cloud deployment\n\nTell me about your project vision!";
    }
    
    if (lowerInput.includes("contact") || lowerInput.includes("reach") || lowerInput.includes("email")) {
      return "You can reach us at:\n\n📧 Email: hello@solventuslabs.com\n📱 Phone: +1 (555) 123-4567\n💬 Continue chatting here for instant help!\n\nWe typically respond within 2 hours during business days.";
    }
    
    return "Thanks for your message! Our team specializes in delivering innovative AI and web solutions. Could you tell me more about what you're looking to build? I'm here to help!";
  };

  if (!mounted) return null;

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-full shadow-lg z-50 flex items-center justify-center transition-all duration-300 hover:scale-110"
      >
        <span className="text-2xl">🤖</span>
        {/* Notification Badge */}
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
          !
        </span>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 h-[600px] bg-white rounded-2xl shadow-2xl z-40 border border-gray-200 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-sm">🚀</span>
              </div>
              <div>
                <h3 className="font-semibold">Solventus AI Assistant</h3>
                <p className="text-xs text-white/80">Online</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white/20 rounded p-1 transition-colors"
            >
              ✕
            </button>
          </div>

          {/* Chat Container */}
          <MainContainer style={{ height: "500px" }}>
            <ChatContainer>
              <MessageList
                typingIndicator={isTyping ? <TypingIndicator content="AI is typing" /> : null}
              >
                {messages.map((message, i) => (
                  <Message
                    key={i}
                    model={{
                      message: message.message,
                      sentTime: message.sentTime,
                      sender: message.sender,
                      direction: message.direction,
                      position: message.position,
                    }}
                  >
                    <Avatar
                      src={message.direction === "incoming" ? undefined : undefined}
                      name={message.sender}
                    >
                      {message.direction === "incoming" ? "🤖" : "👤"}
                    </Avatar>
                  </Message>
                ))}
              </MessageList>
              <MessageInput
                placeholder="Type your message..."
                onSend={handleSend}
                disabled={isTyping}
              />
            </ChatContainer>
          </MainContainer>
        </div>
      )}
    </>
  );
};

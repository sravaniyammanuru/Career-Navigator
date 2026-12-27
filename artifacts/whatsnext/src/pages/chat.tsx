import { useState, useRef, useEffect } from "react";
import { Link } from "wouter";
import { useSendChatMessage } from "@workspace/api-client-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Bot, User, ArrowRight, Sparkles, RefreshCw } from "lucide-react";
import { SEO } from "@/components/seo";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTED_PROMPTS = [
  "Which stream should I choose after 10th?",
  "How do I prepare for JEE 2025?",
  "What is the scope of Data Science in India?",
  "What careers are there after Commerce?",
  "How to become an IAS officer?",
  "What is the salary of a doctor in India?",
];

function TypingIndicator() {
  return (
    <div className="flex items-end gap-3">
      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
        <Bot className="h-4 w-4 text-primary" />
      </div>
      <div className="bg-card border rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm">
        <div className="flex gap-1.5 items-center h-4">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 bg-primary/50 rounded-full"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15, ease: "easeInOut" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function MessageBubble({ message, index }: { message: Message; index: number }) {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
      className={`flex items-end gap-3 ${isUser ? "flex-row-reverse" : ""}`}
      data-testid={`message-${index}`}
    >
      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${isUser ? "bg-primary" : "bg-primary/10"}`}>
        {isUser
          ? <User className="h-4 w-4 text-primary-foreground" />
          : <Bot className="h-4 w-4 text-primary" />
        }
      </div>
      <div className={`max-w-[75%] px-4 py-3 rounded-2xl shadow-sm text-sm leading-relaxed whitespace-pre-wrap ${
        isUser
          ? "bg-primary text-primary-foreground rounded-br-sm"
          : "bg-card border rounded-bl-sm text-foreground"
      }`}>
        {message.content}
      </div>
    </motion.div>
  );
}

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I'm your WhatsNext career guide. I can help you explore career paths, understand entrance exams, choose the right stream after 10th, and answer all your career questions.\n\nWhat would you like to know today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showBookingPrompt, setShowBookingPrompt] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const sendMessage = useSendChatMessage();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = async (text?: string) => {
    const messageText = (text ?? input).trim();
    if (!messageText || isTyping) return;

    const userMessage: Message = { role: "user", content: messageText };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setIsTyping(true);

    try {
      const response = await sendMessage.mutateAsync({
        data: {
          message: messageText,
          conversationHistory: messages.map((m) => ({ role: m.role, content: m.content })),
          careerId: null,
        },
      });

      const assistantMessage: Message = { role: "assistant", content: response.reply };
      setMessages([...newMessages, assistantMessage]);
      if (response.suggestRegistration) {
        setShowBookingPrompt(true);
      }
    } catch {
      setMessages([...newMessages, {
        role: "assistant",
        content: "Sorry, I'm having trouble responding right now. Please try again in a moment.",
      }]);
    } finally {
      setIsTyping(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleReset = () => {
    setMessages([{
      role: "assistant",
      content: "Let's start fresh! What career questions can I help you with today?",
    }]);
    setShowBookingPrompt(false);
  };

  return (
    <>
      <SEO
        title="AI Career Guide"
        description="Ask our AI anything about careers, exams, streams, or jobs. Get instant, personalized guidance powered by real AI. No login required."
        canonicalPath="/chat"
        keywords="AI career chatbot, career questions, stream selection help, exam preparation guidance, career advice, free career counseling, AI chat"
      />
    <div className="flex flex-col h-[calc(100vh-64px)] bg-background">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur px-4 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center">
            <Sparkles className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="font-semibold text-sm">WhatsNext Career Guide</h1>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
              Online — ready to help
            </p>
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={handleReset} className="text-muted-foreground">
          <RefreshCw className="h-4 w-4 mr-1.5" /> New Chat
        </Button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.map((message, i) => (
          <MessageBubble key={i} message={message} index={i} />
        ))}

        {isTyping && <TypingIndicator />}

        {/* Booking Prompt Card */}
        <AnimatePresence>
          {showBookingPrompt && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 rounded-2xl p-5 mx-4"
            >
              <p className="font-semibold text-sm mb-1">Want more detailed guidance?</p>
              <p className="text-xs text-muted-foreground mb-4">
                Book a personalized 1-on-1 session where I can give you a custom career plan. Only ₹99.
              </p>
              <Link href="/book">
                <Button size="sm" className="w-full shadow-md shadow-primary/20" data-testid="button-book-from-chat">
                  Book a Session — ₹99 <ArrowRight className="ml-2 h-3.5 w-3.5" />
                </Button>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Suggested Prompts (show only at start) */}
        {messages.length <= 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="space-y-2"
          >
            <p className="text-xs text-muted-foreground text-center">Try asking:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {SUGGESTED_PROMPTS.map((prompt) => (
                <motion.button
                  key={prompt}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleSend(prompt)}
                  className="text-left text-xs bg-card border border-primary/10 rounded-xl px-3 py-2.5 hover:border-primary/40 hover:bg-primary/5 transition-all text-foreground shadow-sm hover:shadow-md hover:shadow-primary/10"
                  data-testid={`suggested-prompt-${prompt.slice(0, 20)}`}
                >
                  {prompt}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input Area */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="border-t border-t-primary/10 bg-card/50 backdrop-blur px-4 py-3 shrink-0 shadow-lg shadow-primary/5"
      >
        <div className="flex gap-2 max-w-3xl mx-auto">
          <Input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about any career path, exam, or stream..."
            className="rounded-full pl-4 border-primary/10 focus:border-primary/40 focus:shadow-md focus:shadow-primary/20 transition-all duration-200"
            disabled={isTyping}
            data-testid="input-chat-message"
          />
          <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
            <Button
              onClick={() => handleSend()}
              disabled={!input.trim() || isTyping}
              className="rounded-full w-10 h-10 p-0 shrink-0 shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/40 transition-all duration-200 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
              data-testid="button-send-message"
            >
              <motion.div whileHover={{ scale: 1.2 }}><Send className="h-4 w-4" /></motion.div>
            </Button>
          </motion.div>
        </div>
        <p className="text-xs text-muted-foreground text-center mt-2">
          Free career guidance bot — no login needed
        </p>
      </motion.div>
    </div>
    </>
  );
}

import React, { useState, useRef, useEffect } from 'react';
import { Button } from '../ui/Button';
import { Send, Bot, User, RefreshCw, PhoneCall, PhoneOff, Loader2 } from 'lucide-react';
import Vapi from '@vapi-ai/web';
import { cn, generateId } from '../../lib/utils';
import { ChatMessage, MessageRole } from '../../types';
import { generateBotReply } from '../../services/gemini';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export const DemoWidget: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('augmentpath_chat_memory') : null;
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to load chat memory');
      }
    }
    return [
      { id: '1', role: MessageRole.MODEL, text: "Hi there! Welcome to AugmentPath. How can we help accelerate your growth today?" }
    ];
  });
  
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [callStatus, setCallStatus] = useState<'idle' | 'loading' | 'active'>('idle');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const vapiRef = useRef<any>(null);

  // Save messages to local storage whenever they change to maintain continuous memory
  useEffect(() => {
    localStorage.setItem('augmentpath_chat_memory', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    const pubKey = import.meta.env.VITE_VAPI_PUBLIC_KEY;
    if (pubKey) {
      const vapi = new Vapi(pubKey);
      vapiRef.current = vapi;

      vapi.on('call-start', () => setCallStatus('active'));
      vapi.on('call-end', () => setCallStatus('idle'));
      vapi.on('error', (e) => {
        console.error(e);
        setCallStatus('idle');
      });
    }

    return () => {
      if (vapiRef.current) {
        vapiRef.current.stop();
      }
    };
  }, []);

  const toggleCall = async () => {
    if (!vapiRef.current) {
      alert("Voice call is not initialized. Check your Vapi API keys.");
      return;
    }

    if (callStatus === 'active') {
      vapiRef.current.stop();
    } else {
      setCallStatus('loading');
      vapiRef.current.start(import.meta.env.VITE_VAPI_ASSISTANT_ID || "");
    }
  };

  // 3D Tilt Logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXFromCenter = e.clientX - rect.left - width / 2;
    const mouseYFromCenter = e.clientY - rect.top - height / 2;
    x.set(mouseXFromCenter / width);
    y.set(mouseYFromCenter / height);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim() || isTyping) return;

    const userMsg: ChatMessage = {
      id: generateId(),
      role: MessageRole.USER,
      text: inputValue
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // The Gemini API requires history to start with a 'user' message. 
    // We slice(1) to skip our hardcoded initial bot greeting. 
    // Since 'messages' is the state *before* adding the current user message, it represents the exact history.
    const history = messages.slice(1).map(m => ({
      role: m.role === MessageRole.USER ? 'user' : 'model',
      parts: [{ text: m.text }]
    }));

    // Extract potential contact info from the current message
    const emailMatch = userMsg.text.match(/[^\s@]+@[^\s@]+\.[^\s@]+/);
    const phoneMatch = userMsg.text.match(/(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);

    if (emailMatch || phoneMatch) {
      console.log("Lead info detected in chat. Sending to webhook...");
      
      // Build the full context including this latest message
      const fullHistoryStr = [
        ...history.map(h => `${h.role}: ${h.parts[0].text}`),
        `user: ${userMsg.text}`
      ].join('\n');

      // Silently send captured lead data to the n8n webhook
      fetch('https://walkermusic.app.n8n.cloud/webhook/contact-us', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'chat_lead', // explicit indicator for n8n routing
          source: 'AI Chat Widget',
          name: 'AI Chat Lead',
          email: emailMatch ? emailMatch[0] : '',
          phone: phoneMatch ? phoneMatch[0] : '',
          message: `Lead automatically captured from AI chat conversation. Latest message: "${userMsg.text}"`,
          chat_history: fullHistoryStr
        }),
      })
      .then(res => console.log("Webhook response status:", res.status))
      .catch(err => console.error("Failed to sync lead to CRM:", err));
    }

    try {
      const replyText = await generateBotReply(userMsg.text, history);

      const botMsg: ChatMessage = {
        id: generateId(),
        role: MessageRole.MODEL,
        text: replyText || "I'm sorry, I didn't catch that."
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsTyping(false);
    }
  };

  const handleReset = () => {
    setMessages([
      { id: generateId(), role: MessageRole.MODEL, text: "Hi there! Welcome to AugmentPath. How can we help accelerate your growth today?" }
    ]);
  };

  return (
    <div
      className="perspective-1000 py-10"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        id="demo"
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d"
        }}
        className="relative w-full max-w-2xl mx-auto glass-card rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 flex flex-col h-[600px]"
      >
        {/* Reflection Effect */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none z-50" />

        <div className="bg-white/5 border-b border-white/10 p-4 flex items-center justify-between backdrop-blur-md transform-gpu translate-z-10">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-red-500/80 shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80 shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
            <div className="w-3 h-3 rounded-full bg-green-500/80 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
            <div className="ml-4 flex flex-col">
              <span className="text-sm font-medium text-white">Live Coversation Demo</span>
              <span className="text-xs text-secondary">Chat/Talk Live</span>
            </div>
          </div>
          <div className="flex items-center gap-3 relative z-10">
            <button
              onClick={toggleCall}
              disabled={callStatus === 'loading'}
              className={cn(
                "group relative z-10 flex items-center gap-2 px-5 py-2 text-sm font-medium rounded-full transition-all duration-300 ease-out",
                callStatus === 'active'
                  ? "bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500/20"
                  : "text-white border border-transparent hover:-translate-y-0.5",
                callStatus === 'loading' && "opacity-60 cursor-not-allowed transform-none hover:translate-y-0"
              )}
              style={
                callStatus === 'idle'
                  ? {
                    background: 'linear-gradient(180deg, #FF6B00 0%, #D83F00 100%)',
                    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.1), 0 4px 12px rgba(255, 107, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
                  }
                  : {}
              }
            >
              {callStatus === 'loading' ? (
                <Loader2 size={15} className="animate-spin" />
              ) : callStatus === 'active' ? (
                <PhoneOff size={15} />
              ) : (
                <div className="relative flex items-center justify-center">
                  <PhoneCall size={15} className="relative z-10 drop-shadow-md" />
                  <span className="absolute inline-flex h-5 w-5 rounded-full bg-white/40 animate-ping opacity-75"></span>
                </div>
              )}

              <span className="drop-shadow-sm tracking-wide">
                {callStatus === 'loading' ? 'Connecting...' :
                  callStatus === 'active' ? 'End Call' : 'Talk to Voice Agent'}
              </span>
            </button>

            <button onClick={handleReset} className="text-xs text-secondary hover:text-white flex items-center gap-1 transition-colors ml-2">
              <RefreshCw size={12} /> Reset
            </button>
          </div>
        </div>

        <div ref={chatContainerRef} className="flex-1 overflow-y-auto p-6 space-y-4 bg-black/20 scroll-smooth">
          {messages.map((msg) => (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.3 }}
              key={msg.id}
              className={cn(
                "flex gap-3 max-w-[85%]",
                msg.role === MessageRole.USER ? "ml-auto flex-row-reverse" : "mr-auto"
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center shrink-0 border",
                msg.role === MessageRole.USER
                  ? "bg-white text-black border-white"
                  : "bg-surfaceHighlight text-white border-white/10"
              )}>
                {msg.role === MessageRole.USER ? <User size={14} /> : <Bot size={14} />}
              </div>
              <div className={cn(
                "p-3 rounded-2xl text-sm leading-relaxed shadow-lg",
                msg.role === MessageRole.USER
                  ? "bg-white text-black rounded-tr-sm"
                  : "bg-surfaceHighlight text-gray-200 border border-white/10 rounded-tl-sm"
              )}>
                {msg.text}
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-3 max-w-[80%] mr-auto"
            >
              <div className="w-8 h-8 rounded-full bg-surfaceHighlight border border-white/10 flex items-center justify-center shrink-0">
                <Bot size={14} className="text-secondary" />
              </div>
              <div className="bg-surfaceHighlight border border-white/10 p-3 rounded-2xl rounded-tl-sm text-sm text-secondary animate-pulse">
                Thinking...
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="bg-surfaceHighlight border-t border-white/10">
          <form onSubmit={handleSendMessage} className="p-4 flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type a message as a lead..."
              className="flex-1 bg-black/40 border border-white/10 rounded-full px-4 py-2 text-sm text-white focus:outline-none focus:border-white/30 transition-colors placeholder:text-gray-600"
            />
            <Button
              type="submit"
              size="sm"
              className="w-10 h-10 p-0 rounded-full bg-white hover:bg-gray-200 text-black border-none"
              disabled={!inputValue.trim() || isTyping}
            >
              <Send size={16} />
            </Button>
          </form>
          <div className="px-6 pb-4">
            <p className="text-[10px] text-gray-500 leading-relaxed text-center">
              By providing your phone number, you agree to receive text messages from AUGMENTPATH STRATEGY LLC. Message and data rates may apply. Reply STOP to opt out.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
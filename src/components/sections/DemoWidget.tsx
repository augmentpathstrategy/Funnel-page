import React, { useState, useRef, useEffect } from 'react';
import { Button } from '../ui/Button';
import { Send, Bot, User, RefreshCw, PhoneCall, PhoneOff, Loader2 } from 'lucide-react';
import Vapi from '@vapi-ai/web';
import { cn, generateId } from '../../lib/utils';
import { ChatMessage, MessageRole } from '../../types';
import { generateBotReply } from '../../services/gemini';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export const DemoWidget: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: MessageRole.MODEL, text: "Hi there! Welcome to AugmentPath. How can we help accelerate your growth today?" }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [callStatus, setCallStatus] = useState<'idle' | 'loading' | 'active'>('idle');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const vapiRef = useRef<any>(null);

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
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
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

    const history = messages.map(m => ({
      role: m.role === MessageRole.USER ? 'user' : 'model',
      parts: [{ text: m.text }]
    }));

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
              <span className="text-sm font-medium text-white">Live Auto-Reply Demo</span>
              <span className="text-xs text-secondary">Powered by Google Gemini</span>
            </div>
          </div>
          <div className="flex items-center gap-3 relative z-10">
            {/* Highly Prominent Animated Voice Call Button */}
            <div className="relative group">
              {/* Outer glow pulse ring */}
              {callStatus === 'idle' && (
                <div className="absolute -inset-1 bg-gradient-to-r from-orange-600 via-red-500 to-amber-500 rounded-full blur opacity-60 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
              )}
              
              <button 
                onClick={toggleCall} 
                disabled={callStatus === 'loading'}
                className={cn(
                  "relative text-sm font-semibold flex items-center gap-2 px-6 py-2.5 rounded-full transition-all duration-300",
                  callStatus === 'active' 
                    ? "bg-red-500/20 text-red-500 border border-red-500/50 hover:bg-red-500/30 shadow-[0_0_20px_rgba(239,68,68,0.4)]" 
                    : "bg-gradient-to-r from-orange-600 to-red-600 text-white border border-orange-400/50 hover:scale-105 shadow-[0_0_20px_rgba(234,88,12,0.5)]",
                  callStatus === 'loading' && "opacity-50 cursor-not-allowed scale-100"
                )}
              >
                {callStatus === 'loading' ? <Loader2 size={16} className="animate-spin" /> : 
                 callStatus === 'active' ? <PhoneOff size={16} className="animate-pulse" /> : <PhoneCall size={16} className="animate-bounce" />}
                 
                {callStatus === 'loading' ? 'Connecting...' : 
                 callStatus === 'active' ? 'End Live Call' : 'Test Voice Agent'}
              </button>
            </div>

            <button onClick={handleReset} className="text-xs text-secondary hover:text-white flex items-center gap-1 transition-colors ml-2">
              <RefreshCw size={12} /> Reset
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-black/20">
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

        <form onSubmit={handleSendMessage} className="p-4 bg-surfaceHighlight border-t border-white/10 flex gap-2">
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
      </motion.div>
    </div>
  );
};
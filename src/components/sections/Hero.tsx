import React from 'react';
import { Button } from '../ui/Button';
import { SpotlightImage } from '../ui/SpotlightImage';
import { ArrowRight, MessageSquare, PhoneMissed, Calendar, DollarSign } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  
  // Parallax effects
  const yLeft = useTransform(scrollY, [0, 500], [0, 100]);
  const yRight = useTransform(scrollY, [0, 500], [0, -120]);
  const rotateLeft = useTransform(scrollY, [0, 500], [0, 10]);
  const rotateRight = useTransform(scrollY, [0, 500], [0, -10]);

  // Additional floating elements parallax
  const yTopRight = useTransform(scrollY, [0, 500], [0, -50]);
  const rotateTopRight = useTransform(scrollY, [0, 500], [0, 5]);
  
  const yBottomLeft = useTransform(scrollY, [0, 500], [0, 80]);
  const rotateBottomLeft = useTransform(scrollY, [0, 500], [0, -5]);

  return (
    <section id="about" className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden perspective-1000">
      {/* Spotlight Image - Background layer with lowest z-index */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="absolute inset-0 flex items-center justify-center z-0 pointer-events-auto"
      >
        <div className="relative w-full max-w-2xl h-[400px] md:h-[600px]">
          <SpotlightImage radius={180} blurAmount={8} />
        </div>
      </motion.div>

      <div className="max-w-4xl mx-auto text-center relative z-10 pointer-events-none">
        
        {/* Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-xs font-medium text-secondary tracking-wide uppercase">New: SMS Fallback 2.0</span>
        </motion.div>

        {/* Headline */}
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]"
        >
          Never miss a <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-500">lead</span> again.
        </motion.h1>

        {/* Subhead */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-secondary mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          The automated safety net for your agency. We turn missed calls and messages into active conversations on WhatsApp, Facebook, Instagram, and SMS instantly.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20 pointer-events-auto"
        >
          <Button size="lg" className="w-full sm:w-auto group" onClick={() => window.open('https://cal.com/augmentpathstrategy', '_blank')}>
            Schedule Your Consultation Now 
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button variant="secondary" size="lg" className="w-full sm:w-auto" onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}>
            Try the Live Demo
          </Button>
        </motion.div>
      </div>

      {/* 3D Floating Elements with Parallax */}
      
      {/* 1. Left Element: Message */}
      <motion.div 
        style={{ y: yLeft, rotate: rotateLeft }}
        className="absolute top-1/2 left-4 md:left-10 hidden lg:block"
      >
        <motion.div
           animate={{ y: [0, -20, 0] }}
           transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="glass-card p-4 rounded-2xl flex items-center gap-3 border-l-4 border-l-green-500 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform -rotate-6 hover:rotate-0 transition-transform duration-300">
            <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
              <MessageSquare size={20} />
            </div>
            <div>
              <div className="text-xs text-secondary">New Lead</div>
              <div className="text-sm font-medium text-white">Auto-reply sent</div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* 2. Right Element: Missed Call */}
      <motion.div 
        style={{ y: yRight, rotate: rotateRight }}
        className="absolute top-2/3 right-4 md:right-10 hidden lg:block"
      >
        <motion.div
           animate={{ y: [0, -30, 0] }}
           transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          <div className="glass-card p-4 rounded-2xl flex items-center gap-3 border-l-4 border-l-red-500 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform rotate-6 hover:rotate-0 transition-transform duration-300">
            <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center text-red-500">
              <PhoneMissed size={20} />
            </div>
            <div>
              <div className="text-xs text-secondary">Missed Call</div>
              <div className="text-sm font-medium text-white">SMS Callback triggered</div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* 3. Top Right Element: Calendar Meeting */}
      <motion.div 
        style={{ y: yTopRight, rotate: rotateTopRight }}
        className="absolute top-32 right-8 md:right-24 hidden lg:block opacity-90"
      >
        <motion.div
           animate={{ y: [0, -15, 0] }}
           transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          <div className="glass-card p-3 rounded-2xl flex items-center gap-3 border-l-4 border-l-blue-500 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform -rotate-3 hover:rotate-0 transition-transform duration-300">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500">
              <Calendar size={18} />
            </div>
            <div>
              <div className="text-xs text-secondary">Google Calendar</div>
              <div className="text-sm font-medium text-white">Meeting Booked</div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* 4. Bottom Left Element: Revenue */}
      <motion.div 
        style={{ y: yBottomLeft, rotate: rotateBottomLeft }}
        className="absolute bottom-24 left-8 md:left-32 hidden lg:block opacity-90"
      >
        <motion.div
           animate={{ y: [0, -25, 0] }}
           transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        >
          <div className="glass-card p-3 rounded-2xl flex items-center gap-3 border-l-4 border-l-yellow-500 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform rotate-2 hover:rotate-0 transition-transform duration-300">
            <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center text-yellow-500">
              <DollarSign size={18} />
            </div>
            <div>
              <div className="text-xs text-secondary">Stripe</div>
              <div className="text-sm font-medium text-white">Payment Received</div>
            </div>
          </div>
        </motion.div>
      </motion.div>

    </section>
  );
};
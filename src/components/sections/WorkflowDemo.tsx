import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PhoneMissed, MessageSquare, User, Bot, Sparkles } from 'lucide-react';
import { cn } from '../../lib/utils';

interface Step {
  id: string;
  label: string;
  icon: React.ElementType;
  content: string;
  color: string;
  subtext: string;
}

const steps: Step[] = [
  {
    id: 'step-1',
    label: 'Lead Calls (Missed)',
    icon: PhoneMissed,
    color: 'text-red-500',
    content: "Incoming Call...",
    subtext: "(555) 012-3456"
  },
  {
    id: 'step-2',
    label: 'Instant SMS Fallback',
    icon: MessageSquare,
    color: 'text-green-500',
    content: "Sorry I missed you! Were you looking for a quote?",
    subtext: "Auto-sent in 2s"
  },
  {
    id: 'step-3',
    label: 'Lead Responds',
    icon: User,
    color: 'text-blue-500',
    content: "Yes, I need pricing for a new website.",
    subtext: "Captured instantly"
  },
  {
    id: 'step-4',
    label: 'AI Concierge',
    icon: Bot,
    color: 'text-purple-500',
    content: "I can help with that. What is your estimated budget?",
    subtext: "Conversation started"
  }
];

export const WorkflowDemo: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 3500); // Change step every 3.5 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            From <span className="text-red-500">Missed Call</span> to <span className="text-purple-500">Booked Meeting</span>
          </motion.h2>
          <p className="text-secondary max-w-2xl mx-auto">
            See how our automated flow captures opportunities that usually slip through the cracks.
          </p>
        </div>

        {/* Workflow Diagram */}
        <div className="flex flex-col lg:flex-row items-stretch justify-center gap-0 relative">
          
          {steps.map((step, index) => {
            const isActive = index === activeStep;
            const isPast = index < activeStep; // Not strictly used for loop, but good for sequential flows
            
            return (
              <React.Fragment key={step.id}>
                {/* Step Card */}
                <div className="relative flex-1 min-w-[240px] group">
                  <motion.div
                    animate={{
                      scale: isActive ? 1.02 : 1,
                      opacity: isActive ? 1 : 0.5,
                      borderColor: isActive ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.05)"
                    }}
                    transition={{ duration: 0.5 }}
                    className={cn(
                      "h-full p-6 rounded-2xl border bg-black/80 backdrop-blur-xl transition-all duration-500 flex flex-col items-start gap-4 relative overflow-hidden",
                      isActive ? "shadow-[0_0_30px_rgba(255,255,255,0.05)]" : ""
                    )}
                  >
                    {/* Active Glow Gradient */}
                    {isActive && (
                      <motion.div 
                        layoutId="active-glow"
                        className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" 
                      />
                    )}

                    <div className="flex items-center justify-between w-full z-10">
                      <div className={cn("p-2 rounded-lg bg-white/5", step.color)}>
                        <step.icon size={24} />
                      </div>
                      <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">
                        Step 0{index + 1}
                      </span>
                    </div>

                    <div className="z-10">
                      <h3 className={cn("font-medium text-lg mb-1 transition-colors", isActive ? "text-white" : "text-gray-400")}>
                        {step.label}
                      </h3>
                      
                      {/* Simulated Message Bubble */}
                      <div className={cn(
                        "mt-3 p-3 rounded-lg text-sm leading-snug border border-white/5 font-mono",
                        index % 2 === 0 ? "bg-white/5 text-gray-300" : "bg-blue-500/10 text-blue-200 border-blue-500/20"
                      )}>
                        "{step.content}"
                      </div>
                      
                      <div className="mt-3 flex items-center gap-2 text-xs text-secondary">
                        {isActive && <Sparkles size={10} className="text-yellow-400 animate-pulse" />}
                        {step.subtext}
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Connector (Beam) */}
                {index < steps.length - 1 && (
                  <div className="relative flex lg:items-center justify-center py-4 lg:py-0 lg:px-2">
                    {/* Vertical Line (Mobile) */}
                    <div className="lg:hidden w-0.5 h-12 bg-white/10 relative overflow-hidden">
                       <motion.div 
                         initial={{ y: '-100%' }}
                         animate={{ y: isActive ? '100%' : '-100%' }}
                         transition={{ duration: 1.5, ease: "linear", repeat: isActive ? Infinity : 0, repeatDelay: 0.5 }}
                         className="absolute inset-0 w-full h-1/2 bg-gradient-to-b from-transparent via-white to-transparent"
                       />
                    </div>

                    {/* Horizontal Line (Desktop) */}
                    <div className="hidden lg:block h-0.5 w-12 bg-white/10 relative overflow-hidden">
                      <motion.div 
                         initial={{ x: '-100%' }}
                         animate={{ x: isActive ? '100%' : '-100%' }}
                         transition={{ duration: 1.5, ease: "linear", repeat: isActive ? Infinity : 0, repeatDelay: 0.5 }}
                         className="absolute inset-0 h-full w-1/2 bg-gradient-to-r from-transparent via-white to-transparent"
                       />
                    </div>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
};
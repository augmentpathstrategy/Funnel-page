import React from 'react';
import { motion } from 'framer-motion';
import { 
  Phone, Facebook, MessageCircle, 
  Calendar, DollarSign, Zap, 
  Cpu 
} from 'lucide-react';
import { cn } from '../../lib/utils';

export const Ecosystem: React.FC = () => {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-10 md:mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-bold text-white mb-6"
          >
            Central Command for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Your Business</span>
          </motion.h2>
          <p className="text-secondary max-w-2xl mx-auto text-lg">
            We sit in the middle of your stack, capturing every inbound signal and converting it into revenue automatically.
          </p>
        </div>

        {/* --- DESKTOP VIEW (Horizontal) --- */}
        <div className="hidden lg:block relative w-full h-[500px]">
           {/* SVG Connector Layer */}
           <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 1200 500" preserveAspectRatio="none">
              {/* Paths from Left Cards (x ~200) to Center (x=600) */}
              {[100, 250, 400].map((yPos, i) => (
                <React.Fragment key={`l-${i}`}>
                  <path 
                    d={`M 200 ${yPos} C 400 ${yPos}, 400 250, 600 250`} 
                    fill="none" 
                    stroke="rgba(255,255,255,0.05)" 
                    strokeWidth="2"
                  />
                  <motion.circle r="3" fill="#60A5FA">
                    <animateMotion 
                      dur={`${2 + i * 0.5}s`}
                      repeatCount="indefinite"
                      path={`M 200 ${yPos} C 400 ${yPos}, 400 250, 600 250`}
                    />
                  </motion.circle>
                </React.Fragment>
              ))}

              {/* Paths from Center (x=600) to Right Cards (x ~1000) */}
              {[100, 250, 400].map((yPos, i) => (
                <React.Fragment key={`r-${i}`}>
                  <path 
                    d={`M 600 250 C 800 250, 800 ${yPos}, 1000 ${yPos}`} 
                    fill="none" 
                    stroke="rgba(255,255,255,0.05)" 
                    strokeWidth="2"
                  />
                  <motion.circle r="3" fill="#A78BFA">
                    <animateMotion 
                      dur={`${2.5 + i * 0.5}s`}
                      repeatCount="indefinite"
                      path={`M 600 250 C 800 250, 800 ${yPos}, 1000 ${yPos}`}
                    />
                  </motion.circle>
                </React.Fragment>
              ))}
            </svg>

            {/* Left Column: Inputs */}
            <div className="absolute left-0 top-0 bottom-0 w-[280px] z-10">
              <div className="absolute top-[20%] w-full -translate-y-1/2">
                <InputCard icon={Phone} label="Inbound Calls" sub="Missed Call Text Back" delay={0} />
              </div>
              <div className="absolute top-[50%] w-full -translate-y-1/2">
                <InputCard icon={Facebook} label="Inbound Facebook" sub="Messages & Comments" delay={0.2} />
              </div>
              <div className="absolute top-[80%] w-full -translate-y-1/2">
                <InputCard icon={MessageCircle} label="Inbound WhatsApp" sub="Enquiries" delay={0.4} />
              </div>
            </div>

            {/* Center: The Core */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
               <CoreEngine />
            </div>

            {/* Right Column: Outputs */}
            <div className="absolute right-0 top-0 bottom-0 w-[280px] z-10">
              <div className="absolute top-[20%] w-full -translate-y-1/2">
                <OutputCard icon={Zap} label="Qualify Lead" sub="AI Agent Conversation" color="purple" delay={0.6} />
              </div>
              <div className="absolute top-[50%] w-full -translate-y-1/2">
                <OutputCard icon={Calendar} label="Book Meeting" sub="Google Calendar / Zoom" color="blue" delay={0.8} />
              </div>
              <div className="absolute top-[80%] w-full -translate-y-1/2">
                <OutputCard icon={DollarSign} label="Close Sale" sub="Stripe Payment" color="green" delay={1.0} />
              </div>
            </div>
        </div>

        {/* --- MOBILE VIEW (Vertical Flow, Horizontal Groups) --- */}
        <div className="lg:hidden relative flex flex-col items-center gap-6 w-full px-1 min-h-[600px]">
            {/* Mobile SVG Connector Layer */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 400 700" preserveAspectRatio="none">
              <defs>
                <linearGradient id="mobile-beam-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="transparent" />
                  <stop offset="50%" stopColor="#60A5FA" />
                  <stop offset="100%" stopColor="transparent" />
                </linearGradient>
              </defs>

              {/* Paths from Top Inputs (y=150) to Center Top (y=300) */}
              
              {/* Left Input -> Center */}
              <path d="M 66 150 C 66 220, 200 220, 200 300" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
              <motion.circle r="3" fill="#60A5FA">
                <animateMotion dur="3s" repeatCount="indefinite" path="M 66 150 C 66 220, 200 220, 200 300" />
              </motion.circle>

              {/* Middle Input -> Center */}
              <path d="M 200 150 L 200 300" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
              <motion.circle r="3" fill="#60A5FA">
                <animateMotion dur="2.5s" repeatCount="indefinite" path="M 200 150 L 200 300" />
              </motion.circle>

              {/* Right Input -> Center */}
              <path d="M 334 150 C 334 220, 200 220, 200 300" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
              <motion.circle r="3" fill="#60A5FA">
                <animateMotion dur="3.5s" repeatCount="indefinite" path="M 334 150 C 334 220, 200 220, 200 300" />
              </motion.circle>


              {/* Paths from Center Bottom (y=400) to Bottom Outputs (y=490) */}
              {/* Shortened to terminate behind the boxes */}
              
              {/* Center -> Left Output */}
              <path d="M 200 400 C 200 450, 66 450, 66 490" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
              <motion.circle r="3" fill="#A78BFA">
                <animateMotion dur="3s" repeatCount="indefinite" path="M 200 400 C 200 450, 66 450, 66 490" />
              </motion.circle>

              {/* Center -> Middle Output */}
              <path d="M 200 400 L 200 490" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
              <motion.circle r="3" fill="#A78BFA">
                <animateMotion dur="2.5s" repeatCount="indefinite" path="M 200 400 L 200 490" />
              </motion.circle>

              {/* Center -> Right Output */}
              <path d="M 200 400 C 200 450, 334 450, 334 490" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
              <motion.circle r="3" fill="#A78BFA">
                <animateMotion dur="3.5s" repeatCount="indefinite" path="M 200 400 C 200 450, 334 450, 334 490" />
              </motion.circle>

            </svg>

            {/* Top Inputs Group */}
            <div className="w-full relative z-10 pt-4">
               <div className="text-center text-[10px] font-semibold text-secondary uppercase tracking-widest mb-4 bg-background/80 backdrop-blur inline-block px-3 py-1 rounded-full border border-white/5 relative left-1/2 -translate-x-1/2">Inputs</div>
               <div className="grid grid-cols-3 gap-2 w-full">
                  <InputCard icon={Phone} label="Calls" sub="Missed Call Text Back" delay={0} />
                  <InputCard icon={Facebook} label="Facebook" sub="Messages & Comments" delay={0.1} />
                  <InputCard icon={MessageCircle} label="WhatsApp" sub="Enquiries" delay={0.2} />
               </div>
            </div>

            {/* Center Core */}
            <div className="relative z-20 py-8">
               <CoreEngine scale={0.8} />
            </div>

            {/* Bottom Outputs Group */}
            <div className="w-full relative z-10 pb-4">
               <div className="grid grid-cols-3 gap-2 w-full">
                  <OutputCard icon={Zap} label="Qualify" sub="AI Agent Conversation" color="purple" delay={0.3} />
                  <OutputCard icon={Calendar} label="Book" sub="Google Calendar / Zoom" color="blue" delay={0.4} />
                  <OutputCard icon={DollarSign} label="Close" sub="Stripe Payment" color="green" delay={0.5} />
               </div>
               <div className="text-center text-[10px] font-semibold text-secondary uppercase tracking-widest mt-4 bg-background/80 backdrop-blur inline-block px-3 py-1 rounded-full border border-white/5 relative left-1/2 -translate-x-1/2">Actions</div>
            </div>
        </div>

      </div>
    </section>
  );
};

const CoreEngine = ({ scale = 1 }: { scale?: number }) => (
  <div className="relative w-48 h-48 sm:w-56 sm:h-56" style={{ transform: `scale(${scale})` }}>
    {/* Pulsing Rings */}
    <div className="absolute inset-0 bg-blue-500/10 rounded-full animate-ping" />
    <div className="absolute inset-4 bg-purple-500/10 rounded-full animate-pulse" />
    
    {/* The Chip/Brain */}
    <div className="absolute inset-0 bg-surface border border-white/10 rounded-3xl flex flex-col items-center justify-center shadow-[0_0_50px_rgba(59,130,246,0.15)]">
      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-3 sm:mb-4 shadow-lg ring-1 ring-white/20">
        <Cpu className="text-white w-8 h-8 sm:w-10 sm:h-10" />
      </div>
      <div className="text-white text-base sm:text-lg font-bold tracking-wider">AP ENGINE</div>
      <div className="text-xs text-green-400 flex items-center gap-1.5 mt-2 bg-green-500/10 px-3 py-1 rounded-full border border-green-500/20">
        <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
        Processing
      </div>
    </div>
  </div>
);

const InputCard = ({ icon: Icon, label, sub, delay }: { icon: any, label: string, sub: string, delay: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }} 
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    className="group flex flex-col lg:flex-row items-center lg:items-start gap-2 lg:gap-4 p-2 lg:p-5 rounded-2xl bg-[#0F0F11] border border-white/5 hover:border-blue-500/30 transition-all shadow-lg hover:shadow-blue-900/10 relative z-20 w-full text-center lg:text-left h-full justify-center lg:justify-start"
  >
    <div className="w-8 h-8 lg:w-12 lg:h-12 rounded-xl bg-white/5 flex items-center justify-center text-gray-400 group-hover:text-blue-400 group-hover:bg-blue-500/10 transition-all shrink-0">
      <Icon size={16} className="lg:w-6 lg:h-6" />
    </div>
    <div className="min-w-0 flex flex-col justify-center">
      <div className="text-[10px] leading-3 lg:text-base font-medium text-white lg:leading-normal">{label}</div>
      <div className="hidden lg:block text-xs text-gray-500 mt-0.5">{sub}</div>
    </div>
  </motion.div>
);

const OutputCard = ({ icon: Icon, label, sub, color, delay }: { icon: any, label: string, sub: string, color: string, delay: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    className="group flex flex-col lg:flex-row-reverse items-center lg:items-center gap-2 lg:gap-4 p-2 lg:p-5 rounded-2xl bg-[#0F0F11] border border-white/5 hover:border-purple-500/30 transition-all shadow-lg hover:shadow-purple-900/10 relative z-20 w-full text-center lg:text-right h-full justify-center lg:justify-start"
  >
    <div className={cn(
      "w-8 h-8 lg:w-12 lg:h-12 rounded-xl bg-white/5 flex items-center justify-center text-gray-400 transition-all shrink-0",
      `group-hover:text-${color}-400 group-hover:bg-${color}-500/10`
    )}>
      <Icon size={16} className="lg:w-6 lg:h-6" />
    </div>
    <div className="min-w-0 flex flex-col justify-center">
      <div className="text-[10px] leading-3 lg:text-base font-medium text-white lg:leading-normal">{label}</div>
      <div className="hidden lg:block text-xs text-gray-500 mt-0.5">{sub}</div>
    </div>
  </motion.div>
);
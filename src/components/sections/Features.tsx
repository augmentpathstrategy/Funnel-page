import React, { useRef, useState } from 'react';
import { MessageCircle, Phone, Clock, Zap, Globe, ShieldCheck } from 'lucide-react';
import { Feature } from '../../types';
import { motion } from 'framer-motion';

const features: Feature[] = [
  {
    title: "AI-Powered Lead Qualification",
    description: "Automatically qualify and score leads based on custom criteria. Let AI handle the heavy lifting so you focus on closing deals.",
    icon: <Zap className="w-6 h-6 text-blue-400" />
  },
  {
    title: "Missed Call Text Back",
    description: "Automatically text callers back the moment you miss a call. Save 70% of leads that would otherwise go to a competitor.",
    icon: <Phone className="w-6 h-6 text-green-400" />
  },
  {
    title: "24/7 Availability",
    description: "Your AI agent works while you sleep. Qualify leads and book appointments around the clock.",
    icon: <Clock className="w-6 h-6 text-purple-400" />
  },
  {
    title: "Instant Response",
    description: "Response time matters. Engage leads within 5 seconds of their inquiry to maximize conversion rates.",
    icon: <Zap className="w-6 h-6 text-yellow-400" />
  },
  {
    title: "Universal Integration",
    description: "Connects seamlessly with your existing CRM, Calendar, and Marketing tools.",
    icon: <Globe className="w-6 h-6 text-cyan-400" />
  },
  {
    title: "Enterprise Security",
    description: "Bank-grade encryption ensures your client data is safe, secure, and compliant.",
    icon: <ShieldCheck className="w-6 h-6 text-red-400" />
  }
];

interface FeatureCardProps {
  feature: Feature;
  index: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ feature, index }) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;

    const div = divRef.current;
    const rect = div.getBoundingClientRect();

    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseEnter = () => {
    setOpacity(1);
  };

  const handleMouseLeave = () => {
    setOpacity(0);
  };

  return (
    <motion.div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] px-8 py-10 transition-all duration-300 hover:border-white/20"
    >
      {/* Spotlight Effect */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(255,255,255,0.06), transparent 40%)`,
        }}
      />
      
      {/* Grid Pattern Overlay inside card (subtle) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black,transparent)] opacity-0 group-hover:opacity-20 transition-opacity duration-500" />

      <div className="relative z-10">
        <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-110 group-hover:bg-white/10">
          {feature.icon}
        </div>
        <h3 className="mb-3 text-xl font-semibold text-white transition-colors group-hover:text-blue-200">
          {feature.title}
        </h3>
        <p className="text-secondary leading-relaxed transition-colors group-hover:text-gray-300">
          {feature.description}
        </p>
      </div>
    </motion.div>
  );
};

export const Features: React.FC = () => {
  return (
    <section id="features" className="relative py-32">
      {/* Section Background Decorations */}
      <div className="absolute left-0 top-0 h-full w-full overflow-hidden pointer-events-none">
          <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-blue-500/10 blur-[128px]" />
          <div className="absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-purple-500/10 blur-[128px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="mb-20 max-w-3xl md:text-center md:mx-auto">
          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-blue-300 mb-6"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
            Core Capabilities
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-6 text-4xl font-bold tracking-tight text-white md:text-5xl"
          >
            Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">growth-obsessed</span> agencies.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-secondary md:text-xl"
          >
            Stop leaking revenue. Our suite of tools ensures every interaction is captured, tracked, and converted automatically.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, idx) => (
            <FeatureCard key={idx} feature={feature} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
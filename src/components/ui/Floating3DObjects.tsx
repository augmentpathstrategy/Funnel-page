import React from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { MessageSquare, Zap, Globe, Box, Layers, Database } from 'lucide-react';

export const Floating3DObjects: React.FC = () => {
  const { scrollYProgress } = useScroll();
  
  // Smooth out the scroll progress for fluid movement
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // --- Object 1: Message Cube (Left Foreground) ---
  const y1 = useTransform(smoothScroll, [0, 1], [100, 1200]);
  const rotate1 = useTransform(smoothScroll, [0, 1], [0, 360]);
  const rotateX1 = useTransform(smoothScroll, [0, 1], [10, 45]);
  const x1 = useTransform(smoothScroll, [0, 0.5, 1], [50, 150, 50]); 

  // --- Object 2: Zap Prism (Right Mid-ground) ---
  const y2 = useTransform(smoothScroll, [0, 1], [200, 900]);
  const rotate2 = useTransform(smoothScroll, [0, 1], [0, -180]);
  const scale2 = useTransform(smoothScroll, [0, 0.5, 1], [1, 1.2, 0.8]);

  // --- Object 3: Globe Sphere (Bottom Left Background - Moves Up) ---
  const y3 = useTransform(smoothScroll, [0, 1], [1000, 200]); 
  const x3 = useTransform(smoothScroll, [0, 1], [0, 100]);
  const rotate3 = useTransform(smoothScroll, [0, 1], [45, -45]);

  // --- Object 4: Abstract Box (Center - Fast Passer) ---
  const y4 = useTransform(smoothScroll, [0, 1], [-100, 1500]);
  const x4 = useTransform(smoothScroll, [0, 0.5, 1], [0, 200, -200]);
  const rotate4 = useTransform(smoothScroll, [0, 1], [0, 720]);
  
  // --- Object 5: Layers Stack (Right Edge - Slow floater) ---
  const y5 = useTransform(smoothScroll, [0, 1], [400, 700]);
  const rotateY5 = useTransform(smoothScroll, [0, 1], [0, 180]);

  // --- Object 6: Database Cylinder (Bottom Right - Moves Up Fast) ---
  const y6 = useTransform(smoothScroll, [0, 1], [1200, -100]);
  const rotate6 = useTransform(smoothScroll, [0, 1], [-20, 20]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden perspective-1000">
      
      {/* Object 1: Floating Message Cube */}
      <motion.div
        style={{
          top: 0,
          left: '5%',
          y: y1,
          x: x1,
          rotate: rotate1,
          rotateX: rotateX1,
          perspective: 1000
        }}
        className="absolute z-10 opacity-60"
      >
        <div className="w-20 h-20 bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-md border border-white/10 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.3)] transform-style-3d">
           <MessageSquare className="text-blue-200/50 w-8 h-8" />
        </div>
      </motion.div>

      {/* Object 2: Floating Zap Prism */}
      <motion.div
        style={{
          top: 0,
          right: '10%',
          y: y2,
          scale: scale2,
          rotate: rotate2,
          perspective: 1000
        }}
        className="absolute z-0 opacity-40"
      >
         <div className="w-16 h-16 bg-gradient-to-br from-yellow-500/10 to-red-500/10 backdrop-blur-sm border border-white/5 rounded-xl flex items-center justify-center transform rotate-12">
           <Zap className="text-yellow-200/40 w-8 h-8" />
        </div>
      </motion.div>

      {/* Object 3: Globe Sphere */}
      <motion.div
        style={{
          bottom: 0,
          left: '15%',
          y: y3,
          x: x3,
          rotate: rotate3,
          perspective: 1000
        }}
        className="absolute z-0 opacity-30"
      >
         <div className="w-32 h-32 bg-gradient-to-tr from-green-500/5 to-blue-500/5 backdrop-blur-sm border border-white/5 rounded-full flex items-center justify-center">
           <Globe className="text-cyan-200/20 w-12 h-12" />
        </div>
      </motion.div>

      {/* Object 4: Fast Moving Box */}
      <motion.div
        style={{
          top: '20%',
          left: '50%',
          y: y4,
          x: x4,
          rotate: rotate4,
          perspective: 1000
        }}
        className="absolute z-20 opacity-20 blur-[1px]"
      >
        <div className="w-12 h-12 bg-white/5 border border-white/20 rounded-lg flex items-center justify-center">
          <Box className="text-white/30 w-6 h-6" />
        </div>
      </motion.div>

      {/* Object 5: Layers Stack */}
      <motion.div
        style={{
          top: '40%',
          right: '2%',
          y: y5,
          rotateY: rotateY5,
          perspective: 1000
        }}
        className="absolute z-0 opacity-50"
      >
        <div className="w-24 h-24 bg-gradient-to-bl from-purple-500/10 to-pink-500/10 backdrop-blur-md border border-white/5 rounded-3xl flex items-center justify-center shadow-[0_0_40px_rgba(168,85,247,0.2)]">
          <Layers className="text-purple-200/40 w-10 h-10" />
        </div>
      </motion.div>

      {/* Object 6: Database Cylinder */}
      <motion.div
        style={{
          bottom: '10%',
          right: '20%',
          y: y6,
          rotate: rotate6,
          perspective: 1000
        }}
        className="absolute z-0 opacity-25"
      >
        <div className="w-14 h-20 bg-gradient-to-b from-gray-500/10 to-gray-800/10 backdrop-blur-sm border border-white/5 rounded-full flex items-center justify-center">
          <Database className="text-gray-200/30 w-6 h-6" />
        </div>
      </motion.div>
    </div>
  );
};
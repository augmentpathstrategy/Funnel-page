import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface SpotlightImageProps {
  radius?: number;
  blurAmount?: number;
}

export const SpotlightImage: React.FC<SpotlightImageProps> = ({ 
  radius = 120, 
  blurAmount = 8 
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        setMousePosition({ x, y });
      }
    };

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      container.addEventListener('mouseenter', handleMouseEnter);
      container.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseenter', handleMouseEnter);
        container.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full flex items-center justify-center overflow-hidden pointer-events-auto"
    >
      {/* Spotlight mask layer - reveals robot image on hover */}
      <motion.div
        className="absolute inset-0 w-full h-full flex items-center justify-center"
        style={{
          maskImage: isHovering
            ? `radial-gradient(circle ${radius}px at ${mousePosition.x}px ${mousePosition.y}px, black, transparent)`
            : 'radial-gradient(circle 0px at 50% 50%, black, transparent)',
          WebkitMaskImage: isHovering
            ? `radial-gradient(circle ${radius}px at ${mousePosition.x}px ${mousePosition.y}px, black, transparent)`
            : 'radial-gradient(circle 0px at 50% 50%, black, transparent)',
          maskPosition: '0 0',
          maskSize: '100% 100%',
          WebkitMaskPosition: '0 0',
          WebkitMaskSize: '100% 100%',
        }}
        animate={{
          filter: isHovering ? 'blur(0px)' : `blur(${blurAmount}px)`,
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Robot Image */}
        <img
          src="/robot.png"
          alt="Robot"
          className="w-full h-full object-contain"
        />
      </motion.div>

    </div>
  );
};

import React, { useEffect, useRef, useState } from 'react';

export const Background: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-background">
      {/* Base Grid Pattern (Mesh) */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"
        style={{
          maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 100%)'
        }}
      />

      {/* Interactive White Beam Grid (Vertical Columns Only) */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.3)_1px,transparent_1px)] bg-[size:24px_100%]"
        style={{
          // Tall ellipse mask to simulate a vertical beam flowing through columns around the cursor
          maskImage: `radial-gradient(ellipse 150px 600px at ${mousePosition.x}px ${mousePosition.y}px, black, transparent)`,
          WebkitMaskImage: `radial-gradient(ellipse 150px 600px at ${mousePosition.x}px ${mousePosition.y}px, black, transparent)`
        }}
      />

      {/* Ambient Light Beam (Top Left) */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[128px] -translate-x-1/2 -translate-y-1/2 animate-pulse-slow" />
      
      {/* Ambient Light Beam (Bottom Right) */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[128px] translate-x-1/3 translate-y-1/3 animate-pulse-slow" style={{ animationDelay: '2s' }} />

      {/* Mouse Follower Light (Subtle halo) */}
      <div 
        className="absolute w-[300px] h-[300px] bg-white/[0.03] rounded-full blur-[80px] transition-transform duration-75 ease-out will-change-transform"
        style={{
          left: 0,
          top: 0,
          transform: `translate(${mousePosition.x - 150}px, ${mousePosition.y - 150}px)`
        }}
      />
    </div>
  );
};
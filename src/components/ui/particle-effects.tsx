"use client";

import { motion } from "framer-motion";
import { useMemo, useEffect, useState } from "react";

export const ParticleEffects = () => {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const particles = useMemo(() => {
    if (!mounted) return [];
    return Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 10 + 5,
      delay: Math.random() * 5,
    }));
  }, [mounted]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-1 h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-60"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: [0, -100, -200, -100, 0],
            x: [0, 50, -30, 20, 0],
            opacity: [0, 0.6, 1, 0.6, 0],
            scale: [0, 1, 1.2, 1, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

export const GeometricShapes = () => {
  const shapes = [
    { 
      type: "triangle", 
      x: 20, 
      y: 30, 
      size: 60, 
      duration: 15,
      delay: 0,
      gradient: "from-blue-500 to-cyan-500"
    },
    { 
      type: "circle", 
      x: 80, 
      y: 20, 
      size: 80, 
      duration: 18,
      delay: 1,
      gradient: "from-purple-500 to-pink-500"
    },
    { 
      type: "square", 
      x: 15, 
      y: 70, 
      size: 50, 
      duration: 20,
      delay: 0.5,
      gradient: "from-indigo-500 to-blue-500"
    },
    { 
      type: "hexagon", 
      x: 75, 
      y: 75, 
      size: 70, 
      duration: 16,
      delay: 1.5,
      gradient: "from-teal-500 to-green-500"
    },
  ];

  const renderShape = (shape: any) => {
    const baseClasses = `absolute bg-gradient-to-br ${shape.gradient} opacity-10 blur-[1px]`;
    
    switch (shape.type) {
      case "triangle":
        return (
          <div 
            className={`${baseClasses}`}
            style={{
              width: 0,
              height: 0,
              borderLeft: `${shape.size/2}px solid transparent`,
              borderRight: `${shape.size/2}px solid transparent`,
              borderBottom: `${shape.size}px solid currentColor`,
            }}
          />
        );
      case "circle":
        return (
          <div 
            className={`${baseClasses} rounded-full`}
            style={{
              width: shape.size,
              height: shape.size,
            }}
          />
        );
      case "square":
        return (
          <div 
            className={`${baseClasses} rotate-45`}
            style={{
              width: shape.size,
              height: shape.size,
            }}
          />
        );
      case "hexagon":
        return (
          <div 
            className={`${baseClasses}`}
            style={{
              width: shape.size,
              height: shape.size * 0.866,
              clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {shapes.map((shape, index) => (
        <motion.div
          key={index}
          className="absolute"
          style={{
            left: `${shape.x}%`,
            top: `${shape.y}%`,
          }}
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 0.8, 1],
            x: [0, 30, -20, 0],
            y: [0, -20, 10, 0],
          }}
          transition={{
            duration: shape.duration,
            delay: shape.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {renderShape(shape)}
        </motion.div>
      ))}
    </div>
  );
};

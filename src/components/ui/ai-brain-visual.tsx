"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export const AIBrainVisual = () => {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="relative w-96 h-96" />;
  }

  return (
    <div className="relative w-96 h-96">
      {/* Central Brain Core */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 1.2, delay: 0.3 }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="relative">
          {/* Brain Shape */}
          <motion.svg
            width="200"
            height="200"
            viewBox="0 0 200 200"
            className="drop-shadow-2xl"
            animate={{ 
              filter: [
                "drop-shadow(0 0 20px rgba(59, 130, 246, 0.5))",
                "drop-shadow(0 0 30px rgba(147, 51, 234, 0.7))",
                "drop-shadow(0 0 20px rgba(59, 130, 246, 0.5))"
              ]
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <defs>
              <linearGradient id="brainGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="50%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#EC4899" />
              </linearGradient>
            </defs>
            
            {/* Brain outline */}
            <motion.path
              d="M100,30 C130,30 160,50 170,80 C175,100 170,120 160,135 C150,150 130,160 110,165 C90,160 70,150 60,135 C50,120 45,100 50,80 C60,50 80,30 100,30 Z"
              fill="url(#brainGradient)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 0.5 }}
              opacity="0.8"
            />
            
            {/* Neural pathways */}
            {Array.from({ length: 8 }).map((_, i) => (
              <motion.circle
                key={i}
                cx={80 + (i % 3) * 20}
                cy={70 + Math.floor(i / 3) * 25}
                r="3"
                fill="white"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ 
                  scale: [0, 1, 1.2, 1],
                  opacity: [0, 1, 0.8, 1]
                }}
                transition={{ 
                  duration: 1,
                  delay: 1 + i * 0.1,
                  repeat: Infinity,
                  repeatType: "reverse",
                  repeatDelay: 2
                }}
              />
            ))}
          </motion.svg>
          
          {/* Pulsing Core */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.6, 1, 0.6]
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="w-12 h-12 bg-gradient-to-r from-white to-blue-100 rounded-full blur-sm" />
          </motion.div>
        </div>
      </motion.div>

      {/* Orbiting Data Points */}
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-4 h-4 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full shadow-lg"
          style={{
            left: "50%",
            top: "50%",
            marginLeft: "-8px",
            marginTop: "-8px",
          }}
          animate={{
            rotate: [0, 360],
            x: [0, 120 * Math.cos((i * 60) * Math.PI / 180), 0],
            y: [0, 120 * Math.sin((i * 60) * Math.PI / 180), 0],
          }}
          transition={{
            duration: 8 + i * 0.5,
            repeat: Infinity,
            ease: "linear",
            delay: i * 0.3,
          }}
        />
      ))}

      {/* Connection Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.line
            key={i}
            x1="50%"
            y1="50%"
            x2={`${50 + 40 * Math.cos((i * 30) * Math.PI / 180)}%`}
            y2={`${50 + 40 * Math.sin((i * 30) * Math.PI / 180)}%`}
            stroke="url(#connectionGradient)"
            strokeWidth="1"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ 
              pathLength: [0, 1, 0],
              opacity: [0, 0.6, 0]
            }}
            transition={{ 
              duration: 3,
              delay: 2 + i * 0.1,
              repeat: Infinity,
              repeatDelay: 1
            }}
          />
        ))}
        <defs>
          <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(59, 130, 246, 0)" />
            <stop offset="50%" stopColor="rgba(59, 130, 246, 0.8)" />
            <stop offset="100%" stopColor="rgba(147, 51, 234, 0)" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

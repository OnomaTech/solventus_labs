"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export const AnimatedCode = () => {
  const [currentLine, setCurrentLine] = useState(0);
  
  const codeLines = [
    "const AI = new IntelligentSystem({",
    "  model: 'custom-llm',", 
    "  optimization: 'maximum',",
    "  integration: 'seamless'",
    "});",
    "",
    "const result = await AI.solve({",
    "  business: yourChallenges,",
    "  efficiency: 'boost+40%'",
    "});",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentLine((prev) => (prev + 1) % codeLines.length);
    }, 800);
    
    return () => clearInterval(interval);
  }, [codeLines.length]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
      transition={{ duration: 1, delay: 0.5 }}
      className="relative w-80 h-64 bg-gray-900/90 backdrop-blur-md rounded-2xl border border-gray-700/50 shadow-2xl overflow-hidden"
    >
      <div className="flex items-center justify-between p-4 border-b border-gray-700/50">
        <div className="flex space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
        </div>
        <div className="text-xs text-gray-400 font-mono">ai-solution.js</div>
      </div>
      
      <div className="p-4 font-mono text-sm h-48 overflow-hidden">
        {codeLines.map((line, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ 
              opacity: index <= currentLine ? 1 : 0.3,
              x: index <= currentLine ? 0 : -20,
              color: index === currentLine ? "#60A5FA" : "#9CA3AF"
            }}
            transition={{ duration: 0.3 }}
            className="mb-1 leading-5"
          >
            <span className="text-gray-500 mr-3">{String(index + 1).padStart(2, '0')}</span>
            {line}
            {index === currentLine && (
              <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="text-blue-400"
              >
                |
              </motion.span>
            )}
          </motion.div>
        ))}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500">
        <motion.div
          className="h-full bg-gradient-to-r from-yellow-400 to-orange-500"
          animate={{ width: [`0%`, `${((currentLine + 1) / codeLines.length) * 100}%`] }}
          transition={{ duration: 0.5 }}
        />
      </div>
    </motion.div>
  );
};

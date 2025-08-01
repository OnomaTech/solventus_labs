"use client";

import { motion } from "framer-motion";
import { 
  Code2, 
  Brain, 
  Database, 
  Zap, 
  Globe, 
  Smartphone,
  Bot,
  Cpu,
  Layers,
  Network
} from "lucide-react";

export const FloatingElements = () => {
  const floatingItems = [
    { icon: Code2, delay: 0, x: 100, y: 50, duration: 20 },
    { icon: Brain, delay: 1, x: -80, y: 100, duration: 25 },
    { icon: Database, delay: 2, x: 150, y: -50, duration: 18 },
    { icon: Zap, delay: 0.5, x: -120, y: -80, duration: 22 },
    { icon: Globe, delay: 1.5, x: 80, y: 120, duration: 24 },
    { icon: Smartphone, delay: 2.5, x: -150, y: 60, duration: 19 },
    { icon: Bot, delay: 0.8, x: 200, y: 80, duration: 21 },
    { icon: Cpu, delay: 1.8, x: -100, y: -120, duration: 23 },
    { icon: Layers, delay: 2.2, x: 120, y: -90, duration: 17 },
    { icon: Network, delay: 1.2, x: -180, y: 20, duration: 26 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {floatingItems.map((item, index) => {
        const IconComponent = item.icon;
        return (
          <motion.div
            key={index}
            initial={{ 
              opacity: 0,
              x: item.x,
              y: item.y,
              scale: 0,
              rotate: 0
            }}
            animate={{ 
              opacity: [0, 0.4, 0.7, 0.4, 0],
              y: [item.y, item.y - 30, item.y - 60, item.y - 30, item.y],
              x: [item.x, item.x + 20, item.x - 20, item.x + 10, item.x],
              scale: [0, 1, 1.1, 1, 0],
              rotate: [0, 90, 180, 270, 360]
            }}
            transition={{
              duration: item.duration,
              delay: item.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute"
            style={{
              left: `50%`,
              top: `50%`,
            }}
          >
            <div className="p-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm rounded-2xl border border-blue-500/30 shadow-lg">
              <IconComponent className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

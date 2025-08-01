"use client";

import { motion } from "framer-motion";

export const TechStackOrbits = () => {
  const techLogos = [
    { name: "Next.js", color: "from-black to-gray-700", size: "small", orbit: 1 },
    { name: "React", color: "from-blue-400 to-blue-600", size: "medium", orbit: 1 },
    { name: "AI", color: "from-purple-500 to-pink-500", size: "large", orbit: 2 },
    { name: "TS", color: "from-blue-600 to-blue-800", size: "small", orbit: 2 },
    { name: "DB", color: "from-green-500 to-teal-500", size: "medium", orbit: 3 },
    { name: "API", color: "from-orange-500 to-red-500", size: "small", orbit: 3 },
  ];

  const getSizeClasses = (size: string) => {
    switch (size) {
      case "small": return "w-8 h-8 text-xs";
      case "medium": return "w-12 h-12 text-sm";
      case "large": return "w-16 h-16 text-base";
      default: return "w-10 h-10 text-sm";
    }
  };

  const getOrbitRadius = (orbit: number) => orbit * 60;

  return (
    <div className="relative w-80 h-80 flex items-center justify-center">
      {/* Central Core */}
      <motion.div
        initial={{ scale: 0, rotate: -360 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 1.5, delay: 0.3 }}
        className="absolute w-20 h-20 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center z-10 shadow-2xl"
      >
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="text-white font-bold text-lg"
        >
          🚀
        </motion.div>
      </motion.div>

      {/* Orbit Rings */}
      {[1, 2, 3].map((orbit) => (
        <motion.div
          key={orbit}
          className="absolute border border-gray-300/30 dark:border-gray-600/30 rounded-full pointer-events-none"
          style={{
            width: getOrbitRadius(orbit) * 2,
            height: getOrbitRadius(orbit) * 2,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 + orbit * 0.2 }}
        />
      ))}

      {/* Tech Elements */}
      {techLogos.map((tech, index) => {
        const radius = getOrbitRadius(tech.orbit);
        const angle = (index * 360 / techLogos.filter(t => t.orbit === tech.orbit).length);
        
        return (
          <motion.div
            key={index}
            className="absolute"
            style={{
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
          >
            <motion.div
              animate={{
                rotate: [0, 360],
                x: [0, radius * Math.cos((angle * Math.PI) / 180), 0],
                y: [0, radius * Math.sin((angle * Math.PI) / 180), 0],
              }}
              transition={{
                duration: 15 + tech.orbit * 5,
                repeat: Infinity,
                ease: "linear",
              }}
              className={`${getSizeClasses(tech.size)} bg-gradient-to-r ${tech.color} rounded-lg flex items-center justify-center text-white font-bold shadow-lg hover:scale-110 transition-transform cursor-pointer`}
            >
              {tech.name}
            </motion.div>
          </motion.div>
        );
      })}

      {/* Connecting Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {techLogos.map((_, index) => (
          <motion.line
            key={index}
            x1="50%"
            y1="50%"
            x2="50%"
            y2="30%"
            stroke="url(#techGradient)"
            strokeWidth="1"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ 
              pathLength: [0, 1, 0],
              opacity: [0, 0.5, 0],
              rotate: [0, 360]
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              delay: 2 + index * 0.3
            }}
            style={{ transformOrigin: "50% 50%" }}
          />
        ))}
        <defs>
          <linearGradient id="techGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(99, 102, 241, 0.6)" />
            <stop offset="100%" stopColor="rgba(168, 85, 247, 0.6)" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

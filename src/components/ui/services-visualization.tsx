"use client";

import { motion } from "framer-motion";
import { Code2, Brain, Cog, Smartphone, Database, Globe, Zap, Users } from "lucide-react";

export const ServicesVisualization = () => {
  const services = [
    {
      icon: Code2,
      title: "Web Dev",
      color: "from-blue-500 to-cyan-500",
      position: { x: -80, y: -60 },
      delay: 0,
    },
    {
      icon: Smartphone,
      title: "Mobile",
      color: "from-green-500 to-teal-500",
      position: { x: 80, y: -60 },
      delay: 0.2,
    },
    {
      icon: Brain,
      title: "AI/ML",
      color: "from-purple-500 to-pink-500",
      position: { x: -80, y: 60 },
      delay: 0.4,
    },
    {
      icon: Cog,
      title: "Systems",
      color: "from-orange-500 to-red-500",
      position: { x: 80, y: 60 },
      delay: 0.6,
    },
  ];

  const connections = [
    { from: 0, to: 1, delay: 1 },
    { from: 1, to: 3, delay: 1.2 },
    { from: 3, to: 2, delay: 1.4 },
    { from: 2, to: 0, delay: 1.6 },
    { from: 0, to: 3, delay: 1.8 },
    { from: 1, to: 2, delay: 2 },
  ];

  return (
    <div className="relative w-80 h-80 flex items-center justify-center">
      {/* Central Hub */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="absolute w-24 h-24 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center z-20 shadow-2xl"
      >
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        >
          <Users className="h-10 w-10 text-white" />
        </motion.div>
      </motion.div>

      {/* Service Nodes */}
      {services.map((service, index) => {
        const IconComponent = service.icon;
        return (
          <motion.div
            key={index}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: service.delay }}
            className="absolute"
            style={{
              left: `calc(50% + ${service.position.x}px)`,
              top: `calc(50% + ${service.position.y}px)`,
              transform: "translate(-50%, -50%)",
            }}
          >
            <motion.div
              whileHover={{ scale: 1.1 }}
              animate={{
                y: [0, -10, 0],
                rotateY: [0, 180, 360],
              }}
              transition={{
                y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                rotateY: { duration: 6, repeat: Infinity, ease: "linear" },
              }}
              className={`w-20 h-20 bg-gradient-to-br ${service.color} rounded-2xl flex flex-col items-center justify-center text-white shadow-xl cursor-pointer group`}
            >
              <IconComponent className="h-8 w-8 mb-1" />
              <span className="text-xs font-semibold">{service.title}</span>
            </motion.div>
          </motion.div>
        );
      })}

      {/* Connection Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
        {connections.map((connection, index) => {
          const from = services[connection.from];
          const to = services[connection.to];
          return (
            <motion.line
              key={index}
              x1={`calc(50% + ${from.position.x}px)`}
              y1={`calc(50% + ${from.position.y}px)`}
              x2={`calc(50% + ${to.position.x}px)`}
              y2={`calc(50% + ${to.position.y}px)`}
              stroke="url(#serviceGradient)"
              strokeWidth="2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.7 }}
              transition={{ duration: 0.8, delay: connection.delay }}
            />
          );
        })}
        <defs>
          <linearGradient id="serviceGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(99, 102, 241, 0.8)" />
            <stop offset="50%" stopColor="rgba(168, 85, 247, 0.8)" />
            <stop offset="100%" stopColor="rgba(236, 72, 153, 0.8)" />
          </linearGradient>
        </defs>
      </svg>

      {/* Orbiting Data Points */}
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-3 h-3 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"
          style={{
            left: "50%",
            top: "50%",
            marginLeft: "-6px",
            marginTop: "-6px",
          }}
          animate={{
            rotate: [0, 360],
            x: [0, 150 * Math.cos((i * 45) * Math.PI / 180), 0],
            y: [0, 150 * Math.sin((i * 45) * Math.PI / 180), 0],
          }}
          transition={{
            duration: 12 + i * 0.5,
            repeat: Infinity,
            ease: "linear",
            delay: 2 + i * 0.2,
          }}
        />
      ))}
    </div>
  );
};

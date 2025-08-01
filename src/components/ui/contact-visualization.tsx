"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MessageCircle, Send, Globe, Users, Zap, Heart } from "lucide-react";

export const ContactVisualization = () => {
  const communicationNodes = [
    {
      icon: Mail,
      label: "Email",
      color: "from-blue-500 to-blue-600",
      position: { angle: 0, radius: 100 },
      delay: 0,
    },
    {
      icon: Phone,
      label: "Call",
      color: "from-green-500 to-green-600",
      position: { angle: 72, radius: 100 },
      delay: 0.2,
    },
    {
      icon: MessageCircle,
      label: "Chat",
      color: "from-purple-500 to-purple-600",
      position: { angle: 144, radius: 100 },
      delay: 0.4,
    },
    {
      icon: Globe,
      label: "Global",
      color: "from-teal-500 to-teal-600",
      position: { angle: 216, radius: 100 },
      delay: 0.6,
    },
    {
      icon: Users,
      label: "Team",
      color: "from-orange-500 to-orange-600",
      position: { angle: 288, radius: 100 },
      delay: 0.8,
    },
  ];

  const messages = [
    "Let's connect!",
    "Ready to help",
    "24/7 Support",
    "Global reach",
    "Expert team",
  ];

  return (
    <div className="relative w-96 h-96 flex items-center justify-center">
      {/* Central Heart/Connection Hub */}
      <motion.div
        initial={{ scale: 0, rotate: -90 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 1.2, delay: 0.5 }}
        className="absolute w-20 h-20 bg-gradient-to-r from-pink-500 to-red-500 rounded-full flex items-center justify-center z-20 shadow-2xl"
      >
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 360],
          }}
          transition={{
            scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 8, repeat: Infinity, ease: "linear" },
          }}
        >
          <Heart className="h-10 w-10 text-white fill-current" />
        </motion.div>
      </motion.div>

      {/* Communication Nodes */}
      {communicationNodes.map((node, index) => {
        const IconComponent = node.icon;
        const x = Math.cos((node.position.angle * Math.PI) / 180) * node.position.radius;
        const y = Math.sin((node.position.angle * Math.PI) / 180) * node.position.radius;

        return (
          <motion.div
            key={index}
            initial={{ scale: 0, opacity: 0, x: 0, y: 0 }}
            animate={{
              scale: 1,
              opacity: 1,
              x,
              y,
            }}
            transition={{ duration: 0.8, delay: node.delay }}
            className="absolute"
            style={{
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
            }}
          >
            <motion.div
              whileHover={{ scale: 1.15, rotate: 360 }}
              animate={{
                y: [0, -15, 0],
              }}
              transition={{
                y: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: index * 0.5 },
              }}
              className={`w-16 h-16 bg-gradient-to-br ${node.color} rounded-xl flex items-center justify-center text-white shadow-lg cursor-pointer group relative`}
            >
              <IconComponent className="h-7 w-7" />
              
              {/* Label */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: node.delay + 0.5 }}
                className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs font-medium text-gray-600 dark:text-gray-300 whitespace-nowrap"
              >
                {node.label}
              </motion.div>
            </motion.div>
          </motion.div>
        );
      })}

      {/* Connection Pulses */}
      {communicationNodes.map((_, index) => {
        const angle = (index * 72 * Math.PI) / 180;
        const x = Math.cos(angle) * 100;
        const y = Math.sin(angle) * 100;

        return (
          <motion.div
            key={`pulse-${index}`}
            className="absolute w-2 h-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"
            style={{
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
            }}
            animate={{
              x: [0, x * 0.7, 0],
              y: [0, y * 0.7, 0],
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: 1.5 + index * 0.3,
              ease: "easeInOut",
            }}
          />
        );
      })}

      {/* Floating Message Bubbles */}
      {messages.map((message, index) => (
        <motion.div
          key={index}
          className="absolute"
          style={{
            left: `${20 + index * 15}%`,
            top: `${15 + index * 10}%`,
          }}
          initial={{ scale: 0, opacity: 0, rotate: -180 }}
          animate={{
            scale: [0, 1, 1, 0],
            opacity: [0, 1, 1, 0],
            rotate: [0, 0, 0, 180],
            y: [0, -20, -40, -60],
          }}
          transition={{
            duration: 4,
            delay: 2 + index * 0.8,
            repeat: Infinity,
            repeatDelay: 6,
          }}
        >
          <div className="bg-white dark:bg-gray-800 px-3 py-2 rounded-xl shadow-lg border border-gray-200 dark:border-gray-600 text-sm font-medium text-gray-800 dark:text-gray-200 whitespace-nowrap">
            {message}
            <div className="absolute -bottom-1 left-4 w-2 h-2 bg-white dark:bg-gray-800 border-r border-b border-gray-200 dark:border-gray-600 transform rotate-45"></div>
          </div>
        </motion.div>
      ))}

      {/* Orbiting Send Icons */}
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-6 h-6 text-blue-500"
          style={{
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
          }}
          animate={{
            rotate: [0, 360],
            x: [0, 140 * Math.cos((i * 60) * Math.PI / 180), 0],
            y: [0, 140 * Math.sin((i * 60) * Math.PI / 180), 0],
          }}
          transition={{
            duration: 10 + i * 0.5,
            repeat: Infinity,
            ease: "linear",
            delay: 2.5 + i * 0.2,
          }}
        >
          <Send className="h-full w-full" />
        </motion.div>
      ))}

      {/* Success Ripples */}
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-green-400"
        animate={{
          scale: [1, 1.5, 2],
          opacity: [0, 0.6, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          delay: 3,
        }}
      />
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-blue-400"
        animate={{
          scale: [1, 1.8, 2.5],
          opacity: [0, 0.4, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          delay: 3.5,
        }}
      />
    </div>
  );
};

"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./card";

interface AnimatedCardProps {
  title: string;
  description: string;
  className?: string;
  delay?: number;
}

export const AnimatedCard = ({ title, description, className, delay = 0 }: AnimatedCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      whileHover={{ 
        scale: 1.02,
        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
      }}
      className="group"
    >
      <Card className={cn(
        "relative overflow-hidden border-2 hover:border-blue-500/50 transition-all duration-300",
        "hover:shadow-lg hover:shadow-blue-500/10",
        className
      )}>
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-purple-50/50 dark:from-blue-950/20 dark:to-purple-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <CardHeader className="relative">
          <CardTitle className="text-xl font-bold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent className="relative">
          <CardDescription className="text-gray-600 dark:text-gray-300 leading-relaxed">
            {description}
          </CardDescription>
        </CardContent>
      </Card>
    </motion.div>
  );
};

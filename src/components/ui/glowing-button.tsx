"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Button } from "./button";
import { forwardRef } from "react";

interface GlowingButtonProps extends React.ComponentProps<typeof Button> {
  children: React.ReactNode;
  glowColor?: string;
}

export const GlowingButton = forwardRef<HTMLButtonElement, GlowingButtonProps>(
  ({ children, className, glowColor = "blue", ...props }, ref) => {
    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="relative"
      >
        <div
          className={cn(
            "absolute -inset-0.5 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200",
            glowColor === "blue" && "bg-gradient-to-r from-blue-600 to-purple-600",
            glowColor === "purple" && "bg-gradient-to-r from-purple-600 to-pink-600",
            glowColor === "green" && "bg-gradient-to-r from-green-600 to-blue-600"
          )}
        />
        <Button
          ref={ref}
          className={cn(
            "relative bg-black hover:bg-gray-900 text-white border-0 group",
            className
          )}
          {...props}
        >
          {children}
        </Button>
      </motion.div>
    );
  }
);

GlowingButton.displayName = "GlowingButton";

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { AnimatedCard } from "@/components/ui/animated-card";
import { GlowingButton } from "@/components/ui/glowing-button";
import { Button } from "@/components/ui/button";
import { FloatingElements } from "@/components/ui/floating-elements";
import { AnimatedCode } from "@/components/ui/animated-code";
import { ParticleEffects, GeometricShapes } from "@/components/ui/particle-effects";
import { AIBrainVisual } from "@/components/ui/ai-brain-visual";
import { Sparkles, Zap, Code, Users } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [aiDemoResult, setAiDemoResult] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleAiDemo = async () => {
    setIsGenerating(true);
    // Simulate AI generation with a delay
    setTimeout(() => {
      const insights = [
        "AI Insight: Integrate optimized LLMs into your CRM to automate customer interactions and increase satisfaction by up to 35%.",
        "AI Insight: Implement intelligent data processing to reduce manual workflows by 60% and boost operational efficiency.",
        "AI Insight: Deploy custom AI models to predict customer behavior patterns and increase conversion rates by 28%.",
        "AI Insight: Automate report generation with AI-powered analytics to save 15+ hours weekly for your team.",
        "AI Insight: Build smart chatbots that handle 80% of customer queries, freeing up human resources for complex tasks."
      ];
      const randomInsight = insights[Math.floor(Math.random() * insights.length)];
      setAiDemoResult(randomInsight);
      setIsGenerating(false);
    }, 2000);
  };

  const services = [
    {
      title: "Bespoke Web & Mobile Apps",
      description: "From intuitive CRMs to dynamic e-commerce platforms and mobile apps, we create scalable solutions that grow with your business and enhance user experiences.",
      icon: <Code className="h-8 w-8" />,
    },
    {
      title: "AI Integration & LLM Optimization",
      description: "Harness the power of AI with seamless integrations, open-source LLM configurations, custom training, and performance optimizations to make your systems smarter and more efficient.",
      icon: <Sparkles className="h-8 w-8" />,
    },
    {
      title: "Custom System Building",
      description: "We help businesses like yours build exactly what you need—end-to-end software ecosystems that solve unique challenges and deliver measurable ROI.",
      icon: <Zap className="h-8 w-8" />,
    },
    {
      title: "Consulting & Support",
      description: "Expert guidance on tech stacks, AI strategies, and ongoing maintenance to keep your digital assets cutting-edge.",
      icon: <Users className="h-8 w-8" />,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] dark:bg-grid-slate-700/25 dark:[mask-image:linear-gradient(0deg,rgba(255,255,255,0.1),rgba(255,255,255,0.5))]" />
        
        {/* Particle Effects */}
        <ParticleEffects />
        
        {/* Geometric Shapes */}
        <GeometricShapes />
        
        {/* Floating Tech Elements */}
        <FloatingElements />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[90vh]">
            {/* Left Column - Text Content */}
            <div className="text-center lg:text-left space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <AnimatedGradientText className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-8 leading-tight">
                  Empower Your Business with Custom Software & AI Solutions
                </AnimatedGradientText>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-lg md:text-xl lg:text-2xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed"
              >
                At Solventus Labs, we're your partners in innovation. We build tailored web apps, mobile solutions, CRMs, and AI systems that streamline operations, boost efficiency, and drive real results for your business.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start items-center"
              >
                <GlowingButton asChild size="lg" className="text-lg px-8 py-6 min-w-[240px]">
                  <Link href="/contact">Schedule a Free Consultation</Link>
                </GlowingButton>
                <Button variant="outline" size="lg" asChild className="text-lg px-8 py-6 border-2 min-w-[200px]">
                  <Link href="/services">Explore Our Services</Link>
                </Button>
              </motion.div>

              {/* Stats Row */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200 dark:border-gray-700"
              >
                <div className="text-center lg:text-left">
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    50+
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Projects Delivered</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    40%
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Avg. Efficiency Boost</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    24/7
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Support Available</div>
                </div>
              </motion.div>
            </div>

            {/* Right Column - Visual Elements */}
            <div className="relative flex items-center justify-center">
              {/* Main AI Brain Visual */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, x: 50 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.3 }}
                className="relative z-10"
              >
                <AIBrainVisual />
              </motion.div>

              {/* Animated Code Panel - Positioned to the side */}
              <motion.div
                initial={{ opacity: 0, x: 100, rotateY: 45 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ duration: 1.2, delay: 0.8 }}
                className="absolute -right-10 top-16 z-20 hidden xl:block"
              >
                <AnimatedCode />
              </motion.div>

              {/* Additional Visual Elements */}
              <motion.div
                className="absolute -left-20 -top-10 w-32 h-32 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
              
              <motion.div
                className="absolute -right-16 -bottom-8 w-40 h-40 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.2, 0.5, 0.2]
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="py-24 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Our Core Services
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Comprehensive solutions designed to transform your business through cutting-edge technology and AI innovation.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="group"
              >
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700 h-full">
                  <div className="flex items-center mb-6">
                    <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl text-white group-hover:scale-110 transition-transform duration-300">
                      {service.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white ml-4">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Demo Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Experience Our AI Expertise Firsthand
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              See how our AI solutions can generate actionable insights for your business
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-2xl border border-gray-200 dark:border-gray-700"
          >
            <GlowingButton
              onClick={handleAiDemo}
              disabled={isGenerating}
              size="lg"
              className="text-lg px-8 py-6 mb-8"
              glowColor="purple"
            >
              {isGenerating ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
                  />
                  Generating Insight...
                </>
              ) : (
                "Generate a Custom Business Insight"
              )}
            </GlowingButton>

            {aiDemoResult && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl p-6 border border-blue-200 dark:border-blue-800"
              >
                <p className="text-lg text-gray-800 dark:text-gray-200 font-medium">
                  {aiDemoResult}
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Let's discuss how our custom software solutions and AI integrations can drive growth and efficiency for your organization.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <GlowingButton asChild size="lg" className="text-lg px-8 py-6">
                <Link href="/contact">Start Your Project Today</Link>
              </GlowingButton>
              <Button variant="outline" size="lg" asChild className="text-lg px-8 py-6 border-2 border-white text-white hover:bg-white hover:text-gray-900 bg-transparent">
                <Link href="/services" className="text-white hover:text-gray-900">View Case Studies</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

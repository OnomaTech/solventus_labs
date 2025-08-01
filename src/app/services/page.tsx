"use client";

import { motion } from "framer-motion";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { Button } from "@/components/ui/button";
import { ServicesVisualization } from "@/components/ui/services-visualization";
import { TechStackOrbits } from "@/components/ui/tech-stack-orbits";
import { ParticleEffects, GeometricShapes } from "@/components/ui/particle-effects";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { 
  Code2, 
  Brain, 
  Cog, 
  TrendingUp, 
  ShoppingCart, 
  Truck,
  Zap,
  Database,
  Globe,
  Smartphone
} from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      id: "web-mobile",
      title: "Web & Mobile Development",
      icon: <Code2 className="h-6 w-6" />,
      content: "We specialize in building robust, user-friendly web and mobile applications. Whether it's a custom CRM to manage customer relationships or a mobile app for on-the-go access, our solutions are designed for scalability, security, and seamless performance. Technologies: Next.js, React Native, and more.",
    },
    {
      id: "ai-integration",
      title: "AI Integration & Optimization",
      icon: <Brain className="h-6 w-6" />,
      content: "Unlock AI's potential with our services: Integrate open-source LLMs into your existing systems, configure and train models for specific use cases, and optimize for speed and accuracy. Ideal for automating workflows, enhancing data analysis, or creating intelligent chatbots.",
    },
    {
      id: "custom-systems",
      title: "Custom System Building & Consulting",
      icon: <Cog className="h-6 w-6" />,
      content: "From initial concept to deployment, we craft bespoke systems that address your pain points. Plus, ongoing consulting to refine AI strategies, migrate to modern stacks, and ensure long-term success.",
    },
  ];

  const caseStudies = [
    {
      title: "Retail CRM Transformation",
      description: "For a mid-sized retailer, we developed a custom CRM with AI-powered analytics, reducing operational time by 40% and improving inventory management.",
      impact: "40% reduction in ops time",
      icon: <ShoppingCart className="h-8 w-8" />,
      technologies: ["Next.js", "Supabase", "AI Analytics"],
    },
    {
      title: "SaaS LLM Integration",
      description: "Integrated optimized LLMs into a client's SaaS platform, boosting user engagement by 25% through personalized recommendations.",
      impact: "25% increase in engagement",
      icon: <TrendingUp className="h-8 w-8" />,
      technologies: ["LLM API", "React", "Python"],
    },
    {
      title: "Mobile App for Logistics",
      description: "Built a mobile app with real-time AI tracking, cutting delivery delays by 30% for a logistics firm.",
      impact: "30% reduction in delays",
      icon: <Truck className="h-8 w-8" />,
      technologies: ["React Native", "AI Tracking", "Real-time API"],
    },
  ];

  const techStack = [
    {
      category: "Frontend",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      icon: <Globe className="h-6 w-6" />,
    },
    {
      category: "Backend",
      technologies: ["Node.js", "Supabase", "Python", "PostgreSQL"],
      icon: <Database className="h-6 w-6" />,
    },
    {
      category: "Mobile",
      technologies: ["React Native", "Expo", "Flutter", "iOS/Android"],
      icon: <Smartphone className="h-6 w-6" />,
    },
    {
      category: "AI & ML",
      technologies: ["LLM Training", "Grok", "Open-source models", "TensorFlow"],
      icon: <Brain className="h-6 w-6" />,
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
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[90vh]">
            {/* Left Column - Text Content */}
            <div className="text-center lg:text-left space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <AnimatedGradientText className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-8 leading-tight">
                  Our Comprehensive Services
                </AnimatedGradientText>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-lg md:text-xl lg:text-2xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed"
              >
                Tailored solutions to elevate your business. We combine expert web development with advanced AI to deliver systems that work smarter.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start items-center"
              >
                <Button asChild size="lg" className="text-lg px-8 py-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 min-w-[200px]">
                  <Link href="/contact">Start Your Project</Link>
                </Button>
                <Button variant="outline" size="lg" asChild className="text-lg px-8 py-6 border-2 min-w-[180px]">
                  <Link href="/#services">View Examples</Link>
                </Button>
              </motion.div>

              {/* Service Stats */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-gray-200 dark:border-gray-700"
              >
                <div className="text-center lg:text-left">
                  <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    4+
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Core Services</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    15+
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Technologies</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    99%
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Success Rate</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    24h
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Response Time</div>
                </div>
              </motion.div>
            </div>

            {/* Right Column - Visual Elements */}
            <div className="relative flex items-center justify-center">
              {/* Main Services Visualization */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, x: 50 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.3 }}
                className="relative z-10"
              >
                <ServicesVisualization />
              </motion.div>

              {/* Tech Stack Orbits - Positioned to the side */}
              <motion.div
                initial={{ opacity: 0, x: 100, scale: 0.7 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 1.2, delay: 0.8 }}
                className="absolute -right-20 -top-10 z-20 hidden xl:block"
              >
                <TechStackOrbits />
              </motion.div>

              {/* Background Glow Effects */}
              <motion.div
                className="absolute -left-32 -top-16 w-40 h-40 bg-gradient-to-r from-blue-400/30 to-purple-400/30 rounded-full blur-3xl"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.7, 0.3]
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              />
              
              <motion.div
                className="absolute -right-24 -bottom-12 w-48 h-48 bg-gradient-to-r from-purple-400/25 to-pink-400/25 rounded-full blur-3xl"
                animate={{
                  scale: [1, 1.4, 1],
                  opacity: [0.2, 0.6, 0.2]
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              />

              <motion.div
                className="absolute left-16 bottom-20 w-32 h-32 bg-gradient-to-r from-teal-400/20 to-green-400/20 rounded-full blur-3xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.4, 0.8, 0.4]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Services - Accordions */}
      <section className="py-24 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Detailed Service Offerings
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Explore our comprehensive range of services designed to transform your business.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Accordion type="single" collapsible className="space-y-4">
              {services.map((service, index) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <AccordionItem 
                    value={service.id}
                    className="border border-gray-200 dark:border-gray-700 rounded-xl px-6 py-2 bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-300"
                  >
                    <AccordionTrigger className="text-left text-lg font-semibold text-gray-900 dark:text-white hover:no-underline">
                      <div className="flex items-center space-x-4">
                        <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg text-white">
                          {service.icon}
                        </div>
                        <span>{service.title}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600 dark:text-gray-300 leading-relaxed pt-4">
                      {service.content}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Success Stories
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Real results from our custom solutions. See how we've helped businesses transform their operations and achieve measurable growth.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="group"
              >
                <Card className="h-full bg-white dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 hover:border-blue-500/50 dark:hover:border-blue-400/50 transition-all duration-300 hover:shadow-2xl">
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl text-white group-hover:scale-110 transition-transform duration-300">
                        {study.icon}
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-3 py-1 rounded-full">
                          {study.impact}
                        </div>
                      </div>
                    </div>
                    <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                      {study.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                      {study.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {study.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Expertise Section */}
      <section className="py-24 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Our Cutting-Edge Toolkit
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              We leverage the latest technologies and frameworks to deliver exceptional results for our clients.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {techStack.map((category, index) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="group"
              >
                <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 hover:border-blue-500/30 dark:hover:border-blue-400/30 transition-all duration-300 h-full hover:shadow-lg">
                  <div className="flex items-center mb-4">
                    <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl text-white group-hover:scale-110 transition-transform duration-300 mr-3">
                      {category.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {category.category}
                    </h3>
                  </div>
                  <div className="space-y-2">
                    {category.technologies.map((tech) => (
                      <div
                        key={tech}
                        className="flex items-center text-gray-600 dark:text-gray-300"
                      >
                        <Zap className="h-3 w-3 text-blue-500 mr-2" />
                        <span className="text-sm">{tech}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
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
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Let's discuss how our expertise can help transform your business with custom solutions tailored to your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button asChild size="lg" className="text-lg px-8 py-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                <Link href="/contact">Get Started Today</Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="text-lg px-8 py-6 border-2 border-white text-white hover:bg-white hover:text-gray-900">
                <Link href="/">Back to Home</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

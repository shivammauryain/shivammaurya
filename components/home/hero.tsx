'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, Users, CheckCircle } from 'lucide-react';
import { motion, useMotionValue, useTransform, animate, LazyMotion, domAnimation, m } from 'framer-motion';
import { useEffect } from 'react';

export function Hero() {
  const count = useMotionValue(50);
  const rounded = useTransform(count, Math.round);

  useEffect(() => {
    const animation = animate(count, 99, {
      duration: 2,
      delay: 1.2,
      ease: "easeOut"
    });

    return animation.stop;
  }, [count]);
  
  return (
    <LazyMotion features={domAnimation} strict>
    <section className="relative pt-28 pb-12 md:pt-32 md:pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              I Build High-Converting
              <span className="text-accent"> Web Experiences</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Building full-stack applications using Next.js, React, and Node.js,
              I help founders and businesses ship fast, scale efficiently, and convert visitors into customers.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-8">
              <Button variant="primary" size="lg" href="https://calendly.com/shivammaurya011/1-to-1-meeting" external>
                Book a Call
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button variant="outline" size="lg" href="#contact">
                Email Me
              </Button>
            </div>
          </m.div>

          {/* Right Stats Section */}
          <m.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative flex items-center justify-center min-h-[400px]"
          >
            <div className="relative w-full max-w-md">
              {/* Center Circle - Success Rate with multiple rings */}
              <m.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3, type: "spring" }}
                className="relative mx-auto w-56 h-56 md:w-64 md:h-64"
              >
                {/* Multiple full circles - innermost to outer */}
                <svg className="w-full h-full absolute inset-0">
                  {/* Innermost circle */}
                  <m.circle
                    cx="50%"
                    cy="50%"
                    r="32%"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-accent"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    strokeDasharray="none"
                  />
                  
                  {/* Second circle */}
                  <m.circle
                    cx="50%"
                    cy="50%"
                    r="38%"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-accent opacity-70"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.7 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    strokeDasharray="none"
                  />
                  
                  {/* Third circle */}
                  <m.circle
                    cx="50%"
                    cy="50%"
                    r="44%"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-accent opacity-50"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.5 }}
                    transition={{ duration: 0.5, delay: 0.7 }}
                    strokeDasharray="none"
                  />
                  
                  {/* Outermost circle */}
                  <m.circle
                    cx="50%"
                    cy="50%"
                    r="50%"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    className="text-accent opacity-30"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.3 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                    strokeDasharray="none"
                  />
                </svg>
                
                {/* Center content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <m.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.9 }}
                    className="text-center"
                  >
                    <div className="text-4xl md:text-5xl font-bold text-accent mb-1">
                      <m.span>{rounded}</m.span>%
                    </div>
                    <div className="text-xs md:text-sm font-medium text-muted-foreground">
                      Success Rate
                    </div>
                  </m.div>
                </div>
              </m.div>

              {/* Happy Clients - Top Left */}
              <m.div
                initial={{ opacity: 0, x: -50, y: -50 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="absolute -top-6 -left-8 md:-top-20 md:left-0"
              >
                <m.div
                  animate={{ 
                    y: [0, -10, 0],
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="bg-background border-2 border-accent/30 rounded-2xl p-4 md:p-5 shadow-lg hover:shadow-xl transition-shadow backdrop-blur-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-accent/10 rounded-lg">
                      <Users className="w-5 h-5 md:w-6 md:h-6 text-accent" />
                    </div>
                    <div>
                      <div className="text-2xl md:text-3xl font-bold">20+</div>
                      <div className="text-xs md:text-sm text-muted-foreground whitespace-nowrap">
                        Happy Clients
                      </div>
                    </div>
                  </div>
                </m.div>
              </m.div>

              {/* Projects Delivered - Bottom Right */}
              <m.div
                initial={{ opacity: 0, x: 50, y: 50 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="absolute bottom-0 -right-12 md:-bottom-12 md:-right-18"
              >
                <m.div
                  animate={{ 
                    y: [0, 10, 0],
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1.5
                  }}
                  className="bg-background border-2 border-accent/30 rounded-2xl p-4 md:p-5 shadow-lg hover:shadow-xl transition-shadow backdrop-blur-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-accent/10 rounded-lg">
                      <CheckCircle className="w-5 h-5 md:w-6 md:h-6 text-accent" />
                    </div>
                    <div>
                      <div className="text-2xl md:text-3xl font-bold">35+</div>
                      <div className="text-xs md:text-sm text-muted-foreground whitespace-nowrap">
                        Projects Delivered
                      </div>
                    </div>
                  </div>
                </m.div>
              </m.div>
            </div>
          </m.div>
        </div>
      </div>
    </section>
    </LazyMotion>
  );
}

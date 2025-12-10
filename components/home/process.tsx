'use client';

import { Section, SectionHeader } from '@/components/ui/section';
import { motion } from 'framer-motion';
import steps from '@/data/process';


export function Process() {
  return (
    <Section id="process" className="bg-muted/30">
      <SectionHeader
        title="How We'll Work Together"
        subtitle="A proven process that ensures quality, transparency, and timely delivery."
      />
      
      <div className="max-w-5xl mx-auto">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isEven = index % 2 === 0;
          
          return (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pb-16 last:pb-0"
            >
              {/* Vertical timeline connector */}
              {index !== steps.length - 1 && (
                <div className="absolute left-1/2 top-16 bottom-0 w-0.5 bg-linear-to-b from-accent to-accent/20 -translate-x-1/2 z-0" />
              )}
              
              <div className={`flex items-start gap-8 ${isEven ? 'flex-row' : 'flex-row-reverse'}`}>
                {/* Content - Left or Right */}
                <div className={`flex-1 ${isEven ? 'text-right' : 'text-left'}`}>
                  <div className={`flex items-center gap-3 mb-3 ${isEven ? 'justify-end' : 'justify-start'}`}>
                    {!isEven && (
                      <div className="p-2.5 bg-accent/10 rounded-lg hover:bg-accent/20 transition-colors">
                        <Icon className="w-5 h-5 text-accent" />
                      </div>
                    )}
                    <h3 className="text-xl font-semibold">{step.title}</h3>
                    {isEven && (
                      <div className="p-2.5 bg-accent/10 rounded-lg hover:bg-accent/20 transition-colors">
                        <Icon className="w-5 h-5 text-accent" />
                      </div>
                    )}
                  </div>
                  <p className={`text-muted-foreground leading-relaxed max-w-md ${isEven ? 'ml-auto' : 'mr-auto'}`}>
                    {step.description}
                  </p>
                </div>
                
                {/* Step number - Center */}
                <div className="relative shrink-0 z-10">
                  <div className="flex items-center justify-center w-14 h-14 rounded-full bg-accent text-background font-bold text-xl shadow-lg shadow-accent/20">
                    {index + 1}
                  </div>
                </div>
                
                {/* Empty space for balance */}
                <div className="flex-1" />
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}

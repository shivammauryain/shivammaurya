'use client';

import { Section, SectionHeader } from '@/components/ui/section';
import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import testimonials from '@/data/testimonials';

export function Testimonials() {
  return (
    <Section id="testimonials">
      <SectionHeader
        title="What Clients Say"
        subtitle="Don't just take my word for it here's what people I've worked with have to say."
      />
      
      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card hover className="h-full relative overflow-hidden">
              {/* Background quote icon */}
              <div className="absolute top-4 right-4 opacity-5">
                <Quote className="w-24 h-24" />
              </div>
              
              {/* Quote icon badge */}
              <div className="inline-flex p-2.5 bg-accent/10 rounded-lg mb-4 relative z-10">
                <Quote className="w-5 h-5 text-accent" />
              </div>
              
              <p className="text-foreground mb-6 leading-relaxed relative z-10">
                {testimonial.quote}
              </p>
              
              <div className="flex items-center gap-3 pt-4 border-t border-border mt-auto">
                <div className="w-11 h-11 rounded-full bg-linear-to-br from-accent to-accent/60 flex items-center justify-center text-white font-bold text-base shadow-md shrink-0">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-sm">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                  <p className="text-xs text-accent font-medium">{testimonial.company}</p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

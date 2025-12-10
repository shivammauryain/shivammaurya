'use client';

import { Section, SectionHeader } from '@/components/ui/section';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import faqs from '@/data/faqs';


export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Section id="faq" className="bg-muted/30">
      <SectionHeader
        title="Frequently Asked Questions"
        subtitle="Got questions? I've got answers."
      />
      
      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full bg-background border border-border rounded-lg p-6 text-left hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-semibold text-lg pr-8">{faq.question}</h3>
                  <ChevronDown
                    className={`w-5 h-5 text-accent shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </div>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="mt-4 text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}

'use client';

import { Section, SectionHeader } from '@/components/ui/section';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import industries from '@/data/industries';

export function Industries() {
  return (
    <Section id="industries">
      <SectionHeader
        title="Industries I Work With"
        subtitle="From healthcare to ecommerce, I build solutions tailored to your industry's unique needs."
      />
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {industries.map((industry, index) => {
          const Icon = industry.icon;
          return (
            <motion.div
              key={industry.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <Card hover className="h-full">
                <div className="mb-4 p-3 bg-accent/10 rounded-lg inline-block">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{industry.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{industry.description}</p>
                <Badge variant="accent" className="text-xs">{industry.tag}</Badge>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}

'use client';

import { Section, SectionHeader } from '@/components/ui/section';
import { motion } from 'framer-motion';
import { Code2, Server, Rocket, Sparkles, TrendingUp, Wrench } from 'lucide-react';
import techStack from '@/data/tech-stack';

const categoryIcons = {
  frontend: Code2,
  backend: Server,
  deployment: Rocket,
  ai: Sparkles,
  marketing: TrendingUp,
  other: Wrench,
};

const categoryLabels = {
  frontend: 'Frontend',
  backend: 'Backend',
  deployment: 'Deployment & DevOps',
  ai: 'AI & Machine Learning',
  marketing: 'Digital Marketing',
  other: 'Tools & APIs',
};

export function TechStack() {
  return (
    <Section id="tech">
      <SectionHeader
        title="Tech I Work With"
        subtitle="Modern, proven technologies to build fast, scalable, and maintainable applications."
      />
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
        {Object.entries(techStack).map(([category, technologies], catIndex) => {
          const Icon = categoryIcons[category as keyof typeof categoryIcons];
          const label = categoryLabels[category as keyof typeof categoryLabels];
          
          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              className="group"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2.5 bg-accent/10 rounded-xl group-hover:bg-accent/20 transition-colors">
                  <Icon className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-lg font-semibold">{label}</h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {technologies.map((tech, index) => (
                  <motion.div
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: catIndex * 0.1 + index * 0.05 }}
                  >
                    <span className="inline-block px-3 py-1.5 text-sm font-medium bg-muted/50 hover:bg-muted transition-colors rounded-lg">
                      {tech}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}

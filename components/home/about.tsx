'use client';

import { Section, SectionHeader } from '@/components/ui/section';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Download, Linkedin } from 'lucide-react';
import { motion } from 'framer-motion';

const highlights = [
  '3+ years of full-stack experience',
  'Worked with startups & agencies',
  'Strong focus on conversion & UX',
  'Business-outcome driven development',
  'Proficient in modern tech stack & AI integration',
];

export function About() {
  return (
    <Section id="about" className="bg-muted/30">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <SectionHeader
            title="About Me"
            subtitle=""
            centered={false}
          />
          
          <div className="space-y-4 text-muted-foreground">
            <p>
              Hi, I'm <span className="font-semibold text-foreground">Shivam Maurya</span>, a full-stack engineer with 3 years of experience 
              building web applications that drive real business results.
            </p>
            
            <p>
              I've worked with startups, digital agencies, and product teams to ship fast, scale efficiently, 
              and create experiences that convert visitors into customers. My approach combines technical expertise 
              with a deep understanding of business goals and user experience.
            </p>
            
            <p>
              Whether you need a high-converting landing page, a full-stack web app, or an MVP to validate your idea, 
              I bring the skills and experience to turn your vision into reality.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4 mt-8">
            <Button variant="outline" href="#" external>
              <Download className="mr-2 w-4 h-4" />
              Download CV
            </Button>
            <Button variant="ghost" href="https://linkedin.com/in/shivammauryain" external>
              <Linkedin className="mr-2 w-4 h-4" />
              Connect on LinkedIn
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card>
            <h3 className="text-xl font-semibold mb-6">Key Highlights</h3>
            <ul className="space-y-4">
              {highlights.map((highlight, index) => (
                <motion.li
                  key={highlight}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{highlight}</span>
                </motion.li>
              ))}
            </ul>
          </Card>
        </motion.div>
      </div>
    </Section>
  );
}

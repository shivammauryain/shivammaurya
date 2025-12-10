'use client';

import { Section, SectionHeader } from '@/components/ui/section';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import projects from '@/data/projects';

export function Projects() {
  return (
    <Section id="projects" className="bg-muted/30">
      <SectionHeader
        title="Featured Projects"
        subtitle="Real-world solutions delivering measurable business results."
      />
      
      <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card hover className="h-full flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold mb-1">{project.name}</h3>
                  <p className="text-sm text-muted-foreground">{project.type}</p>
                </div>
                <Button variant="ghost" size="sm" href={project.link}>
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
              
              <p className="text-muted-foreground mb-4">{project.description}</p>
              
              <div className="mb-4">
                <p className="text-sm font-medium mb-2">Role:</p>
                <p className="text-sm text-muted-foreground">{project.role}</p>
              </div>
              
              <div className="mb-4">
                <p className="text-sm font-medium mb-2">Tech Stack:</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <Badge key={tech} variant="default">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div className="mt-auto pt-4 border-t border-border">
                <p className="text-sm font-medium mb-2">Business Impact:</p>
                <p className="text-sm text-accent">{project.outcome}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

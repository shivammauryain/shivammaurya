'use client';

import { Section, SectionHeader } from '@/components/ui/section';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import posts from '@/data/posts';

export function BlogPreview() {
  // Show only first 3 posts
  const latestPosts = posts.slice(0, 3);
  
  return (
    <Section id="blog">
      <SectionHeader
        title="Latest Articles"
        subtitle="Insights on web development, design, and building successful products."
      />
      
      <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-8">
        {latestPosts.map((post, index) => (
          <motion.div
            key={post.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Link href={`/blog/${post.slug}`} aria-label={`Read article: ${post.title}`}>
              <Card hover className="h-full overflow-hidden">
                {post.image && (
                  <div className="w-full h-48 overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      width={400}
                      height={200}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      loading="lazy"
                      unoptimized
                    />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Badge variant="accent">{post.tag}</Badge>
                    <span className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      {post.readTime}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-3">{post.title}</h3>
                  <p className="text-muted-foreground mb-4 line-clamp-3">{post.description}</p>
                  
                  <span className="text-accent font-medium text-sm inline-flex items-center gap-1 group">
                    Read more 
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
      
      <div className="text-center">
        <Button variant="outline" href="/blog">
          View All Articles
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </Section>
  );
}

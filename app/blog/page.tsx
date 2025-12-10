import { Section, SectionHeader } from '@/components/ui/section';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Calendar, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import posts from '@/data/posts';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Articles about web development, Next.js, React, TypeScript, and building successful products.',
  keywords: ['web development blog', 'Next.js tutorials', 'React articles', 'TypeScript guides', 'programming blog'],
  openGraph: {
    title: 'Blog | Shivam Maurya',
    description: 'Articles about web development, Next.js, React, TypeScript, and building successful products.',
    url: 'https://shivammaurya.dev/blog',
    type: 'website',
    images: [
      {
        url: 'https://shivammaurya.dev/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Shivam Maurya Blog',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog | Shivam Maurya',
    description: 'Articles about web development, Next.js, React, TypeScript, and building successful products.',
  },
  alternates: {
    canonical: 'https://shivammaurya.dev/blog',
  },
};

export default function BlogPage() {
  return (
    <Section className="mt-12">
      <SectionHeader
        title="Articles"
        subtitle="Insights on web development, modern frameworks, and building successful digital products."
      />
      
      {/* Featured Post */}
      <Link href={`/blog/${posts[0].slug}`} className="block mb-12" aria-label={`Read featured article: ${posts[0].title}`}>
        <Card hover className="p-8 md:p-10 bg-linear-to-br from-muted/50 to-muted/30">
          <Badge variant="accent" className="mb-4">Featured</Badge>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">{posts[0].title}</h2>
              <p className="text-lg text-muted-foreground mb-6">{posts[0].description}</p>
              <div className="flex items-center gap-6 text-sm text-muted-foreground mb-6">
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {posts[0].date}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {posts[0].readTime}
                </span>
              </div>
              <span className="text-accent font-semibold inline-flex items-center gap-2 group">
                Read article
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
            <div className="hidden md:flex items-center justify-center">
              {posts[0].image ? (
                <div className="w-full h-64 rounded-xl overflow-hidden">
                  <Image
                    src={posts[0].image}
                    alt={posts[0].title}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover"
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                    unoptimized
                  />
                </div>
              ) : (
                <div className="w-full h-64 bg-accent/10 rounded-xl flex items-center justify-center">
                  <Badge variant="accent" className="text-6xl font-bold opacity-20">
                    {posts[0].tag}
                  </Badge>
                </div>
              )}
            </div>
          </div>
        </Card>
      </Link>

      {/* All Posts Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.slice(1).map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`}>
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
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="accent">{post.tag}</Badge>
                  <span className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    {post.readTime}
                  </span>
                </div>
                
                <h3 className="text-xl font-semibold mb-2 line-clamp-2">{post.title}</h3>
                <p className="text-sm text-muted-foreground mb-3 flex items-center gap-2">
                  <Calendar className="w-3 h-3" />
                  {post.date}
                </p>
                <p className="text-muted-foreground mb-4 line-clamp-3">{post.description}</p>
                
                <span className="text-accent font-medium text-sm inline-flex items-center gap-1 group">
                  Read article
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </Section>
  );
}

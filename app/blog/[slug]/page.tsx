// app/blog/[slug]/page.tsx
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, Calendar, ArrowLeft, Share2 } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import posts from '@/data/posts';
import type { Metadata } from 'next';
import { BreadcrumbSchema } from '@/app/breadcrumb-schema';

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  
  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  const url = `https://shivammaurya.dev/blog/${post.slug}`;

  return {
    title: post.title,
    description: post.description,
    keywords: [post.tag, 'web development', 'programming', 'tutorial', 'Next.js', 'React'],
    authors: [{ name: post.author, url: 'https://shivammaurya.dev' }],
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: new Date(post.date).toISOString(),
      authors: [post.author],
      url: url,
      images: post.image ? [
        {
          url: post.image,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ] : [],
      siteName: 'Shivam Maurya Portfolio',
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      creator: '@shivammauryain',
      images: post.image ? [post.image] : [],
    },
    alternates: {
      canonical: url,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Prepare structured data for Article
  const articleStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: post.image,
    datePublished: new Date(post.date).toISOString(),
    dateModified: new Date(post.date).toISOString(),
    author: {
      '@type': 'Person',
      name: post.author,
      url: 'https://shivammaurya.dev',
    },
    publisher: {
      '@type': 'Person',
      name: 'Shivam Maurya',
      url: 'https://shivammaurya.dev',
    },
    articleSection: post.tag,
    keywords: [post.tag, 'web development', 'programming', 'tutorial'],
    url: `https://shivammaurya.dev/blog/${post.slug}`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://shivammaurya.dev/blog/${post.slug}`,
    },
  };

  return (
    <div className="min-h-screen">
      {/* Breadcrumb Schema */}
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://shivammaurya.dev' },
          { name: 'Blog', url: 'https://shivammaurya.dev/blog' },
          { name: post.title, url: `https://shivammaurya.dev/blog/${post.slug}` },
        ]}
      />

      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleStructuredData),
        }}
      />

      {/* Header */}
      <div className="border-b border-border bg-muted/30 pt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className='flex items-center justify-between'>
            <Link href="/blog" aria-label="Back to all articles">
              <Button variant="ghost" size="sm" className="mb-8">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to articles
              </Button>
            </Link>

            <Badge variant="accent" className="mb-4">
              {post.tag}
            </Badge>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            {post.title}
          </h1>
          <p className="text-xl text-muted-foreground mb-6">
            {post.description}
          </p>

          <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold">
                {post.author.charAt(0)}
              </div>
              <div>
                <p className="font-medium text-foreground">{post.author}</p>
                <p className="text-xs">Full-stack Engineer</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {post.date}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </span>
            </div>
          </div>

          {/* Featured Image */}
          {post.image && (
            <div className="mt-8 rounded-xl overflow-hidden border border-border">
              <Image
                src={post.image}
                alt={post.title}
                width={1200}
                height={600}
                className="w-full h-auto object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 1200px"
                unoptimized
              />
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-[1fr_300px] gap-12">
          {/* Main Content */}
          <article className="prose prose-lg prose-neutral dark:prose-invert max-w-none overflow-hidden">
            <div className="wrap-break-word [word-break:break-word] hyphens-auto">
            {post.content.split('\n').map((paragraph, index) => {
            if (paragraph.trim().startsWith('# ')) {
              return (
                <h1 key={index} className="text-4xl font-bold mt-8 mb-4">
                  {paragraph.replace('# ', '')}
                </h1>
              );
            }
            if (paragraph.trim().startsWith('## ')) {
              return (
                <h2 key={index} id={paragraph.replace('## ', '').trim().toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '')} className="text-3xl font-bold mt-8 mb-4 scroll-mt-24">
                  {paragraph.replace('## ', '')}
                </h2>
              );
            }
            if (paragraph.trim().startsWith('### ')) {
              return (
                <h3 key={index} className="text-2xl font-semibold mt-6 mb-3">
                  {paragraph.replace('### ', '')}
                </h3>
              );
            }
            if (paragraph.trim().startsWith('**') && paragraph.trim().endsWith('**')) {
              return (
                <p key={index} className="font-semibold text-lg mt-4 mb-2">
                  {paragraph.replace(/\*\*/g, '')}
                </p>
              );
            }
            if (paragraph.trim().startsWith('```')) {
              const nextLines: string[] = [];
              let i = index + 1;
              while (i < post.content.split('\n').length && !post.content.split('\n')[i].trim().startsWith('```')) {
                nextLines.push(post.content.split('\n')[i]);
                i++;
              }
              return (
                <pre key={index} className="bg-muted p-4 rounded-lg overflow-x-auto my-4">
                  <code className="break-all">{nextLines.join('\n')}</code>
                </pre>
              );
            }
            if (paragraph.trim().startsWith('- ') || paragraph.trim().startsWith('* ')) {
              return (
                <li key={index} className="ml-6 mb-2">
                  {paragraph.replace(/^[*-]\s/, '')}
                </li>
              );
            }
            if (paragraph.trim().match(/^[\d]+\./)) {
              return (
                <li key={index} className="ml-6 mb-2 list-decimal">
                  {paragraph.replace(/^\d+\.\s/, '')}
                </li>
              );
            }
            if (paragraph.trim().startsWith('✅') || paragraph.trim().startsWith('❌')) {
              return (
                <p key={index} className="mb-2">
                  {paragraph}
                </p>
              );
            }
            if (paragraph.trim()) {
              return (
                <p key={index} className="mb-4 leading-relaxed">
                  {paragraph}
                </p>
              );
            }
            return null;
          })}
            </div>
          
          {/* Share Section */}
          <div className="mt-12 pt-8 border-t border-border">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold mb-2">Found this helpful?</h3>
                <p className="text-muted-foreground">Share it with others who might benefit</p>
              </div>
              <Button variant="outline">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>

          {/* Author CTA */}
          <div className="mt-12 p-8 bg-muted/30 rounded-2xl border border-border">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-full bg-linear-to-br from-accent to-accent/60 flex items-center justify-center text-white font-bold text-2xl shrink-0">
                S
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2">Written by {post.author}</h3>
                <p className="text-muted-foreground mb-4">
                  Full-stack engineer helping startups build high-converting web applications. 
                  Specializing in Next.js, React, and Node.js.
                </p>
                <div className="flex gap-3">
                  <Button variant="primary" size="sm" href="/#contact">
                    Work with me
                  </Button>
                  <Button variant="outline" size="sm" href="https://www.linkedin.com/in/shivammauryain/" external>
                    Connect on LinkedIn
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Related Articles */}
          <div className="mt-12">
            <h3 className="text-2xl font-bold mb-6">More Articles</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {posts
                .filter((p) => p.slug !== post.slug)
                .slice(0, 2)
                .map((relatedPost) => (
                  <Link key={relatedPost.slug} href={`/blog/${relatedPost.slug}`}>
                    <div className="p-6 border border-border rounded-xl hover:border-accent transition-colors">
                      <Badge variant="accent" className="mb-3">
                        {relatedPost.tag}
                      </Badge>
                      <h4 className="text-lg font-semibold mb-2">{relatedPost.title}</h4>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {relatedPost.description}
                      </p>
                      <span className="text-accent text-sm font-medium inline-flex items-center gap-1">
                        Read article
                        <ArrowLeft className="w-4 h-4 rotate-180" />
                      </span>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </article>

        {/* Sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-6">
            {/* Table of Contents */}
            <div className="p-6 border border-border rounded-xl bg-muted/30">
              <h3 className="text-lg font-semibold mb-4">On this page</h3>
              <div className="space-y-2 text-sm">
                {post.content
                  .split('\n')
                  .filter((line) => line.trim().startsWith('## '))
                  .slice(0, 6)
                  .map((heading, idx) => {
                    const text = heading.replace('## ', '').trim();
                    const id = text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
                    return (
                      <a
                        key={idx}
                        href={`#${id}`}
                        className="block text-muted-foreground hover:text-accent transition-colors py-1"
                      >
                        {text}
                      </a>
                    );
                  })}
              </div>
            </div>

            {/* Related Posts */}
            <div className="p-6 border border-border rounded-xl bg-muted/30">
              <h3 className="text-lg font-semibold mb-4">Related Articles</h3>
              <div className="space-y-4">
                {(() => {
                  const relatedPosts = posts.filter((p) => p.tag === post.tag && p.slug !== post.slug);
                  const displayPosts = relatedPosts.length > 0 
                    ? relatedPosts.slice(0, 3)
                    : posts.filter((p) => p.slug !== post.slug).slice(0, 3);
                  
                  return displayPosts.map((relatedPost) => (
                    <Link key={relatedPost.slug} href={`/blog/${relatedPost.slug}`}>
                      <div className="group">
                        {relatedPost.image && (
                          <div className="w-full h-24 rounded-lg overflow-hidden mb-2">
                            <Image
                              src={relatedPost.image}
                              alt={relatedPost.title}
                              width={300}
                              height={100}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              unoptimized
                            />
                          </div>
                        )}
                        <h4 className="font-semibold text-sm mb-1 group-hover:text-accent transition-colors line-clamp-2">
                          {relatedPost.title}
                        </h4>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {relatedPost.readTime}
                        </p>
                      </div>
                    </Link>
                  ));
                })()}
              </div>
            </div>

            {/* CTA Card */}
            <div className="p-6 border border-accent/50 rounded-xl bg-linear-to-br from-accent/5 to-accent/10">
              <h3 className="text-lg font-semibold mb-2">Need Help?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Let's discuss your project and build something amazing together.
              </p>
              <Button variant="primary" size="sm" href="/#contact" className="w-full">
                Get in Touch
              </Button>
            </div>
          </div>
        </aside>
        </div>
      </div>
    </div>
  );
}

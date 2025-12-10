import dynamic from 'next/dynamic';

const Hero = dynamic(() => import("@/components/home/hero").then(mod => ({ default: mod.Hero })), {
  loading: () => null,
});
const Services = dynamic(() => import("@/components/home/services").then(mod => ({ default: mod.Services })));
const Industries = dynamic(() => import("@/components/home/industries").then(mod => ({ default: mod.Industries })));
const Projects = dynamic(() => import("@/components/home/projects").then(mod => ({ default: mod.Projects })));
const TechStack = dynamic(() => import("@/components/home/tech-stack").then(mod => ({ default: mod.TechStack })));
const Process = dynamic(() => import("@/components/home/process").then(mod => ({ default: mod.Process })));
const Testimonials = dynamic(() => import("@/components/home/testimonials").then(mod => ({ default: mod.Testimonials })));
const About = dynamic(() => import("@/components/home/about").then(mod => ({ default: mod.About })));
const BlogPreview = dynamic(() => import("@/components/home/blog-preview").then(mod => ({ default: mod.BlogPreview })));
const FAQ = dynamic(() => import("@/components/home/faq").then(mod => ({ default: mod.FAQ })));
const Contact = dynamic(() => import("@/components/home/contact").then(mod => ({ default: mod.Contact })));
import faqs from "@/data/faqs";

export default function Home() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Shivam Maurya",
    "url": "https://shivammaurya.dev",
    "image": "https://shivammaurya.dev/og-image.png",
    "sameAs": [
      "https://www.linkedin.com/in/shivammauryain/",
      "https://github.com/shivammauryain",
      "https://twitter.com/shivammauryain"
    ],
    "jobTitle": "Full-stack Engineer",
    "worksFor": {
      "@type": "Organization",
      "name": "Freelance"
    },
    "description": "Full-stack engineer with 3+ years of experience building high-converting web apps and landing pages using Next.js, React, and Node.js.",
    "knowsAbout": [
      "Next.js",
      "React",
      "Node.js",
      "TypeScript",
      "Web Development",
      "Full-stack Development",
      "SaaS Development"
    ],
    "email": "shivammaurya011@gmail.com"
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <>
      {/* Person Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Hero />
      <Services />
      <About />
      <Industries />
      <Projects />
      <TechStack />
      <Process />
      <Testimonials />
      <BlogPreview />
      <FAQ />
      <Contact />
    </>
  );
}

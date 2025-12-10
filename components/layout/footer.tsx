import Link from 'next/link';
import { Github, Linkedin, Twitter, Facebook, Instagram } from 'lucide-react';

const footerLinks = {
  navigation: [
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'About', href: '#about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '#contact' },
  ],
  social: [
    { icon: Github, href: 'https://github.com/shivammauryain', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/shivammauryain/', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://www.instagram.com/shivammauryain', label: 'Instagram' },
    { icon: Facebook, href: 'https://www.facebook.com/shivammauryain', label: 'Facebook' },
    { icon: Twitter, href: 'https://x.com/shivammauryain', label: 'X (Twitter)' },
  ],
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold mb-4">Shivam Maurya</h3>
            <p className="text-sm text-muted-foreground">
              Full-stack engineer specializing in Next.js, React, and Node.js. 
              I help startups and businesses build scalable web applications that convert visitors into customers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.navigation.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              {footerLinks.social.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg hover:bg-muted transition-colors"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Shivam Maurya. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

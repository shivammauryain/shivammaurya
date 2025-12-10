'use client';

import Link from 'next/link';
import { ThemeToggle } from '@/components/theme/theme-toggle';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#projects', label: 'Projects' },
  { href: '#about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '#contact', label: 'Contact' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled 
          ? 'border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60' 
          : 'bg-transparent'
      }`}
    >
      <nav className={`transition-all duration-300 ${
        scrolled 
          ? 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' 
          : 'max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 mt-4'
      }`}>
        <div className={`flex items-center justify-between transition-all duration-300 ${
          scrolled 
            ? 'h-16' 
            : 'h-20 px-6 rounded-2xl border border-border bg-background/80 backdrop-blur-xl shadow-lg'
        }`}>
          {/* Logo */}
          <Link href="/" className="text-xl font-bold hover:text-accent transition-colors" aria-label="Home - Shivam Maurya">
            Shivam Maurya
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <ThemeToggle />
            <Button 
              variant="primary" 
              size="sm" 
              href="https://calendly.com/shivammaurya011/1-to-1-meeting" 
              external
            >
              Book a Call
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg hover:bg-muted transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 mt-2 rounded-xl border border-border bg-background/95 backdrop-blur-xl px-4">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Button
                variant="primary"
                size="sm"
                href="https://calendly.com/shivammaurya011/1-to-1-meeting"
                external
                className="w-full"
              >
                Book a Call
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

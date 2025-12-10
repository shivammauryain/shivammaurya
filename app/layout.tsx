import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://shivammaurya.dev'),
  title: {
    default: "Shivam Maurya – Full-stack Engineer for Startups",
    template: "%s | Shivam Maurya"
  },
  description: "Full-stack engineer with 3+ years of experience building high-converting web apps and landing pages using Next.js, React, and Node.js. I help startups and businesses ship fast and scale efficiently.",
  keywords: ["full-stack developer", "Next.js developer", "React developer", "Node.js developer", "web development", "freelance developer", "startup developer", "TypeScript", "freelance web developer", "SaaS developer", "API development"],
  authors: [{ name: "Shivam Maurya", url: "https://shivammaurya.dev" }],
  creator: "Shivam Maurya",
  publisher: "Shivam Maurya",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shivammaurya.dev",
    title: "Shivam Maurya – Full-stack Engineer for Startups",
    description: "Full-stack engineer building high-converting web experiences for startups and businesses.",
    siteName: "Shivam Maurya Portfolio",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Shivam Maurya - Full-stack Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shivam Maurya – Full-stack Engineer for Startups",
    description: "Full-stack engineer building high-converting web experiences for startups and businesses.",
    creator: "@shivammauryain",
    images: ["/og-image.svg"],
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://calendly.com" />
        <link rel="dns-prefetch" href="https://calendly.com" />
        <link rel="canonical" href="https://shivammaurya.dev" />
        <meta name="description" content="Full-stack engineer with 3+ years of experience building high-converting web apps and landing pages using Next.js, React, and Node.js. I help startups and businesses ship fast and scale efficiently." />
      </head>
      <body className={`${inter.variable} antialiased`} suppressHydrationWarning>
        <ThemeProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

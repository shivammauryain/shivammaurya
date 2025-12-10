# Shivam Maurya - Portfolio

A modern, premium portfolio website built with **Next.js 16 (App Router)**, **TypeScript**, and **Tailwind CSS v4**, designed to convert visitors into leads.

## Features

- ✨ **Modern & Premium Design** - Clean, minimal UI with subtle animations
- 🌓 **Light/Dark Theme** - Seamless theme switching with `next-themes`
- 📱 **Fully Responsive** - Mobile-first design that works on all devices
- ⚡ **High Performance** - Optimized for speed and SEO
- 🎨 **Smooth Animations** - Enhanced UX with Framer Motion
- 📧 **Contact Form** - Integrated email functionality with Resend
- 📝 **Blog Ready** - Static blog with easy-to-update content
- ♿ **Accessible** - Semantic HTML and ARIA labels throughout

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Theme:** next-themes
- **Email:** Resend
- **Icons:** Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Resend account for email functionality (get your API key from [resend.com](https://resend.com))

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd shivam-maurya
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file and add your Resend API key:
   ```bash
   RESEND_API_KEY=your_resend_api_key_here
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

### Update Personal Information

1. **SEO & Metadata:** Edit `app/layout.tsx` to update title, description, and Open Graph tags
2. **Content:** Update content in individual section components in `components/home/`
3. **Contact Email:** Change recipient email in `app/api/contact/route.ts`
4. **Social Links:** Update links in `components/layout/footer.tsx`
5. **TidyCal Link:** Replace the placeholder link in `components/home/hero.tsx` and `components/layout/header.tsx`

### Add Blog Posts

Edit the `blogPosts` array in `app/blog/page.tsx` to add new articles.

### Theme Colors

Modify CSS variables in `app/globals.css` to change the color scheme.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project to Vercel
3. Add your `RESEND_API_KEY` environment variable
4. Deploy!

### Environment Variables

Make sure to set these in your deployment platform:

- `RESEND_API_KEY` - Your Resend API key for email functionality

## Email Setup

The contact form uses Resend for sending emails. To set it up:

1. Create a free account at [resend.com](https://resend.com)
2. Verify your domain (or use the test domain for development)
3. Get your API key from the dashboard
4. Add it to your `.env.local` file
5. Update the "from" email address in `app/api/contact/route.ts`

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

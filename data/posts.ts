// data/posts.ts
export interface BlogPost {
  title: string;
  description: string;
  content: string;
  tag: string;
  readTime: string;
  slug: string;
  date: string;
  author: string;
  image?: string;
}

const posts: BlogPost[] = [
  {
    title: 'How AI is Transforming Web Development in 2025',
    description: 'Explore how AI tools like ChatGPT, GitHub Copilot, and AI-powered design tools are revolutionizing the way developers build modern web applications.',
    content: `
# How AI is Transforming Web Development in 2025

The landscape of web development has fundamentally changed with the integration of AI tools. As a full-stack developer working with startups, I've witnessed firsthand how these technologies are reshaping our workflows and capabilities.

## The Rise of AI-Assisted Development

AI tools like GitHub Copilot and ChatGPT have become indispensable in modern development workflows. They're not replacing developers—they're amplifying our capabilities and allowing us to focus on solving complex business problems rather than writing boilerplate code.

### Key Areas of Impact

**1. Code Generation and Completion**
AI-powered code completion has evolved beyond simple autocomplete. Tools now understand context, suggest entire functions, and can even refactor code intelligently.

**2. Debugging and Problem-Solving**
AI assistants can analyze error messages, suggest fixes, and explain complex code patterns in plain English, dramatically reducing debugging time.

**3. Design-to-Code Workflows**
AI tools can now convert Figma designs to production-ready code, bridging the gap between design and development.

## Practical Applications in My Work

When building MVPs for startups, I leverage AI to:
- Generate initial project scaffolding and boilerplate
- Create database schemas from plain English descriptions
- Write comprehensive test suites faster
- Generate documentation automatically
- Optimize performance bottlenecks

## The Human Touch Still Matters

While AI accelerates development, the strategic thinking, architecture decisions, and understanding of business goals remain firmly in the developer's domain. AI is a powerful tool, but it requires skilled hands to wield effectively.

## Looking Forward

As we move further into 2025, expect AI integration to deepen. The developers who thrive will be those who learn to work alongside AI, using it to enhance their productivity while maintaining the creative and strategic thinking that makes great software.
    `,
    tag: 'AI & Development',
    readTime: '6 min read',
    slug: 'ai-transforming-web-development-2025',
    date: 'December 8, 2025',
    author: 'Shivam Maurya',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop',
  },
  {
    title: 'Building High-Converting SaaS Landing Pages: A Developer\'s Guide',
    description: 'Learn the technical and design principles behind landing pages that convert visitors into paying customers. Includes Next.js implementation examples.',
    content: `
# Building High-Converting SaaS Landing Pages

A landing page can make or break your SaaS product launch. After building dozens of landing pages for startups, I've identified the key elements that drive conversions.

## The Anatomy of a High-Converting Landing Page

### 1. Above-the-Fold Clarity
Your hero section needs to communicate three things in under 5 seconds:
- What you do
- Who it's for
- Why it matters

**Technical Implementation:**
Use Next.js with server-side rendering for instant load times. Implement critical CSS inlining to eliminate render-blocking resources.

### 2. Social Proof That Actually Works
Generic testimonials don't cut it. Include:
- Specific metrics (e.g., "Increased conversions by 127%")
- Real names and companies
- Photos when possible
- Video testimonials for premium products

### 3. Performance is Conversion
Every 100ms delay in page load decreases conversions by 7%. Optimize ruthlessly:
- Use Next.js Image component for automatic optimization
- Implement lazy loading for below-fold content
- Minimize JavaScript bundles
- Use CDN for static assets

## Technical Stack Recommendations

For maximum performance and SEO:
- **Framework:** Next.js 14+ with App Router
- **Styling:** Tailwind CSS for rapid development
- **Analytics:** Vercel Analytics + PostHog for conversion tracking
- **Forms:** React Hook Form with server actions
- **Hosting:** Vercel for zero-config deployment

## Conversion Optimization Checklist

✅ Load time under 2 seconds
✅ Mobile-responsive design
✅ Clear, singular call-to-action
✅ Trust signals (security badges, customer logos)
✅ FAQ section addressing common objections
✅ Exit-intent popup (use sparingly)

## A/B Testing Strategy

Never launch without a testing plan:
1. Test headline variations first (biggest impact)
2. Test CTA button color and copy
3. Test social proof placement
4. Test pricing presentation

## Conclusion

A high-converting landing page is both art and science. Combine compelling copy with technical excellence, and continuously iterate based on data. The best landing pages are never "done"—they're always evolving.
    `,
    tag: 'Web Development',
    readTime: '8 min read',
    slug: 'high-converting-saas-landing-pages',
    date: 'December 5, 2025',
    author: 'Shivam Maurya',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop',
  },
  {
    title: 'Next.js 15 App Router: Everything You Need to Know',
    description: 'A comprehensive guide to Next.js 15\'s App Router, Server Components, and new features that are changing how we build React applications.',
    content: `
# Next.js 15 App Router: Everything You Need to Know

Next.js 15 represents a paradigm shift in how we build React applications. The App Router introduces powerful new patterns that improve performance, developer experience, and user experience simultaneously.

## Understanding Server Components

Server Components are the biggest change in React since hooks. They allow you to:
- Fetch data directly in components (no useEffect)
- Reduce JavaScript bundle size dramatically
- Access backend resources directly
- Improve initial page load significantly

### When to Use Server Components

Use Server Components (default) when:
- Fetching data from databases or APIs
- Accessing backend resources
- Rendering static content
- Working with sensitive information

Use Client Components when:
- Adding interactivity (onClick, onChange, etc.)
- Using React hooks (useState, useEffect)
- Using browser-only APIs
- Adding event listeners

## File-Based Routing Deep Dive

The App Router uses a file-system based router with powerful conventions:

\`\`\`
app/
  layout.tsx        # Root layout
  page.tsx          # Home page
  blog/
    page.tsx        # /blog
    [slug]/
      page.tsx      # /blog/:slug
  api/
    route.ts        # API endpoint
\`\`\`

## Loading and Error States

Built-in UI states make handling async operations elegant:

\`\`\`tsx
// loading.tsx - Shows during data fetching
export default function Loading() {
  return <Skeleton />;
}

// error.tsx - Handles errors gracefully
'use client';
export default function Error({ error, reset }) {
  return <ErrorComponent error={error} onReset={reset} />;
}
\`\`\`

## Data Fetching Patterns

### Server-Side Fetching
\`\`\`tsx
async function getData() {
  const res = await fetch('https://api.example.com/data', {
    cache: 'no-store' // Dynamic
  });
  return res.json();
}

export default async function Page() {
  const data = await getData();
  return <div>{data.title}</div>;
}
\`\`\`

## Performance Optimization

1. **Streaming:** Use Suspense boundaries to stream content
2. **Partial Prerendering:** Combine static and dynamic rendering
3. **Metadata API:** Built-in SEO optimization
4. **Image Optimization:** Automatic with next/image

## Migration Strategy

Don't migrate everything at once:
1. Start with new pages in App Router
2. Keep existing pages in Pages Router
3. Gradually migrate high-traffic pages
4. Test thoroughly at each step

## Real-World Benefits

In production applications, I've seen:
- 40% reduction in JavaScript bundle size
- 60% faster initial page loads
- Simplified data fetching logic
- Better SEO performance

## Conclusion

The App Router represents the future of Next.js. While there's a learning curve, the benefits in performance, developer experience, and user experience make it worth the investment.
    `,
    tag: 'Next.js',
    readTime: '10 min read',
    slug: 'nextjs-15-app-router-guide',
    date: 'December 1, 2025',
    author: 'Shivam Maurya',
    image: 'https://images.unsplash.com/photo-1618477388954-7852f32655ec?w=800&h=400&fit=crop',
  },
  {
    title: 'From Zero to Production: Deploying Full-Stack Apps in 2025',
    description: 'Modern deployment strategies for full-stack applications. Learn CI/CD, containerization, and cloud platforms that startups actually use.',
    content: `
# From Zero to Production: Deploying Full-Stack Apps in 2025

Deployment shouldn't be an afterthought. Modern deployment practices can make or break your application's success. Here's how I deploy production apps for startups.

## The Modern Deployment Stack

### Frontend: Vercel
For Next.js applications, Vercel offers:
- Zero-config deployments
- Automatic HTTPS
- Global CDN
- Preview deployments for every PR
- Edge functions for dynamic content

**Setup:**
\`\`\`bash
npm install -g vercel
vercel login
vercel --prod
\`\`\`

### Backend: Railway / AWS
- **Railway:** Best for quick MVPs, simple pricing
- **AWS:** Best for scale, more configuration needed

### Database: Supabase / PlanetScale
- **Supabase:** PostgreSQL with real-time subscriptions
- **PlanetScale:** MySQL with instant branching

## CI/CD Pipeline with GitHub Actions

\`\`\`yaml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run build
      - run: npm test
      - uses: vercel/action@v2
\`\`\`

## Environment Variables Management

Never commit secrets:
\`\`\`bash
# .env.local
DATABASE_URL=postgresql://...
NEXT_PUBLIC_API_URL=https://api.example.com
STRIPE_SECRET_KEY=sk_...
\`\`\`

Use platform-specific env management:
- Vercel: Project settings
- Railway: Service variables
- AWS: Parameter Store

## Docker for Consistency

\`\`\`dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
CMD ["npm", "start"]
\`\`\`

## Monitoring and Logging

Essential tools:
- **Vercel Analytics:** Web vitals and performance
- **Sentry:** Error tracking
- **LogRocket:** Session replay
- **Uptime Robot:** Uptime monitoring

## Database Migrations

Use Prisma for type-safe migrations:
\`\`\`bash
npx prisma migrate dev --name init
npx prisma generate
npx prisma migrate deploy # Production
\`\`\`

## Pre-Launch Checklist

✅ Environment variables secured
✅ Database backups automated
✅ Error tracking configured
✅ Performance monitoring active
✅ SSL certificates valid
✅ CDN configured
✅ Rate limiting implemented
✅ CORS configured properly

## Post-Deploy Validation

After every deployment:
1. Smoke test critical flows
2. Check error rates in Sentry
3. Verify performance metrics
4. Test from different geographic regions
5. Confirm database migrations

## Cost Optimization

For early-stage startups:
- Start with generous free tiers
- Use serverless where possible
- Monitor usage actively
- Scale infrastructure with revenue

## Conclusion

Modern deployment is about automation, monitoring, and rapid iteration. Set up your pipeline once, and deployments become a non-issue—allowing you to focus on building features that matter.
    `,
    tag: 'DevOps',
    readTime: '9 min read',
    slug: 'zero-to-production-deployment-2025',
    date: 'November 28, 2025',
    author: 'Shivam Maurya',
    image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&h=400&fit=crop',
  },
  {
    title: 'Mastering TypeScript: Advanced Patterns for Production Apps',
    description: 'Level up your TypeScript skills with advanced patterns, generics, and type utilities that make your code more maintainable and bug-free.',
    content: `
# Mastering TypeScript: Advanced Patterns for Production Apps

TypeScript has become essential for building production applications. Beyond basic typing, advanced patterns can dramatically improve code quality and developer experience.

## Generic Utility Types

### Creating Reusable API Response Types

\`\`\`typescript
type ApiResponse<T> = {
  data: T;
  error: string | null;
  loading: boolean;
};

type User = {
  id: string;
  name: string;
  email: string;
};

const userResponse: ApiResponse<User> = {
  data: { id: '1', name: 'John', email: 'john@example.com' },
  error: null,
  loading: false,
};
\`\`\`

## Discriminated Unions for State Management

\`\`\`typescript
type LoadingState = { status: 'loading' };
type SuccessState<T> = { status: 'success'; data: T };
type ErrorState = { status: 'error'; error: string };

type AsyncState<T> = LoadingState | SuccessState<T> | ErrorState;

function handleState<T>(state: AsyncState<T>) {
  switch (state.status) {
    case 'loading':
      return <Spinner />;
    case 'success':
      return <DataView data={state.data} />;
    case 'error':
      return <Error message={state.error} />;
  }
}
\`\`\`

## Type-Safe Event Handlers

\`\`\`typescript
type EventMap = {
  'user:login': { userId: string; timestamp: number };
  'user:logout': { userId: string };
  'payment:success': { amount: number; currency: string };
};

class EventEmitter {
  on<K extends keyof EventMap>(
    event: K,
    handler: (data: EventMap[K]) => void
  ) {
    // Implementation
  }
}

// Usage - fully type-safe!
emitter.on('user:login', (data) => {
  console.log(data.userId); // TypeScript knows this exists
  console.log(data.timestamp); // And this too
});
\`\`\`

## Branded Types for Type Safety

\`\`\`typescript
type UserId = string & { __brand: 'UserId' };
type ProductId = string & { __brand: 'ProductId' };

function getUser(id: UserId) {
  // Implementation
}

const userId = 'user_123' as UserId;
const productId = 'prod_456' as ProductId;

getUser(userId); // ✅ Works
getUser(productId); // ❌ TypeScript error!
\`\`\`

## Conditional Types

\`\`\`typescript
type IsArray<T> = T extends any[] ? true : false;

type A = IsArray<string[]>; // true
type B = IsArray<string>; // false

// Practical example: Extract promise values
type Awaited<T> = T extends Promise<infer U> ? U : T;

type A = Awaited<Promise<string>>; // string
type B = Awaited<number>; // number
\`\`\`

## Template Literal Types

\`\`\`typescript
type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';
type Route = '/users' | '/products' | '/orders';
type ApiEndpoint = \`\${HttpMethod} \${Route}\`;

// Results in:
// 'GET /users' | 'GET /products' | ... | 'DELETE /orders'

function callApi(endpoint: ApiEndpoint) {
  // Type-safe API calls
}

callApi('GET /users'); // ✅
callApi('GET /invalid'); // ❌ TypeScript error
\`\`\`

## Zod for Runtime Validation

Combine TypeScript with runtime validation:

\`\`\`typescript
import { z } from 'zod';

const UserSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  age: z.number().min(18),
  role: z.enum(['admin', 'user']),
});

type User = z.infer<typeof UserSchema>;

// Runtime validation
const user = UserSchema.parse(data);
\`\`\`

## Best Practices

1. **Prefer types over interfaces** for unions and primitives
2. **Use const assertions** for literal types
3. **Leverage utility types** (Partial, Pick, Omit, etc.)
4. **Enable strict mode** in tsconfig.json
5. **Use type guards** for narrowing types

## Common Pitfalls to Avoid

❌ Any type overuse
❌ Type assertions without validation
❌ Ignoring TypeScript errors
❌ Not updating types when data changes

## Conclusion

Advanced TypeScript patterns transform your codebase from loosely-typed JavaScript to a robust, self-documenting system that catches bugs before they reach production. Invest time in learning these patterns—your future self will thank you.
    `,
    tag: 'TypeScript',
    readTime: '12 min read',
    slug: 'mastering-typescript-advanced-patterns',
    date: 'November 22, 2025',
    author: 'Shivam Maurya',
    image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=400&fit=crop',
  },
  {
    title: 'Building Scalable APIs with Node.js and Express',
    description: 'Learn how to design and build production-ready REST APIs with proper architecture, error handling, authentication, and performance optimization.',
    content: `
# Building Scalable APIs with Node.js and Express

A well-architected API is the backbone of any successful application. Here's how I build APIs that scale from MVP to millions of users.

## Project Structure

\`\`\`
src/
  controllers/    # Route handlers
  services/       # Business logic
  models/         # Database models
  middleware/     # Custom middleware
  utils/          # Helper functions
  routes/         # API routes
  config/         # Configuration
  types/          # TypeScript types
\`\`\`

## Core Architecture Principles

### 1. Separation of Concerns

\`\`\`typescript
// ❌ Bad: Everything in controller
app.post('/users', async (req, res) => {
  const user = await User.create(req.body);
  await sendEmail(user.email);
  res.json(user);
});

// ✅ Good: Layered architecture
// Controller
export async function createUser(req: Request, res: Response) {
  const user = await userService.create(req.body);
  res.json(user);
}

// Service
export async function create(userData: CreateUserDto) {
  const user = await UserModel.create(userData);
  await emailService.sendWelcome(user.email);
  return user;
}
\`\`\`

### 2. Error Handling

\`\`\`typescript
class AppError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public isOperational = true
  ) {
    super(message);
  }
}

// Error handling middleware
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: 'error',
      message: err.message,
    });
  }
  
  // Log unexpected errors
  console.error(err);
  res.status(500).json({
    status: 'error',
    message: 'Something went wrong',
  });
});
\`\`\`

### 3. Request Validation

\`\`\`typescript
import { z } from 'zod';

const createUserSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().min(2),
});

function validateBody(schema: z.ZodSchema) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (err) {
      res.status(400).json({ error: 'Invalid request data' });
    }
  };
}

app.post('/users', validateBody(createUserSchema), createUser);
\`\`\`

## Authentication & Authorization

### JWT Implementation

\`\`\`typescript
import jwt from 'jsonwebtoken';

export function generateToken(userId: string) {
  return jwt.sign({ userId }, process.env.JWT_SECRET!, {
    expiresIn: '7d',
  });
}

export function verifyToken(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' });
  }
}
\`\`\`

## Database Integration with Prisma

\`\`\`typescript
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function findUserById(id: string) {
  return prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      email: true,
      name: true,
      // Don't include password
    },
  });
}
\`\`\`

## Performance Optimization

### 1. Caching with Redis

\`\`\`typescript
import Redis from 'ioredis';

const redis = new Redis(process.env.REDIS_URL);

async function getCachedUser(userId: string) {
  const cached = await redis.get(\`user:\${userId}\`);
  if (cached) return JSON.parse(cached);
  
  const user = await findUserById(userId);
  await redis.setex(\`user:\${userId}\`, 3600, JSON.stringify(user));
  return user;
}
\`\`\`

### 2. Rate Limiting

\`\`\`typescript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per window
});

app.use('/api/', limiter);
\`\`\`

### 3. Database Query Optimization

\`\`\`typescript
// ❌ N+1 query problem
const posts = await prisma.post.findMany();
for (const post of posts) {
  post.author = await prisma.user.findUnique({ where: { id: post.authorId } });
}

// ✅ Use includes
const posts = await prisma.post.findMany({
  include: { author: true },
});
\`\`\`

## API Documentation

Use OpenAPI/Swagger:

\`\`\`typescript
/**
 * @openapi
 * /users:
 *   post:
 *     summary: Create a new user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 */
app.post('/users', createUser);
\`\`\`

## Testing

\`\`\`typescript
import supertest from 'supertest';

describe('POST /users', () => {
  it('creates a new user', async () => {
    const response = await supertest(app)
      .post('/users')
      .send({
        email: 'test@example.com',
        password: 'password123',
        name: 'Test User',
      });
    
    expect(response.status).toBe(201);
    expect(response.body.email).toBe('test@example.com');
  });
});
\`\`\`

## Production Checklist

✅ Environment variables secured
✅ CORS configured properly
✅ Rate limiting enabled
✅ Input validation on all endpoints
✅ Error logging configured (Sentry)
✅ Database connection pooling
✅ Graceful shutdown handling
✅ Health check endpoint
✅ API versioning strategy
✅ Documentation complete

## Conclusion

Building scalable APIs requires attention to architecture, security, performance, and developer experience. Start with these patterns, and you'll have a solid foundation that can grow with your application.
    `,
    tag: 'Backend',
    readTime: '11 min read',
    slug: 'scalable-apis-nodejs-express',
    date: 'November 15, 2025',
    author: 'Shivam Maurya',
    image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=400&fit=crop',
  },
  {
    title: 'React Performance Optimization: Techniques That Actually Work',
    description: 'Practical performance optimization strategies for React applications. Learn about memoization, code splitting, lazy loading, and profiling tools.',
    content: `
# React Performance Optimization: Techniques That Actually Work

Performance isn't just about fast load times—it's about creating smooth, responsive user experiences. Here are proven techniques I use to optimize React applications.

## Understanding React Performance

React is fast by default, but as applications grow, performance can degrade. The key is understanding when and why React re-renders components.

### Common Performance Issues

**1. Unnecessary Re-renders**
Components re-rendering when their props haven't changed is the most common performance issue.

**2. Large Bundle Sizes**
Shipping too much JavaScript impacts initial load time and Time to Interactive (TTI).

**3. Expensive Computations**
Complex calculations running on every render slow down the UI.

## React.memo for Component Memoization

\`\`\`typescript
// ❌ Without memo - re-renders on every parent render
function ExpensiveComponent({ data }) {
  return <div>{data.map(item => <Item key={item.id} {...item} />)}</div>;
}

// ✅ With memo - only re-renders when props change
const ExpensiveComponent = React.memo(({ data }) => {
  return <div>{data.map(item => <Item key={item.id} {...item} />)}</div>;
}, (prevProps, nextProps) => {
  // Custom comparison function
  return prevProps.data === nextProps.data;
});
\`\`\`

## useMemo and useCallback

\`\`\`typescript
function DataTable({ data, filterText }) {
  // ❌ Recreated on every render
  const filteredData = data.filter(item => 
    item.name.includes(filterText)
  );

  // ✅ Only recomputed when dependencies change
  const filteredData = useMemo(
    () => data.filter(item => item.name.includes(filterText)),
    [data, filterText]
  );

  // ❌ New function on every render
  const handleClick = () => console.log('clicked');

  // ✅ Stable function reference
  const handleClick = useCallback(
    () => console.log('clicked'),
    []
  );

  return <Table data={filteredData} onClick={handleClick} />;
}
\`\`\`

## Code Splitting with React.lazy

\`\`\`typescript
import { lazy, Suspense } from 'react';

// ❌ Imported immediately, increases bundle size
import Dashboard from './Dashboard';

// ✅ Lazy loaded when needed
const Dashboard = lazy(() => import('./Dashboard'));

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Dashboard />
    </Suspense>
  );
}
\`\`\`

## Virtualization for Long Lists

\`\`\`typescript
import { FixedSizeList } from 'react-window';

function VirtualizedList({ items }) {
  return (
    <FixedSizeList
      height={600}
      itemCount={items.length}
      itemSize={50}
      width="100%"
    >
      {({ index, style }) => (
        <div style={style}>
          {items[index].name}
        </div>
      )}
    </FixedSizeList>
  );
}
\`\`\`

## Profiling with React DevTools

Use the Profiler to identify performance bottlenecks:

1. Install React DevTools browser extension
2. Open Profiler tab
3. Record user interaction
4. Analyze component render times
5. Focus on components that render frequently or take longest

## Image Optimization

\`\`\`typescript
import Image from 'next/image';

// ❌ Unoptimized image
<img src="/large-image.jpg" alt="Hero" />

// ✅ Next.js optimized image
<Image
  src="/large-image.jpg"
  alt="Hero"
  width={800}
  height={400}
  priority // For above-fold images
  placeholder="blur" // Smooth loading
/>
\`\`\`

## Bundle Analysis

\`\`\`bash
# Analyze your bundle
npm run build
npx @next/bundle-analyzer
\`\`\`

Identify and remove:
- Unused dependencies
- Duplicate packages
- Large libraries that can be replaced

## Performance Checklist

✅ Use React.memo for expensive components
✅ Implement code splitting for routes
✅ Virtualize long lists
✅ Optimize images with next/image
✅ Lazy load below-fold content
✅ Use useCallback for event handlers
✅ Use useMemo for expensive computations
✅ Avoid inline object/array creation in JSX
✅ Profile regularly with React DevTools
✅ Monitor bundle size

## Real-World Results

After implementing these optimizations on a production dashboard:
- Initial bundle size: -35%
- First Contentful Paint: -40%
- Time to Interactive: -50%
- Smooth 60fps scrolling achieved

## Conclusion

Performance optimization is an ongoing process. Profile, measure, optimize, and repeat. Focus on user-perceived performance—sometimes a smooth loading skeleton is better than a fast but janky UI.
    `,
    tag: 'React',
    readTime: '9 min read',
    slug: 'react-performance-optimization',
    date: 'November 10, 2025',
    author: 'Shivam Maurya',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop',
  },
  {
    title: 'Building Real-Time Features with WebSockets and Socket.io',
    description: 'Learn how to implement real-time features like chat, notifications, and live updates using WebSockets and Socket.io in your web applications.',
    content: `
# Building Real-Time Features with WebSockets and Socket.io

Real-time features are no longer optional—users expect instant updates. Here's how to implement WebSockets effectively in modern web applications.

## Why Real-Time Matters

Traditional HTTP is request-response. For real-time updates, you need persistent connections:
- Chat applications
- Live notifications
- Collaborative editing
- Live dashboards
- Real-time analytics

## WebSockets vs HTTP Polling

**HTTP Polling (Old Way):**
\`\`\`javascript
// Client polls server every 5 seconds
setInterval(() => {
  fetch('/api/messages').then(res => updateUI(res));
}, 5000);
\`\`\`

Problems:
- Wasteful (most requests return no new data)
- High latency (5-second delay)
- Server load increases with users

**WebSockets (Better):**
- Persistent bidirectional connection
- Instant updates
- Lower latency
- More efficient

## Setting Up Socket.io Server

\`\`\`typescript
// server.ts
import { Server } from 'socket.io';
import express from 'express';
import { createServer } from 'http';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL,
    methods: ['GET', 'POST']
  }
});

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });

  // Listen for chat messages
  socket.on('chat:message', (data) => {
    // Broadcast to all clients
    io.emit('chat:message', {
      id: Date.now(),
      user: data.user,
      message: data.message,
      timestamp: new Date()
    });
  });
});

httpServer.listen(3001);
\`\`\`

## Client-Side Integration with React

\`\`\`typescript
// hooks/useSocket.ts
import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';

export function useSocket() {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const socketInstance = io('http://localhost:3001', {
      auth: {
        token: localStorage.getItem('token')
      }
    });

    socketInstance.on('connect', () => {
      setConnected(true);
    });

    socketInstance.on('disconnect', () => {
      setConnected(false);
    });

    setSocket(socketInstance);

    return () => {
      socketInstance.disconnect();
    };
  }, []);

  return { socket, connected };
}
\`\`\`

## Building a Chat Component

\`\`\`typescript
// components/Chat.tsx
import { useState, useEffect } from 'react';
import { useSocket } from '@/hooks/useSocket';

interface Message {
  id: number;
  user: string;
  message: string;
  timestamp: Date;
}

export function Chat() {
  const { socket, connected } = useSocket();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    if (!socket) return;

    socket.on('chat:message', (message: Message) => {
      setMessages(prev => [...prev, message]);
    });

    return () => {
      socket.off('chat:message');
    };
  }, [socket]);

  const sendMessage = () => {
    if (!socket || !input.trim()) return;

    socket.emit('chat:message', {
      user: 'Current User',
      message: input
    });

    setInput('');
  };

  return (
    <div>
      <div className="messages">
        {messages.map(msg => (
          <div key={msg.id}>
            <strong>{msg.user}:</strong> {msg.message}
          </div>
        ))}
      </div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
      />
      <button onClick={sendMessage} disabled={!connected}>
        Send
      </button>
    </div>
  );
}
\`\`\`

## Rooms for Targeted Broadcasting

\`\`\`typescript
// Join specific rooms
socket.on('join:room', (roomId) => {
  socket.join(roomId);
});

// Broadcast to specific room
socket.on('message:room', ({ roomId, message }) => {
  io.to(roomId).emit('message', message);
});

// Leave room
socket.on('leave:room', (roomId) => {
  socket.leave(roomId);
});
\`\`\`

## Authentication with Socket.io

\`\`\`typescript
// Server-side authentication
io.use((socket, next) => {
  const token = socket.handshake.auth.token;
  
  try {
    const user = verifyJWT(token);
    socket.data.user = user;
    next();
  } catch (err) {
    next(new Error('Authentication failed'));
  }
});

// Access authenticated user
socket.on('chat:message', (data) => {
  const user = socket.data.user;
  // Use authenticated user info
});
\`\`\`

## Scaling with Redis Adapter

For multiple server instances:

\`\`\`typescript
import { createAdapter } from '@socket.io/redis-adapter';
import { createClient } from 'redis';

const pubClient = createClient({ url: 'redis://localhost:6379' });
const subClient = pubClient.duplicate();

Promise.all([pubClient.connect(), subClient.connect()]).then(() => {
  io.adapter(createAdapter(pubClient, subClient));
});
\`\`\`

## Performance Best Practices

✅ Use rooms to limit broadcast scope
✅ Implement heartbeat/ping-pong for connection health
✅ Add reconnection logic with exponential backoff
✅ Compress messages when possible
✅ Rate limit message sending
✅ Clean up event listeners properly
✅ Use binary data for file transfers
✅ Monitor connection count and memory usage

## Production Checklist

✅ CORS configured properly
✅ Authentication implemented
✅ Rate limiting active
✅ Error handling comprehensive
✅ Reconnection logic tested
✅ Memory leaks checked
✅ Load tested with expected user count
✅ Redis adapter for horizontal scaling

## Conclusion

WebSockets enable powerful real-time features that users now expect. Socket.io makes implementation straightforward while handling edge cases like reconnection, fallbacks, and scaling. Start simple, test thoroughly, and scale when needed.
    `,
    tag: 'Full-Stack',
    readTime: '10 min read',
    slug: 'real-time-websockets-socketio',
    date: 'November 5, 2025',
    author: 'Shivam Maurya',
    image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&h=400&fit=crop',
  },
  {
    title: 'CSS Grid vs Flexbox: When to Use Each',
    description: 'Master modern CSS layout systems. Learn the strengths of Grid and Flexbox, when to use each, and how to combine them for powerful layouts.',
    content: `
# CSS Grid vs Flexbox: When to Use Each

Both Grid and Flexbox are powerful, but they solve different problems. Understanding when to use each will level up your CSS game dramatically.

## The Core Difference

**Flexbox:** One-dimensional layout (row OR column)
**Grid:** Two-dimensional layout (rows AND columns)

Think of Flexbox as laying out items in a line, Grid as laying out items in a table.

## When to Use Flexbox

### 1. Navigation Bars

\`\`\`css
.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav-links {
  display: flex;
  gap: 2rem;
}
\`\`\`

### 2. Card Layouts (Simple)

\`\`\`css
.card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.card-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: auto; /* Push to bottom */
}
\`\`\`

### 3. Centering Elements

\`\`\`css
.center {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}
\`\`\`

### 4. Form Layouts

\`\`\`css
.form-row {
  display: flex;
  gap: 1rem;
  align-items: flex-end;
}

.form-row > * {
  flex: 1; /* Equal width inputs */
}
\`\`\`

## When to Use Grid

### 1. Page Layouts

\`\`\`css
.layout {
  display: grid;
  grid-template-columns: 250px 1fr;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
  min-height: 100vh;
}

.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.footer { grid-area: footer; }
\`\`\`

### 2. Card Grids

\`\`\`css
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
}
\`\`\`

### 3. Complex Forms

\`\`\`css
.form {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 1rem;
}

.full-width {
  grid-column: 1 / -1;
}

.half-width {
  grid-column: span 6;
}
\`\`\`

### 4. Image Galleries

\`\`\`css
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  grid-auto-rows: 200px;
  gap: 1rem;
}

.featured {
  grid-column: span 2;
  grid-row: span 2;
}
\`\`\`

## Combining Grid and Flexbox

The most powerful layouts use both:

\`\`\`css
/* Grid for overall layout */
.page {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

/* Flexbox for card internals */
.card {
  display: flex;
  flex-direction: column;
}

.card-content {
  flex: 1;
}

.card-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: auto;
}
\`\`\`

## Responsive Patterns

### Flexbox Responsive

\`\`\`css
.flex-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.flex-grid > * {
  flex: 1 1 300px; /* Grow, shrink, base */
}
\`\`\`

### Grid Responsive

\`\`\`css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}

/* No media queries needed! */
\`\`\`

## Advanced Grid Techniques

### Overlap with Grid

\`\`\`css
.hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
}

.hero-image {
  grid-column: 1 / -1;
  grid-row: 1;
}

.hero-content {
  grid-column: 1 / 2;
  grid-row: 1;
  z-index: 1;
  align-self: center;
}
\`\`\`

### Auto-fit vs Auto-fill

\`\`\`css
/* auto-fill: Creates as many tracks as fit, even empty */
grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));

/* auto-fit: Collapses empty tracks */
grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
\`\`\`

## Decision Tree

**Use Flexbox when:**
- Content flows in one direction
- Items have varying sizes
- You need alignment along one axis
- Simple component layouts
- Navigation, toolbars, button groups

**Use Grid when:**
- Two-dimensional layouts
- Fixed grid structures
- Overlapping elements
- Complex responsive designs
- Page layouts, galleries, dashboards

**Use Both when:**
- Building complete pages
- Cards with internal flex layouts
- Complex components

## Common Pitfalls

❌ Using Grid when Flexbox is simpler
❌ Not using \`gap\` property (still using margins)
❌ Forgetting \`minmax()\` for responsive grids
❌ Over-complicating with unnecessary nesting

## Modern Best Practices

✅ Use \`gap\` instead of margins
✅ Leverage \`auto-fit\` and \`auto-fill\`
✅ Combine Grid + Flexbox
✅ Use Grid for page structure
✅ Use Flexbox for components
✅ Mobile-first responsive design
✅ Semantic HTML with modern CSS

## Conclusion

Master both Grid and Flexbox—they're complementary, not competing. Grid excels at page-level layouts, Flexbox shines for component-level layouts. Combined, they give you complete control over any design.
    `,
    tag: 'CSS',
    readTime: '8 min read',
    slug: 'css-grid-vs-flexbox',
    date: 'October 30, 2025',
    author: 'Shivam Maurya',
    image: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800&h=400&fit=crop',
  },
  {
    title: 'Database Design 101: From Schema to Production',
    description: 'Learn database design fundamentals, normalization, indexing strategies, and how to build scalable database architectures for real-world applications.',
    content: `
# Database Design 101: From Schema to Production

Poor database design can cripple your application's performance and scalability. Here's how to design databases that scale from day one.

## Choosing the Right Database

### SQL (PostgreSQL, MySQL)
**Use when:**
- Complex relationships between data
- ACID compliance critical
- Complex queries and joins needed
- Structured data

**Examples:** E-commerce, CRM, Financial apps

### NoSQL (MongoDB, DynamoDB)
**Use when:**
- Flexible schema needed
- Horizontal scaling required
- Document-based data
- High write throughput

**Examples:** Content management, real-time analytics, IoT

## Database Normalization

### First Normal Form (1NF)
Eliminate repeating groups:

\`\`\`sql
-- ❌ Not 1NF
CREATE TABLE users (
  id INT PRIMARY KEY,
  name VARCHAR(100),
  emails VARCHAR(500) -- Multiple emails in one field
);

-- ✅ 1NF compliant
CREATE TABLE users (
  id INT PRIMARY KEY,
  name VARCHAR(100)
);

CREATE TABLE user_emails (
  id INT PRIMARY KEY,
  user_id INT REFERENCES users(id),
  email VARCHAR(100)
);
\`\`\`

### Second Normal Form (2NF)
Remove partial dependencies:

\`\`\`sql
-- ❌ Not 2NF
CREATE TABLE order_items (
  order_id INT,
  product_id INT,
  product_name VARCHAR(100), -- Depends only on product_id
  quantity INT,
  PRIMARY KEY (order_id, product_id)
);

-- ✅ 2NF compliant
CREATE TABLE products (
  id INT PRIMARY KEY,
  name VARCHAR(100)
);

CREATE TABLE order_items (
  order_id INT,
  product_id INT REFERENCES products(id),
  quantity INT,
  PRIMARY KEY (order_id, product_id)
);
\`\`\`

### Third Normal Form (3NF)
Eliminate transitive dependencies:

\`\`\`sql
-- ❌ Not 3NF
CREATE TABLE employees (
  id INT PRIMARY KEY,
  name VARCHAR(100),
  department_name VARCHAR(100),
  department_location VARCHAR(100) -- Depends on department, not employee
);

-- ✅ 3NF compliant
CREATE TABLE departments (
  id INT PRIMARY KEY,
  name VARCHAR(100),
  location VARCHAR(100)
);

CREATE TABLE employees (
  id INT PRIMARY KEY,
  name VARCHAR(100),
  department_id INT REFERENCES departments(id)
);
\`\`\`

## Indexing Strategies

### Primary Indexes

\`\`\`sql
-- Automatically indexed
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(100) UNIQUE, -- Also indexed
  name VARCHAR(100)
);
\`\`\`

### Secondary Indexes

\`\`\`sql
-- Index frequently queried columns
CREATE INDEX idx_users_email ON users(email);

-- Composite index for multiple columns
CREATE INDEX idx_orders_user_date ON orders(user_id, created_at);

-- Partial index for specific conditions
CREATE INDEX idx_active_users ON users(email) 
WHERE active = true;
\`\`\`

### Index Best Practices

✅ Index foreign keys
✅ Index columns used in WHERE clauses
✅ Index columns used in ORDER BY
✅ Avoid over-indexing (slows writes)
✅ Use EXPLAIN to analyze queries
✅ Monitor index usage

## Common Relationships

### One-to-Many

\`\`\`sql
CREATE TABLE authors (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100)
);

CREATE TABLE books (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200),
  author_id INT REFERENCES authors(id) ON DELETE CASCADE
);
\`\`\`

### Many-to-Many

\`\`\`sql
CREATE TABLE students (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100)
);

CREATE TABLE courses (
  id SERIAL PRIMARY KEY,
  title VARCHAR(100)
);

-- Junction table
CREATE TABLE enrollments (
  student_id INT REFERENCES students(id),
  course_id INT REFERENCES courses(id),
  enrolled_at TIMESTAMP DEFAULT NOW(),
  PRIMARY KEY (student_id, course_id)
);
\`\`\`

### One-to-One

\`\`\`sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(100)
);

CREATE TABLE user_profiles (
  user_id INT PRIMARY KEY REFERENCES users(id),
  bio TEXT,
  avatar_url VARCHAR(200)
);
\`\`\`

## Data Types Matter

\`\`\`sql
-- ❌ Inefficient
CREATE TABLE products (
  price VARCHAR(50), -- Should be numeric
  created_at VARCHAR(100), -- Should be timestamp
  is_active VARCHAR(10) -- Should be boolean
);

-- ✅ Correct types
CREATE TABLE products (
  price DECIMAL(10, 2),
  created_at TIMESTAMP DEFAULT NOW(),
  is_active BOOLEAN DEFAULT true
);
\`\`\`

## Performance Optimization

### Query Optimization

\`\`\`sql
-- ❌ N+1 query problem
-- Fetching each order's user separately

-- ✅ Use JOIN to fetch in one query
SELECT orders.*, users.name, users.email
FROM orders
JOIN users ON orders.user_id = users.id
WHERE orders.status = 'pending';

-- Use EXPLAIN to analyze
EXPLAIN ANALYZE
SELECT * FROM orders WHERE user_id = 123;
\`\`\`

### Pagination

\`\`\`sql
-- ❌ OFFSET becomes slow with large datasets
SELECT * FROM posts
ORDER BY created_at DESC
LIMIT 20 OFFSET 10000;

-- ✅ Cursor-based pagination
SELECT * FROM posts
WHERE created_at < '2025-01-01'
ORDER BY created_at DESC
LIMIT 20;
\`\`\`

## Migrations with Prisma

\`\`\`prisma
// schema.prisma
model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String
  posts     Post[]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Post {
  id        Int      @id @default(autoincrement())
  title     String
  content   String?
  published Boolean  @default(false)
  author    User     @relation(fields: [authorId], references: [id])
  authorId  Int
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([authorId])
}
\`\`\`

\`\`\`bash
# Generate and apply migration
npx prisma migrate dev --name init
\`\`\`

## Backup and Recovery

\`\`\`bash
# PostgreSQL backup
pg_dump -U username dbname > backup.sql

# Restore
psql -U username dbname < backup.sql

# Automated daily backups
0 2 * * * pg_dump dbname | gzip > /backups/db_$(date +\%Y\%m\%d).sql.gz
\`\`\`

## Security Best Practices

✅ Use parameterized queries (prevent SQL injection)
✅ Encrypt sensitive data at rest
✅ Use SSL for connections
✅ Principle of least privilege for DB users
✅ Regular security audits
✅ Keep database software updated
✅ Monitor for suspicious queries

## Production Checklist

✅ Indexes on foreign keys
✅ Indexes on frequently queried columns
✅ Constraints and validations
✅ Backup strategy implemented
✅ Connection pooling configured
✅ Query performance monitored
✅ Database credentials secured
✅ Migrations version controlled

## Conclusion

Good database design is the foundation of scalable applications. Normalize your schema, index strategically, choose the right data types, and always plan for growth. The time invested in proper design pays dividends in performance and maintainability.
    `,
    tag: 'Database',
    readTime: '12 min read',
    slug: 'database-design-fundamentals',
    date: 'October 25, 2025',
    author: 'Shivam Maurya',
    image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&h=400&fit=crop',
  },
];

export default posts;
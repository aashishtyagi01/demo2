# LearnDash - Student Learning Dashboard

A modern, full-stack student learning dashboard built with Next.js 14 App Router, Supabase, Tailwind CSS, and Framer Motion.

## 1. Architecture: RSC vs Client Components

This project leverages the Next.js App Router paradigm by strictly dividing Server and Client Components:
- **Server Components (RSC):** Used for the main `page.tsx` and data fetching. The `CourseList` component directly queries Supabase on the server. This reduces client-side JavaScript bundle size, removes the need for client-side loading states for data fetching, and keeps database calls secure.
- **Client Components (`"use client"`):** Used for interactive UI elements such as `Sidebar.tsx`, `BentoGrid.tsx` (for staggered Framer Motion layout animations), and `CourseCard.tsx` (for hover physics and progress bar animations). These components handle state (`useState`, `useEffect`) and browser events.

## 2. Supabase Server Client & Security

Supabase is initialized securely on the server using `@supabase/ssr`. 
- **Security:** The database fetch happens exclusively on the server in `page.tsx` through Next.js Server Components. The API keys are not exposed to the browser for querying data. 
- **Initialization:** The client is instantiated in `lib/supabase/server.ts` utilizing Next.js `cookies()` to safely pass session cookies between the client and server.

## 3. Layout Shift Prevention with Animations

To ensure smooth animations and a premium feel without causing Cumulative Layout Shift (CLS):
- **Transform Only:** All hover animations (like scaling up course cards by 1-2%) use the `transform: scale` property. The active sidebar indicator uses Framer Motion's `layoutId` combined with absolute positioning.
- **Progress Bars:** The dynamic progress bars animate their `width` via a CSS/Framer Motion property, but they are fully contained within a `w-full` parent div that has a fixed height. This prevents the expanding bar from pushing other elements around.
- **No Reflows:** No margins, padding, or structural dimensions are animated.

## 4. Challenges & Resolutions

- **Challenge:** Initializing Framer Motion on Server Components.
  **Resolution:** Created a specialized `BentoGrid` client wrapper component that handles the `motion.section` staggering while rendering Server Components (the fetched courses) as `children`. This perfectly marries RSC data fetching with client-side staggered animations.
- **Challenge:** Dynamic icon resolution from strings in a server-driven architecture.
  **Resolution:** The `icon_name` string is fetched from Supabase, passed down to the `CourseCard` client component, and resolved against the `lucide-react` module at runtime, falling back gracefully to a default icon.

## 5. Local Setup Steps

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd learndash
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   - Copy `.env.example` to `.env.local`:
     ```bash
     cp .env.example .env.local
     ```
   - Add your Supabase project URL and Anon Key.

4. **Database Setup (Supabase):**
   - Run the following SQL in your Supabase SQL Editor:
     ```sql
     CREATE TABLE courses (
       id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
       title text NOT NULL,
       progress integer NOT NULL,
       icon_name text NOT NULL,
       created_at timestamp DEFAULT now()
     );

     INSERT INTO courses (title, progress, icon_name) VALUES
       ('Advanced React Patterns', 75, 'Layers'),
       ('System Design Fundamentals', 40, 'Network'),
       ('TypeScript Deep Dive', 90, 'Code2'),
       ('Database Engineering', 55, 'Database');
     ```

5. **Run the Development Server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the application.

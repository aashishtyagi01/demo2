# LearnDash

A student learning dashboard built with Next.js 14 App Router, Supabase, Tailwind CSS, and Framer Motion.

## Architecture

### Server vs Client Components

The main `page.tsx` is a Server Component. It runs a `CourseList` async function that hits Supabase directly on the server — no `useEffect`, no client-side fetching. This keeps the database queries secure and reduces the JS shipped to the browser.

Interactive pieces like the `Sidebar`, `BentoGrid`, and `CourseCard` are `"use client"` components. They own anything that needs state or browser events — the active nav item, the mobile menu toggle, the progress bar animation, and all the Framer Motion stuff.

The `BentoGrid` is a client wrapper that handles the staggered animation container, while its children (the actual course data) are passed down from the server. That's how we get both RSC data fetching and smooth entrance animations without conflicts.

### Supabase

The client is set up in `lib/supabase/server.ts` using `@supabase/ssr`. It reads cookies through Next.js `cookies()` so sessions are passed correctly between the client and the server. All actual queries happen server-side — the anon key never leaks to the browser through data fetching.

### Animations without Layout Shifts

All Framer Motion animations use only `transform` and `opacity`. For the progress bars we animate `scaleX` instead of `width`, and for the activity chart bars we animate `scaleY` instead of `height`. Both use `transform-origin` to anchor the animation to the right edge. The sidebar active indicator uses `layoutId` with `position: absolute` so it never pushes any surrounding elements when it moves.

## Local Setup

Clone and install:

```bash
git clone <your-repo-url>
cd learndash
npm install
```

Copy the env file and add your Supabase keys:

```bash
cp .env.example .env.local
```

Set up the database. Run this in your Supabase SQL editor:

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

Start the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Challenges

The trickiest part was combining RSC data fetching with client-side Framer Motion stagger animations. Since `motion.section` needs to be a client component, I pulled the grid wrapper into its own `BentoGrid` client component and passed the server-fetched course cards as `children`. This lets Next.js stream in the data while the client handles the animation orchestration without any workarounds.

The other thing worth noting is the animation constraint around layout shifts. Animating `width` or `height` directly causes reflows, so the progress bars and activity bars both use scale transforms instead. Took a bit of tweaking with `transform-origin` to get the direction right.

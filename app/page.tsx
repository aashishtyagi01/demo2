import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { BentoGrid } from "@/components/dashboard/BentoGrid";
import { HeroTile } from "@/components/dashboard/HeroTile";
import { ActivityTile } from "@/components/dashboard/ActivityTile";
import { CourseCard } from "@/components/dashboard/CourseCard";
import { CoursesSkeleton } from "@/components/dashboard/CoursesSkeleton";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <main className="w-full">
      <BentoGrid>
        <HeroTile />
        <ActivityTile />
        <Suspense fallback={<CoursesSkeleton />}>
          <CourseList />
        </Suspense>
      </BentoGrid>
    </main>
  );
}

async function CourseList() {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("courses")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) throw error;

  return (
    <>
      {data?.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </>
  );
}

export function CoursesSkeleton() {
  return (
    <>
      {Array.from({ length: 4 }).map((_, i) => (
        <article
          key={i}
          className="col-span-1 h-[220px] animate-pulse rounded-3xl border border-zinc-800 bg-[#1a1a1a] p-6 flex flex-col justify-between"
        >
          <div className="flex items-start justify-between">
            <div className="h-12 w-12 rounded-xl bg-zinc-800" />
            <div className="h-6 w-10 rounded-md bg-zinc-800" />
          </div>
          <div>
            <div className="mb-6 h-6 w-3/4 rounded-md bg-zinc-800" />
            <div className="h-2 w-full rounded-full bg-zinc-800" />
          </div>
        </article>
      ))}
    </>
  );
}

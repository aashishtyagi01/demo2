export function CoursesSkeleton() {
  return (
    <>
      {[1, 2, 3, 4].map((i) => (
        <article
          key={i}
          className="col-span-1 bg-[#1a1a1a] border border-zinc-800 rounded-3xl p-6 h-[220px] animate-pulse flex flex-col justify-between"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-zinc-800 rounded-xl"></div>
            <div className="w-10 h-6 bg-zinc-800 rounded-md"></div>
          </div>
          <div>
            <div className="w-3/4 h-6 bg-zinc-800 rounded-md mb-6"></div>
            <div className="w-full h-2 bg-zinc-800 rounded-full"></div>
          </div>
        </article>
      ))}
    </>
  );
}

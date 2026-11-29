export default function SiteLoading() {
  return (
    <div className="container-x py-16" aria-busy="true" aria-label="Loading page">
      <div className="h-3 w-28 animate-pulse rounded-full bg-lilac" />
      <div className="mt-5 h-10 w-2/3 max-w-xl animate-pulse rounded-2xl bg-lilac/70" />
      <div className="mt-3 h-4 w-1/2 max-w-md animate-pulse rounded-full bg-lavender" />
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="card overflow-hidden">
            <div className="aspect-[16/10] animate-pulse bg-lilac/50" />
            <div className="space-y-3 p-5">
              <div className="h-3 w-24 animate-pulse rounded-full bg-lavender" />
              <div className="h-4 w-4/5 animate-pulse rounded-full bg-lilac/70" />
              <div className="h-3 w-1/2 animate-pulse rounded-full bg-lavender" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
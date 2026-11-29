export default function Loading() {
  return (
    <main className="retro-shell flex-1" aria-busy="true" aria-label="Loading dashboard">
      <div className="mb-8">
        <div className="mb-2 h-3 w-40 animate-pulse bg-muted" />
        <div className="mb-4 h-8 w-64 animate-pulse bg-muted" />
        <div className="h-4 w-96 max-w-full animate-pulse bg-muted" />
      </div>
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="retro-panel h-28 animate-pulse" />
        ))}
      </div>
      <div className="retro-panel h-80 animate-pulse" />
    </main>
  );
}

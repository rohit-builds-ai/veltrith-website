"use client";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  return (
    <main className="retro-shell flex flex-1 items-center justify-center" data-error-state={error ? "active" : "idle"}>
      <section className="retro-panel w-full max-w-md p-6" role="alert">
        <p className="retro-muted mb-2">Veltrith Console // terminal interrupted</p>
        <h1 className="retro-title mb-4 text-2xl">Console Unavailable</h1>
        <p className="mb-6 text-sm text-muted-foreground">
          The dashboard could not load. Retry the request.
        </p>
        <button type="button" className="retro-button px-4 py-2" onClick={retry}>
          Retry
        </button>
      </section>
    </main>
  );
}

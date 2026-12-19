"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main id="content" className="page wrap">
      <h1>The directory could not open.</h1>
      <p>Try again in a moment.</p>
      <button className="btn btn-gold" type="button" onClick={reset}>
        Try again
      </button>
    </main>
  );
}

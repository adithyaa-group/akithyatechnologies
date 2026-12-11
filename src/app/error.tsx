"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="section">
      <div className="container empty">
        <h1>Something went wrong</h1>
        <p>Please try again.</p>
        <button type="button" className="button" onClick={reset}>Try again</button>
      </div>
    </section>
  );
}

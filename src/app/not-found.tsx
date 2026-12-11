import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container empty">
        <h1>Page not found</h1>
        <p>The page may have moved or the address is incorrect.</p>
        <Link href="/courses" className="button">Explore Courses</Link>
      </div>
    </section>
  );
}

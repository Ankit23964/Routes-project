import Link from "next/link";
                                                          
export default function HomePage() {
  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1 style={{ fontSize: "28px", marginBottom: "1rem" }}>
        Welcome to My Blog
      </h1>
      <p style={{ marginBottom: "2rem" }}>
        This site uses <strong>ISR (Incremental Static Regeneration)</strong> to
        keep posts up-to-date with revalidation.
      </p>

      <Link
        href="/posts"
        className="inline-block bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 font-semibold text-sm"
      >
        View Latest Posts
      </Link>
    </main>
  );
}

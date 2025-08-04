// pages/index.tsx
import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: "2rem" }}>
      <h1>🏠 Welcome to the Home Page</h1>
      <p>This is the main entry point.</p>

      <Link href="/posts-ssr">
        <button
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            backgroundColor: "#0070f3",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          View Server-Side Posts
        </button>
      </Link>
    </main>
  );
}

// app/page.tsx
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Home Page</h1>
      <Link href="/posts" className="text-blue-600 underline">
        Go to Posts Page
      </Link>
    </main>
  );
}

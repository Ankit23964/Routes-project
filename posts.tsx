// pages/posts.tsx
import { GetStaticProps } from "next";

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

interface PostsPageProps {
  posts: Post[];
}

export const getStaticProps: GetStaticProps<PostsPageProps> = async () => {
  console.log("🔁 Fetching posts from API (getStaticProps)...");

  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  if (!res.ok) throw new Error("Failed to fetch posts");

  const posts = await res.json();

  return {
    props: {
      posts,
    },
    revalidate: 120, // Regenerate the static page every 2 minutes
  };
};

export default function PostsPage({ posts }: PostsPageProps) {
  return (
    <main style={{ padding: "2rem" }}>
      <h1
        style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "1rem" }}
      >
        Latest Posts (cached every 2 min)
      </h1>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {posts.slice(0, 5).map((post) => (
          <li
            key={post.id}
            style={{
              marginBottom: "1.5rem",
              border: "1px solid #ccc",
              padding: "1rem",
              borderRadius: "6px",
            }}
          >
            <h2 style={{ fontSize: "18px", fontWeight: "600" }}>
              {post.title}
            </h2>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}

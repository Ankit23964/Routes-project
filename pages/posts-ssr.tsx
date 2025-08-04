// pages/posts-ssr.tsx

import { GetServerSideProps } from "next";

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

interface Props {
  posts: Post[];
}

export default function SSRPostsPage({ posts }: Props) {
  return (
    <main style={{ padding: "2rem" }}>
      <h1>🔄 Server-Side Rendered Posts</h1>
      <p>This data is fetched on every request.</p>
      <ul>
        {posts.slice(0, 5).map((post) => (
          <li key={post.id} style={{ margin: "1rem 0" }}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  console.log("📡 Fetching posts from API (SSR)");

  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts: Post[] = await res.json();

  return {
    props: { posts },
  };
};

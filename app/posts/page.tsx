import Link from "next/link";

const posts = [
  { id: "1", title: "My First Blog Post" },
  { id: "2", title: "Learning React and Next.js" },
  { id: "3", title: "My Journey as a Developer" },
];

export default function PostsPage() {
  return (
    <main>
      <h1>My Blog - Posts</h1>

      <p>Welcome to my blog!</p>

      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link href={`/posts/${post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>

      <Link href="/">Back to Home</Link>
    </main>
  );
}

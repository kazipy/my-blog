import Link from "next/link";

export default function PostNotFound() {
  return (
    <main>
      <h1>404 - Blog Post Not Found</h1>

      <p>Sorry, the blog post you are looking for does not exist.</p>

      <Link href="/posts">Back to All Posts</Link>
    </main>
  );
}

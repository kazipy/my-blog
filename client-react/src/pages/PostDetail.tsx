import { Link, useParams } from "react-router-dom";
import { posts } from "../data/posts";

export default function PostDetail() {
  const { id } = useParams<{ id: string }>();

  const post = posts.find((post) => post.id === id);

  if (!post) {
    return (
      <main className="container">
        <h1>404 - Blog Post Not Found</h1>
        <p>Sorry, the blog post you are looking for does not exist.</p>
        <Link to="/posts">Back to All Posts</Link>
      </main>
    );
  }

  return (
    <main className="container">
      <h1>{post.title}</h1>
      <p>{post.content}</p>
      <Link to="/posts">Back to Posts</Link>
    </main>
  );
}

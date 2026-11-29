import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main className="container">
      <h1>Welcome to My Blog</h1>

      <p>
        Welcome to my personal blog! Here I share my thoughts, learning
        experiences and journey as a developer.
      </p>

      <h2>Explore My Posts</h2>

      <p>
        Discover articles about programming, React, Next.js and software
        development.
      </p>

      <Link to="/posts">View All Posts →</Link>
    </main>
  );
}

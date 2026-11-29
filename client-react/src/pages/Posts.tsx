import { Link, useSearchParams } from "react-router-dom";
import { posts } from "../data/posts";

export default function Posts() {
  const [searchParams] = useSearchParams();

  const criteria = searchParams.getAll("criteria");

  const filteredPosts = posts.filter((post) => {
    return (
      criteria.length === 0 ||
      criteria.some((term) =>
        `${post.title} ${post.content}`
          .toLowerCase()
          .includes(term.toLowerCase()),
      )
    );
  });

  return (
    <main className="container">
      <h1>My Blog - Posts</h1>

      <p>Welcome to my blog!</p>

      <h2>Search Results</h2>

      {criteria.length > 0 && <p>Searching for: {criteria.join(", ")}</p>}

      {filteredPosts.length > 0 ? (
        <ul>
          {filteredPosts.map((post) => (
            <li key={post.id}>
              <Link to={`/posts/${post.id}`}>{post.title}</Link>
            </li>
          ))}
        </ul>
      ) : (
        <p>No posts found.</p>
      )}

      <h3>Try these searches:</h3>

      <ul>
        <li>
          <Link to="/posts?criteria=react">Search React</Link>
        </li>
        <li>
          <Link to="/posts?criteria=blog">Search Blog</Link>
        </li>
        <li>
          <Link to="/posts?criteria=developer">Search Developer</Link>
        </li>
        <li>
          <Link to="/posts">Show All Posts</Link>
        </li>
      </ul>

      <Link to="/">Back to Home</Link>
    </main>
  );
}

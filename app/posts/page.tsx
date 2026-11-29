import Link from "next/link";
import { Suspense } from "react";

const posts = [
  {
    id: "1",
    title: "My First Blog Post",
    content:
      "Welcome to my first blog post. This is where I share my thoughts and experiences.",
  },
  {
    id: "2",
    title: "Learning React and Next.js",
    content:
      "I am learning modern frontend development using React and Next.js.",
  },
  {
    id: "3",
    title: "My Journey as a Developer",
    content:
      "This post describes my journey and experiences as a software developer.",
  },
];

type PostsPageProps = {
  searchParams: Promise<{
    criteria?: string | string[];
  }>;
};

// This component handles search parameters
async function PostsResults({ searchParams }: PostsPageProps) {
  const { criteria } = await searchParams;

  const criteriaList = Array.isArray(criteria)
    ? criteria
    : criteria
      ? [criteria]
      : [];

  const filteredPosts = posts.filter((post) => {
    return (
      criteriaList.length === 0 ||
      criteriaList.some((term) =>
        `${post.title} ${post.content}`
          .toLowerCase()
          .includes(term.toLowerCase()),
      )
    );
  });

  return (
    <>
      <h2>Search Results</h2>

      {criteriaList.length > 0 && (
        <p>Searching for: {criteriaList.join(", ")}</p>
      )}

      {filteredPosts.length > 0 ? (
        <ul>
          {filteredPosts.map((post) => (
            <li key={post.id}>
              <Link href={`/posts/${post.id}`}>{post.title}</Link>
            </li>
          ))}
        </ul>
      ) : (
        <p>No posts found.</p>
      )}
    </>
  );
}

export default function PostsPage({ searchParams }: PostsPageProps) {
  return (
    <main>
      <h1>My Blog - Posts</h1>

      <p>Welcome to my blog!</p>

      <Suspense fallback={<p>Loading search results...</p>}>
        <PostsResults searchParams={searchParams} />
      </Suspense>

      <h3>Try these searches:</h3>

      <ul>
        <li>
          <Link href="/posts?criteria=react">Search React</Link>
        </li>
        <li>
          <Link href="/posts?criteria=blog">Search Blog</Link>
        </li>
        <li>
          <Link href="/posts?criteria=developer">Search Developer</Link>
        </li>
        <li>
          <Link href="/posts">Show All Posts</Link>
        </li>
      </ul>

      <Link href="/">Back to Home</Link>
    </main>
  );
}

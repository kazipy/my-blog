import Link from "next/link";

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

export function generateStaticParams() {
  return posts.map((post) => ({
    id: post.id,
  }));
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const post = posts.find((post) => post.id === id);

  if (!post) {
    return (
      <main>
        <h1>Post not found</h1>
        <Link href="/posts">Back to Posts</Link>
      </main>
    );
  }

  return (
    <main>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
      <Link href="/posts">Back to Posts</Link>
    </main>
  );
}

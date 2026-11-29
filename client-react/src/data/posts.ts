export type Post = {
  id: string;
  title: string;
  content: string;
};

export const posts: Post[] = [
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

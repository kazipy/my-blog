import Link from "next/link";

export default function Header() {
  return (
    <header>
      <nav>
        <Link href="/" className="logo">
          My Blog
        </Link>

        <div>
          <Link href="/">Home</Link>
          {" | "}
          <Link href="/posts">Posts</Link>
        </div>
      </nav>
    </header>
  );
}

import { useState } from "react";
import { useUser } from "./state/UserContext";
import { useUserStore } from "./state/useUserStore";
import { Profile } from "./components/Profile";

type Mode = "prop" | "composition" | "context" | "zustand";
function PropDrillingDemo() {
  const [username, setUsername] = useState("");
  const [permissions, setPermissions] = useState<"user" | "admin">("user");
  const [loading, setLoading] = useState(false);
  async function handleSignIn() { setLoading(true); await new Promise((r) => setTimeout(r, 300)); setPermissions("user"); setLoading(false); }
  function handleSignOut() { setUsername(""); }
  return <div className="panel"><h3>Home owns the state (prop drilling)</h3>
    <label>Username <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Alex" /></label>
    <p>Permissions: {permissions}; loading: {String(loading)}</p>
    <button disabled={!username || loading} onClick={handleSignIn}>Sign in</button>
    <button onClick={handleSignOut}>Sign out</button>
    <Profile mode="prop" />
    <small>In the full prop-drilling chain, Home passes username, permissions and callbacks through each intermediate component.</small>
  </div>;
}
function CompositionDemo() {
  const [username, setUsername] = useState("Alex");
  return <div className="panel"><h3>Better composition</h3><p>The state-owning parent passes a ready-made child element to a layout component. The layout does not need to know about authentication props.</p>
    <label>Username <input value={username} onChange={(e) => setUsername(e.target.value)} /></label>
    <Layout><div className="panel"><strong>Injected child content</strong><p>Hello {username || "visitor"}</p></div></Layout>
  </div>;
}
function Layout({ children }: { children: React.ReactNode }) { return <section className="layout"><p>Generic layout component</p>{children}</section>; }
function ContextDemo() {
  const { user, loading, signIn, signOut, togglePermissions } = useUser();
  const [name, setName] = useState("Alex");
  return <div className="panel"><h3>React Context</h3><label>Name <input value={name} onChange={(e) => setName(e.target.value)} /></label>
    <button disabled={loading} onClick={() => signIn(name)}>Sign in</button><button onClick={signOut}>Sign out</button><button disabled={!user} onClick={togglePermissions}>Toggle permissions</button>
    <p>{loading ? "Signing in…" : user ? `${user.name} — ${user.permissions}` : "Signed out"}</p><Profile mode="context" />
  </div>;
}
function ZustandDemo() {
  const user = useUserStore((s) => s.user); const loading = useUserStore((s) => s.loading);
  const signIn = useUserStore((s) => s.signIn); const signOut = useUserStore((s) => s.signOut); const toggle = useUserStore((s) => s.togglePermissions);
  const [name, setName] = useState("Alex");
  return <div className="panel"><h3>Zustand store</h3><label>Name <input value={name} onChange={(e) => setName(e.target.value)} /></label>
    <button disabled={loading} onClick={() => signIn(name)}>Sign in</button><button onClick={signOut}>Sign out</button><button disabled={!user} onClick={toggle}>Toggle permissions</button>
    <p>{loading ? "Signing in…" : user ? `${user.name} — ${user.permissions}` : "Signed out"}</p><Profile mode="zustand" />
  </div>;
}
export default function App() {
  const [mode, setMode] = useState<Mode>("prop");
  return <main className="container"><h1>Exercise 07 — Shared State</h1><p>Compare prop drilling, better composition, React Context and Zustand.</p>
    <nav>{(["prop","composition","context","zustand"] as Mode[]).map((item) => <button key={item} className={mode === item ? "active" : ""} onClick={() => setMode(item)}>{item}</button>)}</nav>
    {mode === "prop" ? <PropDrillingDemo /> : mode === "composition" ? <CompositionDemo /> : mode === "context" ? <ContextDemo /> : <ZustandDemo />}
  </main>;
}
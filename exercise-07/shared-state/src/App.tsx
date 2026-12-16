import { useState, type ReactNode } from "react";
import { useUser } from "./state/UserContext";
import { useUserStore } from "./state/useUserStore";
import { Profile } from "./components/Profile";

type Mode = "prop" | "composition" | "context" | "zustand";

type AuthProps = {
  username: string;
  permissions: "user" | "admin";
  loading: boolean;
  onSignIn: () => void;
  onSignOut: () => void;
};
function UserMenu({ username, permissions, loading, onSignIn, onSignOut }: AuthProps) {
  return <section className="panel"><h4>Deep child: UserMenu</h4>
    <p>{username ? `${username} (${permissions})` : "Signed out"}</p>
    <button disabled={loading || !username} onClick={onSignIn}>Sign in</button>
    <button onClick={onSignOut}>Sign out</button>
    <small>All five values arrive through props, even though intermediate components do not use them.</small>
  </section>;
}
function Navigation({ auth }: { auth: AuthProps }) {
  return <div className="panel"><h4>Intermediate child: Navigation</h4><UserMenu {...auth} /></div>;
}
function PageLayout({ auth }: { auth: AuthProps }) {
  return <div className="panel"><h4>Intermediate child: PageLayout</h4><Navigation auth={auth} /></div>;
}
function PropDrillingDemo() {
  const [username, setUsername] = useState("Alex");
  const [permissions, setPermissions] = useState<"user" | "admin">("user");
  const [loading, setLoading] = useState(false);
  async function handleSignIn() { setLoading(true); await new Promise((resolve) => setTimeout(resolve, 300)); setPermissions("user"); setLoading(false); }
  function handleSignOut() { setUsername(""); }
  const auth = { username, permissions, loading, onSignIn: handleSignIn, onSignOut: handleSignOut };
  return <div className="panel"><h3>Prop drilling</h3>
    <label>Home component username <input value={username} onChange={(e) => setUsername(e.target.value)} /></label>
    <p>Home owns username, permissions and loading state, plus the sign-in/sign-out handlers.</p>
    <PageLayout auth={auth} />
  </div>;
}
function Layout({ children }: { children: ReactNode }) {
  return <section className="layout"><p>Generic layout component — it only renders the content slot.</p>{children}</section>;
}
function CompositionDemo() {
  const [username, setUsername] = useState("Alex");
  const [signedIn, setSignedIn] = useState(false);
  const userMenu = <section className="panel"><h4>Injected user menu</h4><p>{signedIn ? `Welcome, ${username}` : "Signed out"}</p><button onClick={() => setSignedIn(!signedIn)}>{signedIn ? "Sign out" : "Sign in"}</button></section>;
  return <div className="panel"><h3>Better composition</h3>
    <p>The parent creates the user menu and passes it as children. The layout component does not receive authentication state or forward authentication props.</p>
    <label>Username <input value={username} onChange={(e) => setUsername(e.target.value)} /></label>
    <Layout>{userMenu}</Layout>
  </div>;
}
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
import { useState } from "react";
import { useUser } from "../state/UserContext";
import { useUserStore } from "../state/useUserStore";

export function Profile({ mode }: { mode: "prop" | "context" | "zustand" }) {
  const context = useUser();
  const storeUser = useUserStore((state) => state.user);
  const storeSignOut = useUserStore((state) => state.signOut);
  const [localName, setLocalName] = useState("");
  const user = mode === "context" ? context.user : mode === "zustand" ? storeUser : null;

  if (mode === "prop") return <p>In the prop-drilling example, this component receives its data and callbacks through props.</p>;
  return <section className="panel">
    <h3>Profile</h3>
    {user ? <><p>Signed in as <strong>{user.name}</strong> ({user.permissions})</p><button onClick={mode === "context" ? context.signOut : storeSignOut}>Sign out</button></> : <p>No user is signed in.</p>}
    <label>Demo name <input value={localName} onChange={(e) => setLocalName(e.target.value)} placeholder="Alex" /></label>
  </section>;
}
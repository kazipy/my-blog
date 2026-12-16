import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { AuthState, User } from "../types";

const UserContext = createContext<AuthState | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  async function signIn(name: string) {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 350));
    setUser({ name, permissions: "user" });
    setLoading(false);
  }
  function signOut() { setUser(null); }
  function togglePermissions() {
    setUser((current) => current ? { ...current, permissions: current.permissions === "admin" ? "user" : "admin" } : current);
  }

  const value = useMemo(() => ({ user, loading, signIn, signOut, togglePermissions }), [user, loading]);
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser must be used within UserProvider");
  return context;
}
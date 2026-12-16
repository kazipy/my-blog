export type User = { name: string; permissions: "user" | "admin" };
export type AuthState = {
  user: User | null;
  loading: boolean;
  signIn: (name: string) => Promise<void>;
  signOut: () => void;
  togglePermissions: () => void;
};
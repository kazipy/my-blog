import { create } from "zustand";
import type { User } from "../types";

type UserStore = {
  user: User | null;
  loading: boolean;
  signIn: (name: string) => Promise<void>;
  signOut: () => void;
  togglePermissions: () => void;
};
export const useUserStore = create<UserStore>((set) => ({
  user: null,
  loading: false,
  signIn: async (name) => {
    set({ loading: true });
    await new Promise((resolve) => setTimeout(resolve, 350));
    set({ user: { name, permissions: "user" }, loading: false });
  },
  signOut: () => set({ user: null }),
  togglePermissions: () => set((state) => ({
    user: state.user ? { ...state.user, permissions: state.user.permissions === "admin" ? "user" : "admin" } : null,
  })),
}));
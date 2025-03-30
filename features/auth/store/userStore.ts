import { create } from "zustand";

// Define user type
export interface User {
  id: string;
  role: string;
  email: string;
  name: string;
}

// Define store state
type UserState = {
  user: User | null;
  setUser: (user: User) => void;
  clearUser: () => void;
};

// Create store with persistence
export const useUserStore = create<UserState>((set) => ({
  user: typeof window !== "undefined" ? JSON.parse(localStorage.getItem("user") || "null") : null,

  setUser: (user) => {
    localStorage.setItem("user", JSON.stringify(user)); // Persist user
    set({ user });
  },

  clearUser: () => {
    localStorage.removeItem("user"); // Remove from storage
    set({ user: null });
  },
}));

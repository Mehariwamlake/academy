import { create } from "zustand";
import { persist } from "zustand/middleware";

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

// Create store with persistence using Zustand's persist middleware
export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      clearUser: () => set({ user: null }),
    }),
    {
      name: "user", // name in localStorage
    }
  )
);

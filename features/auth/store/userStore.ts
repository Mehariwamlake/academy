// store/userStore.ts
import { create } from "zustand";

export interface User {
  id: string;
  role: string;
  email: string;
  name: string;
}

type UserState = {
  user: User | null;
  setUser: (user: User) => void;
  clearUser: () => void;
};

export const useUserStore = create<UserState>((set) => ({
  user: null,  // Initial state, no user is set by default
  setUser: (user) => set({ user }),  // Action to set the user
  clearUser: () => set({ user: null }),  // Action to clear the user
}));

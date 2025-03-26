import { getCurrentUser } from "@/features/auth/nextjs/currentUser";

export const fetchUser = async () => {
  try {
    return await getCurrentUser();
  } catch (error) {
    console.error("Failed to fetch user:", error);
    return null;
  }
};

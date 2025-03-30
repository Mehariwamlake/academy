
import { useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { useEffect, useState } from "react";
import { fetchUser } from "@/features/auth/fetchUser";

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}
export const useUserRole = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isFetching, setIsFetching] = useState(true);
  console.log(isFetching, user)
  
    useEffect(() => {
      const loadUser = async () => {
        const currentUser = await fetchUser();
        setUser(currentUser);
        setIsFetching(false);
      };
      
      loadUser();
    }, []);

  const userData = useQuery(api.users.getUser, {
    userId: user?.id || "",
  });

  const isLoading = userData === undefined;

  return {
    isLoading,
    isInterviewer: userData?.role === "interviewer",
    isCandidate: userData?.role === "candidate",
    isInstructor: userData?.role === "instructor",
  };
};

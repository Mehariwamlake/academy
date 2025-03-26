"use client";

import { useEffect, useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Loader2 } from "lucide-react";
import { getCurrentUser } from "@/features/auth/nextjs/currentUser";

interface User {
  id: string;
  email: string;
  name: string;
}

function SyncUserButton() {
  const syncUser = useMutation(api.users.syncUser); // Convex mutation
  const [user, setUser] = useState<User | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isFetched, setIsFetched] = useState(false);
  console.log(user)
  useEffect(() => {
    const fetchAndSyncUser = async () => {
      try {
        const currentUser = await getCurrentUser();
        if (currentUser) {
          setUser(currentUser);
          setIsSyncing(true);
          await syncUser({
            userId: currentUser.id,
            email: currentUser.email,
            name: currentUser.name,
          });
        }
      } catch (error) {
        console.error("Failed to fetch/sync user:", error);
      } finally {
        setIsSyncing(false);
        setIsFetched(true);
      }
    };

    fetchAndSyncUser();
  }, [syncUser]);

  return (
    <button
      disabled={isSyncing || !isFetched}
      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2"
    >
      {isSyncing ? <Loader2 className="w-4 h-4 animate-spin" /> : "User Synced"}
    </button>
  );
}

export default SyncUserButton;

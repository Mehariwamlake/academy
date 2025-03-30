"use client";

import ActionCard from "@/features/interview/components/ActionCard";
import { QUICK_ACTIONS } from "@/features/interview/actions/interviewQuestions";
import { useQuery } from "convex/react";
import { useEffect, useState } from "react";
import { api } from "../../../../../convex/_generated/api";
import { useRouter } from "next/navigation";
import MeetingModal from "@/features/interview/components/MeetingModal";
import { Loader2Icon } from "lucide-react";
import MeetingCard from "@/features/interview/components/MeetingCard";
import { useUserStore } from "@/features/auth/store/userStore";
import { fetchUser } from "@/features/auth/fetchUser";

export default function Home() {
  const router = useRouter();
  const { user, setUser, clearUser } = useUserStore();
  if (!user?.role){
    console.log('no user role')
  }
 

  const interviews = useQuery(
    api.interviews.getMyInterviews, 
    user?.id ? { userId: user.id } : "skip"
  );
  
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<"start" | "join">();
  
  useEffect(() => {
    const fetchUserData = async () => {
      const fetchedUser = await fetchUser(); // Replace with your fetch logic

      if (fetchedUser) {
        setUser(fetchedUser); // Set the user if valid
      } else {
        clearUser(); // Clear user if fetchedUser is null or invalid
      }
    };

    fetchUserData();

    return () => {
      clearUser();  // Clear user data on component unmount
    };
  }, [setUser, clearUser]);

  const handleQuickAction = (title: string) => {
    switch (title) {
      case "New Call":
        setModalType("start");
        setShowModal(true);
        break;
      case "Join Interview":
        setModalType("join");
        setShowModal(true);
        break;
      default:
        router.push(`/interview/${title.toLowerCase()}`);
    }
  };



  return (
    <div className="container max-w-7xl mx-auto p-6">
      {/* WELCOME SECTION */}
      <div className="rounded-lg bg-card p-6 border shadow-sm mb-10">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
          Welcome back!
        </h1>
        <p className="text-muted-foreground mt-2">
          {user?.role ==="admin" 
            ? "Manage your interviews and review candidates effectively"
            : "Access your upcoming interviews and preparations"}
        </p>
      </div>

      {user?.role ==="admin"  ? (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {QUICK_ACTIONS.map((action) => (
              <ActionCard
                key={action.title}
                action={action}
                onClick={() => handleQuickAction(action.title)}
              />
            ))}
          </div>

          <MeetingModal
            isOpen={showModal}
            onClose={() => setShowModal(false)}
            title={modalType === "join" ? "Join Meeting" : "Start Meeting"}
            isJoinMeeting={modalType === "join"}
          />
        </>
      ) : (
        <>
          <div>
            <h1 className="text-3xl font-bold">Your Interviews</h1>
            <p className="text-muted-foreground mt-1">View and join your scheduled interviews</p>
          </div>

          <div className="mt-8">
            {interviews === undefined ? (
              <div className="flex justify-center py-12">
                <Loader2Icon className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : interviews.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {interviews.map((interview) => (
                  <MeetingCard key={interview.userId} interview={interview} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                You have no scheduled interviews at the moment
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

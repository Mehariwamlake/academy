"use client";

import LoaderUI from "@/features/interview/components/LoaderUI";
import MeetingRoom from "@/features/interview/components/MeetingRoom";
import MeetingSetup from "@/features/interview/components/MeetingSetup";
import useGetCallById from "@/features/interview/actions/useGetCallById";

import { StreamCall, StreamTheme } from "@stream-io/video-react-sdk";
import { useParams } from "next/navigation";
import { useState } from "react";
import { getCurrentUser } from "@/features/auth/nextjs/currentUser";

function MeetingPage() {
  const { id } = useParams();
  const  user  = getCurrentUser();
  const { call, isCallLoading } = useGetCallById(id || "");

  const [isSetupComplete, setIsSetupComplete] = useState(false);

  if (!user || isCallLoading) return <LoaderUI />;

  if (!call) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p className="text-2xl font-semibold">Meeting not found</p>
      </div>
    );
  }

  return (
    <StreamCall call={call}>
      <StreamTheme>
        {!isSetupComplete ? (
          <MeetingSetup onSetupComplete={() => setIsSetupComplete(true)} />
        ) : (
          <MeetingRoom />
        )}
      </StreamTheme>
    </StreamCall>
  );
}
export default MeetingPage;

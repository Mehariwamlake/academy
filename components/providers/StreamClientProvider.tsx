"use client";

import { ReactNode, useEffect, useState } from "react";
import { StreamVideoClient, StreamVideo } from "@stream-io/video-react-sdk";

import LoaderUI from "../../features/interview/components/LoaderUI";
import { streamTokenProvider } from "@/app/actions/stream.actions";
import { fetchUser } from "@/features/auth/fetchUser";

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

const StreamVideoProvider = ({ children }: { children: ReactNode }) => {
  const [streamVideoClient, setStreamVideoClient] = useState<StreamVideoClient>();
  const [user, setUser] = useState<User | null>(null);
  const [isFetching, setIsFetching] = useState(true);
  console.log(isFetching)

  useEffect(() => {
    const loadUser = async () => {
      const currentUser = await fetchUser();
      setUser(currentUser);
      setIsFetching(false);
    };
    
    loadUser();
  }, []);


  useEffect(() => {
    if ( !user) return;

    const client = new StreamVideoClient({
      apiKey: process.env.NEXT_PUBLIC_STREAM_API_KEY!,
      user: {
        id: user.id,
        name: user.name || "" + "" || user?.id,
        image: user?.role,
      },
      tokenProvider: streamTokenProvider,
    });

    setStreamVideoClient(client);
  }, [user]);

  if (!streamVideoClient) return <LoaderUI />;

  return <StreamVideo client={streamVideoClient}>{children}</StreamVideo>;
};

export default StreamVideoProvider;

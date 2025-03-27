'use client'
import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { LogOutButton } from "@/features/auth/nextjs/components/LogOutButton"

import Link from "next/link"
import SyncUserButton from "./bu"
import { useUserStore } from "@/features/auth/store/userStore"
import { useEffect } from "react"
import { fetchUser } from "@/features/auth/fetchUser"

export default function HomePage() {
  const { user, setUser, clearUser } = useUserStore();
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

  if (!user) return <div>Loading...</div>;
  
  
  return (
    <div className="container mx-auto p-4">
      <div>
        <h2>User Dashboard</h2>
        <SyncUserButton  />
      </div>
      {user == null ? (
        <div className="flex gap-4">
          <Button asChild>
            <Link href="/sign-in">Sign In</Link>
          </Button>
          <Button asChild>
            <Link href="/sign-up">Sign Up</Link>
          </Button>
        </div>
      ) : (
        <Card className="max-w-[500px] mt-4">
          <CardHeader>
            <CardTitle>User: {user.name}</CardTitle>
            <CardDescription>Role: {user.role}</CardDescription>
          </CardHeader>
          <CardFooter className="flex gap-4">
            <Button asChild variant="outline">
              <Link href="/private">Private Page</Link>
            </Button>
            {user.role === "admin" && (
              <Button asChild variant="outline">
                <Link href="/admin">Admin Page</Link>
              </Button>
            )}
            <LogOutButton />
          </CardFooter>
        </Card>
      )}
    </div>
  )
}



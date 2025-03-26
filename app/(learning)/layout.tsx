
import { canAccessAdminPages } from "@/permissions/general"


import Link from "next/link"
import { ReactNode, Suspense } from "react"
import Image from "next/image";
import { getCurrentUser } from "@/features/auth/nextjs/currentUser";

export default function ConsumerLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <>
      <Navbar />
      {children}
    </>
  )
}

function Navbar() {
  return (
    <header className="flex h-12 shadow bg-background z-10 gap-4">
      <nav className="flex gap-4 container">
        {/* Logo */}
      <Link href="/" className="flex-shrink-0">
        <Image
          src="/logo.png"
          height={70}
          width={150}
          alt="logo"
          className="object-contain max-h-12 sm:max-h-16"
        />
      </Link>
        <Suspense>
          
            <AdminLink />
            <Link
              className="hover:bg-accent/10 flex items-center px-2"
              href="/courses"
            >
              
              My Courses
            </Link>

            <Link
              className="hover:bg-accent/10 flex items-center px-2"
              href="/workspaces"
            >
              Work Space
            </Link>
            <Link
              className="hover:bg-accent/10 flex items-center px-2"
              href="/purchases"
            >
              Purchase History
            </Link>
            <Link
              className="hover:bg-accent/10 flex items-center px-2"
              href="/interview"
            >
              Interview
            </Link>
            <Link
              className="hover:bg-accent/10 flex items-center px-2"
              href="/dashboard"
            >
              Dashboard
            </Link>
            <Link
              className="hover:bg-accent/10 flex items-center px-2"
              href="/leaderboard"
            >
              Leaderboard
            </Link>
            
          
        </Suspense>
       
      </nav>
    </header>
  )
}

async function AdminLink() {
  const user = await getCurrentUser()
  if (!canAccessAdminPages(user!)) return null

  return (
    <Link className="hover:bg-accent/10 flex items-center px-2" href="/admin">
      Admin
    </Link>
  )
}

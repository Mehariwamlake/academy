import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import Topbar from "@/components/layout/Topbar";
import Sidebar from "@/components/layout/Sidebar";
import { isTeacher } from "@/lib/teacher";

const InstructorLayout = ({ children }: { children: React.ReactNode }) => {
  const { userId } = auth()
  console.log(userId)
  if (!userId) {
    return redirect("/sign-in")
  }
  if (!isTeacher(userId)) {
    return  redirect("/")
  }
  
  return (
    <div className="h-full flex flex-col">
      <Topbar />
      <div className="flex-1 flex">
        <Sidebar />
        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
};

export default InstructorLayout;

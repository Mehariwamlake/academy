
import { redirect } from "next/navigation";
import AvatarDialog from "./AvatarDialog";
import { getCurrentUser } from "@/features/auth/nextjs/currentUser";

export async function ChangeAvatarDialog() {
  const user = await getCurrentUser();
  const userId = user?.id
  if (!userId) {
    return redirect("/");
  }
  
  

  return (
    <AvatarDialog xp={12} image={userId} />
  );
}

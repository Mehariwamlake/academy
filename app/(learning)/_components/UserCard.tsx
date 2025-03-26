
import { Button } from "@/components/ui/button";
import { ArrowRight} from "lucide-react";



const UserCard = () => {
 
 
  


  return (
    <div className="bg-secondary border-b gap-6 xl:gap-0 flex flex-col xl:flex-row p-6">
      
      <div className="flex flex-col gap-4 items-center flex-1">
        <Button
          className="w-full rounded-xl p-6 bg-transparent border-border flex justify-between hover:!scale-[1.01]"
          variant={"outline"}
        >
          <span>Earn 10 XP for watching one chapter</span>
          <ArrowRight className="hidden sm:block" />
        </Button>
        <Button
          className="w-full rounded-xl p-6 bg-transparent border-border flex justify-between hover:!scale-[1.01] animate-pulse cursor-not-allowed"
          disabled
          variant={"outline"}
        >
          <span>Earn 50 XP for solving a Quiz </span>
          <ArrowRight className="hidden sm:block" />
        </Button>
      </div>
    </div>
  );
};

export default UserCard;

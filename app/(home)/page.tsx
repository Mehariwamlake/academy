import Encryption from "@/features/home/components/Encryption";
import FaqList from "@/features/home/components/faq";
import HeroContent from "@/features/home/components/HeroContent";
import JoinOver from "@/features/home/components/Join-over";
import LearingPlatform from "@/features/home/components/learing-platform";
import Products from "@/features/home/components/Products";
import Skill_gain from "@/features/home/components/skill_gain";
import SlidesPerView from "@/features/home/components/slide_events";
import SyncUserButton from "./bu";
import Link from "next/link";

import { Users } from "lucide-react"


export default function Home() {


  return (
    <>
      <div className="flex flex-col dark:bg-transparent bg-[rgb(232,232,235)] ">
        <video

          autoPlay
          muted
          loop
          className="rotate-180 absolute top-[-340px]  h-full w-full left-0 z-[1] object-cover dark:opacity-35 dart:bg-transparent opacity-0"
        >
          <source src="/home/blackhole.webm" type="video/webm" />
        </video>
        <div className="pt-0 lg:pt-20 z-30">
          <HeroContent />


        </div>

        <Products />
        <SlidesPerView />
        <Skill_gain />
        <Encryption />



        <LearingPlatform />
        <FaqList />
        <JoinOver />
        <SyncUserButton />
      </div>
      <Link href="https://t.me/Techvision_eth">
        <button
          className="fixed bottom-4 right-2 inline-flex items-center justify-center overflow-hidden text-sm font-medium text-white rounded-md px-6 py-2.5 bg-gradient-to-r from-cyan-500 via-cyan-600 to-cyan-700 shadow-lg shadow-cyan-500/30 hover:shadow-cyan-700/40 transition-all duration-300"
        >
         <Users/>  Join Our Community
        </button>
      </Link>
      
    </>
  );
}

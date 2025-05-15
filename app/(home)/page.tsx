import Encryption from "@/features/home/components/Encryption";
import FaqList from "@/features/home/components/faq";
import HeroContent from "@/features/home/components/HeroContent";
import JoinOver from "@/features/home/components/Join-over";
import LearingPlatform from "@/features/home/components/learing-platform";
import Products from "@/features/home/components/Products";
import Skill_gain from "@/features/home/components/skill_gain";
import SlidesPerView from "@/features/home/components/slide_events";
import SyncUserButton from "./bu";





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
        <div className="pt-20 z-30">
          <HeroContent />


        </div>

        <SlidesPerView />
        <Skill_gain />
        <Encryption />


        <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-20 text-center">
          Courses
        </h1>
        <Products />
        <LearingPlatform />
        <FaqList />
        <JoinOver />
        <SyncUserButton />
      </div>
    </>
  );
}

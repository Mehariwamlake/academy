import { Button } from "../../../components/ui/button";
import { FaPlay } from "react-icons/fa6";
import {
  Dialog,
  DialogContent,

  DialogHeader,
  DialogTrigger,
} from "@/components/ui/dialog";
import Image from "next/image";
import Link from "next/link";

interface CourseCardProps {
  id: string;
  image: string;
  subtitle: string;
  title: string;

  instructor: string;


  price: number;

  updatedAt: Date;

}


const Home_CourseCard = ({ image, price, id, title,subtitle }: CourseCardProps) => {
  return (
    <Link href={`/courses/${id}/overview`}>
    <Dialog>
      <div className="overflow-hidden rounded-2xl border group cursor-pointer w-[375px] bg-[#00d38d]">
        <div className="w-[375px] h-[260px] overflow-hidden">
          <Image
            height={540}
            width={960}
            className="w-full h-full object-cover duration-200 group-hover:scale-105"
            src={image}
            alt="image"
          />
        </div>
        <div className="p-4 bg-accent/50">
          <h1 className="font-semibold text-xl">{title}</h1>
          <h2 className="text-sm text-foreground/90">21</h2>
          <p className="text-sm text-muted-foreground mt-1 font-light">
            {subtitle}
          </p>
          <div className="flex mt-4 gap-2 items-center">
            <DialogTrigger asChild>
              <Button
                variant="secondary"
                size={"icon"}
                className="rounded-xl hover:bg-accent/50 hover:text-muted-foreground"
              >
                <FaPlay className="text-xl xl:text-[12px]" />
              </Button>
            </DialogTrigger>
            <Link
              href={`/courses/${id}/overview`}
              
              className="rounded-xl hover:bg-accent/50 hover:text-muted-foreground"
            >
              View Course
            </Link>
            <p className="text-muted-foreground font-light text-sm">
              12 Lessons
            </p>
            <p className="text-muted-foreground font-light text-sm">{price} birr</p>
          </div>
        </div>
      </div>
      <DialogContent className="p-0 max-w-none h-[80vh] w-[80vw] overflow-hidden">
        <DialogHeader>
          <iframe
          
            width="560"
            height="315"
            src="https://www.youtube.com/watch?v=CwnrLa_qMfE"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="w-full h-full"
          ></iframe>
        </DialogHeader>
      </DialogContent>
    </Dialog>
    </Link>
  );
};

export default Home_CourseCard;

import Marquee from 'react-fast-marquee';
import Image from 'next/image';

  const courses2 = [
    {
      title: "Artificial Intelligence",
      image:
        "https://plus.unsplash.com/premium_photo-1720287601920-ee8c503af775?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    // {
    //   title: "IT & Software ",
    //   image:
    //     "https://plus.unsplash.com/premium_photo-1663012876180-86a7fc80ca86?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjF8fElUJTIwJTI2JTIwU29mdHdhcmV8ZW58MHx8MHx8fDA%3D",
    // },
    {
      title: "Events",
      image:
        "https://images.unsplash.com/photo-1504805572947-34fad45aed93?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8d2Vic2l0ZXxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      title: "Digital Marketing",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGRpZ2l0YWwlMjBtYXJrZXRpbmd8ZW58MHx8MHx8fDA%3D",
    },
    {
      title: "Price",
      image:
        "https://images.pexels.com/photos/1888026/pexels-photo-1888026.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      title: "Python",
      image:
        "https://images.pexels.com/photos/11035474/pexels-photo-11035474.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      title: "Health & Fitness",
      image:
        "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fEZpdG5lc3N8ZW58MHx8MHx8fDA%3D",
    },
    {
      title: "Teaching & Academics",
      image:
        "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dGVhY2hpbmd8ZW58MHx8MHx8fDA%3D",
    },
  ];
  interface courseProps {
    image: string;
    title: string;
  }

  const CourseImage = ({ course }: { course: courseProps }) => {
    return (
      <div className="w-full h-[260px] rounded-xl border-2 !mx-4 group relative overflow-hidden">
        <span className="opacity-0 duration-300 group-hover:opacity-100 absolute z-50 bottom-0 left-0 text-foreground bg-background px-4 py-2 text-lg rounded-tr-xl">
          {course.title}
        </span>
        <Image
          width={1000}
          height={500}
          src={course.image}
          alt="image"
          className="h-full w-full object-cover"
        />
      </div>
    );
  };
export default function SlidesPerView() {
    return (
        <section className="flex flex-col items-center justify-center h-full gap-6 py-14 w-screen">

            <Marquee
                pauseOnClick={true}


                gradientWidth={250}
                speed={30}
                direction="right"
            >
                {courses2.map((item, index) => (
                    <CourseImage course={item} key={index} />
                ))}
            </Marquee>
        </section>
    )
}
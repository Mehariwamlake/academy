import React from "react";
import VideoPlayer from "./_components/VideoPlayer";
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { getSection } from "@/app/actions/get-section";
import { Banner } from "@/components/ui/banner";
import Preview from "@/components/Preview";
import CourseEnrollButton from "./_components/CourseEnrollButton";
import CourseProgressButton from "./_components/CourseProgressButton";
import Chatbot from "@/components/Chatbot/chatbot";
import CodeEditor from "@/app/editor/_components/codeEditor";

interface ChapterProps {
  params: {
    sectionId: string;
    courseId: string;
  };
}

const Page = async ({ params }: ChapterProps) => {
  const { userId } = auth();
  if (!userId) {
    return redirect("/");
  }

  const { section, Course, nextSection, userprogress, purchase } =
    await getSection({
      userId,
      sectionId: params.sectionId,
      courseId: params.courseId,
    });

  if (!section || !Course) {
    return redirect("/");
  }

  const isLocked = !section.isFree && !purchase;
  const completeOnEnd = !!purchase && !userprogress?.isCompleted;

  return (
    <div className="h-full w-full md:container overflow-auto md:mt-20">
      {userprogress?.isCompleted && (
        <Banner label="You already completed this chapter" variant="success" />
      )}
      {isLocked && (
        <Banner
          label="You need to purchase this course to watch this chapter."
          variant="warning"
        />
      )}

      <div className="flex flex-col mx-auto !pb-10">
        <div className="pb-4 md:pb-6 w-full">
          <VideoPlayer
            url={section.videoUrl || ""}
            isLocked={isLocked}
            nextChapterId={nextSection?.id}
            chapterId={params.sectionId}
            completeOnEnd={completeOnEnd}
            courseId={params.courseId}
          />
        </div>
        <div className="py-4 flex flex-col">
          <div className="flex flex-col md:flex-row items-center justify-between mb-2 px-0 md:px-4 gap-2">
            <h2 className="text-2xl font-semibold">{section.title}</h2>
            {purchase ? (
              <CourseProgressButton
                sectionId={params.sectionId}
                courseId={params.courseId}
                nextSectionId={nextSection?.id}
                isCompleted={!!userprogress?.isCompleted}
              />
            ) : (
              <CourseEnrollButton
                courseId={params.courseId}
                price={Course.price!}
              />
            )}
          </div>
          <Preview value={section.description!} />
          <CodeEditor />
          <Chatbot />
        </div>
      </div>
    </div>
  );
};

export default Page;

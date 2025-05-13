"use client";

import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { ActionButton } from "@/components/ActionButton";
import { Button } from "@/components/ui/button";
import Preview from "@/components/Preview";
import EditorPanel from "@/features/workspace/components/EditorPanel";
import OutputPanel from "@/features/workspace/components/OutputPanel";
import { YouTubeVideoPlayer } from "@/features/lessons/components/YouTubeVideoPlayer";
import { CheckSquare2Icon, LockIcon, XSquareIcon } from "lucide-react";
import Link from "next/link";
import useIsSmallScreen from "@/hooks/useIsSmallScreen";
import { updateLessonCompleteStatus } from "@/features/lessons/actions/userLessonComplete";

interface Lesson {
  id: string;
  name: string;
  youtubeVideoId: string;
  description?: string;
  sectionId: string;
  order: number;
}


export default function LessonContent({
  lesson,
  canView,
  canUpdate,
  isComplete,
  courseId,
}: {
  lesson: Lesson;
  canView: boolean;
  canUpdate: boolean;
  isComplete: boolean;
  courseId: string;
}) {
  const isSmallScreen = useIsSmallScreen();

  return (
    <div className="my-4 flex flex-col gap-4 w-full">
      <div className="aspect-video">
        {canView ? (
          <YouTubeVideoPlayer
            videoId={lesson.youtubeVideoId}
            onFinishedVideo={
              !isComplete && canUpdate
                ? () => updateLessonCompleteStatus(lesson.id, true)
                : undefined
            }
          />
        ) : (
          <div className="flex items-center justify-center bg-primary text-primary-foreground h-full w-full">
            <LockIcon className="size-16" />
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-start gap-4">
          <h1 className="text-2xl font-semibold">{lesson.name}</h1>
          <div className="flex gap-2 justify-end">
            <LessonNavButton type="prev" lesson={lesson} courseId={courseId}>
              Previous
            </LessonNavButton>
            {canUpdate && (
              <ActionButton
                action={() => updateLessonCompleteStatus(lesson.id, !isComplete)}
                variant="outline"
              >
                <div className="flex gap-2 items-center">
                  {isComplete ? (
                    <>
                      <CheckSquare2Icon /> Mark Incomplete
                    </>
                  ) : (
                    <>
                      <XSquareIcon /> Mark Complete
                    </>
                  )}
                </div>
              </ActionButton>
            )}
            <LessonNavButton type="next" lesson={lesson} courseId={courseId}>
              Next
            </LessonNavButton>
          </div>
        </div>

        <ResizablePanelGroup
          direction="horizontal"
          className="min-h-[200px] max-w-screen-2xl rounded-lg border"
        >
          <ResizablePanel defaultSize={isSmallScreen ? 0 : 50}>
            {canView ? (
              lesson.description && <Preview value={lesson.description} />
            ) : (
              <p>This lesson is locked. Please purchase the course to view it.</p>
            )}
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={isSmallScreen ? 100 : 50}>

            <EditorPanel />
            <OutputPanel />
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );
}



// 👇 Example button handler (reuse your existing getNextLesson/getPreviousLesson functions)
function LessonNavButton({
  children,
  lesson,
  courseId,

}: {
  children: React.ReactNode;
  lesson: { id: string; sectionId: string; order: number };
  courseId: string;
  type: "prev" | "next";
}) {
  const href = `/courses/${courseId}/lessons/${lesson.id}`; // replace with next/prev
  return (
    <Button variant="outline" asChild>
      <Link href={href}>{children}</Link>
    </Button>
  );
}

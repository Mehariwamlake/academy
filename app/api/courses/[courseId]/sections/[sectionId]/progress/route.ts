import { db } from "@/lib/db";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (
  req: NextRequest,
  { params }: { params: { courseId: string; sectionId: string } }
) => {
  try {
    const { userId } = auth();
    const { isCompleted } = await req.json();

    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { courseId, sectionId } = params;

    const course = await db.course.findUnique({
      where: {
        id: courseId,
      },
    });

    if (!course) {
      return new NextResponse("Course Not Found", { status: 404 });
    }

    const section = await db.section.findUnique({
      where: {
        id: sectionId,
        courseId,
      },
    });

    if (!section) {
      return new NextResponse("Section Not Found", { status: 404 });
    }

    let progress = await db.progress.findUnique({
      where: {
        studentId_sectionId: {
          studentId: userId,
          sectionId,
        },
      },
    });

    if (progress) {
      progress = await db.progress.update({
        where: {
          studentId_sectionId: {
            studentId: userId,
            sectionId,
          },
        },
        data: {
          isCompleted,
        },
      });
    } else {
      progress = await db.progress.create({
        data: {
          studentId: userId,
          sectionId,
          isCompleted,
        },
      });
    }

    return NextResponse.json(progress, { status: 200 });
  } catch (err) {
    console.log("[sectionId_progress_POST]", err);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
};
export async function PUT(req: Request, { params }:{ params: { courseId: string, sectionId: string }}) {
  try {
    const { userId } = auth();
    const { isCompleted } = await req.json();

    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const user = await clerkClient.users.getUser(userId);
    const xp = user.publicMetadata.xp as number || 0;

    const userProgress = await db.progress.upsert({
      where: {
        studentId_sectionId: {
          studentId: userId,
          sectionId: params.sectionId
        }
      },
      update: {
        isCompleted
      },
      create: {
        studentId: userId,
        sectionId: params.sectionId,
        isCompleted
      }
    })

    if (isCompleted === true) {
      await clerkClient.users.updateUserMetadata(userId, {
        publicMetadata: {
          xp: xp+10
        }
      })
    } else if(isCompleted === false) {
      await clerkClient.users.updateUserMetadata(userId, {
        publicMetadata: {
          xp: xp-10
        }
      })
    }

    return NextResponse.json(userProgress);
  } catch (error) {
    console.log("[CHAPTER_ID_PROGRESS]", error);
    return new NextResponse("Internal Error", { status: 500 })

  }
}
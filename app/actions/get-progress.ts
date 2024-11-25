import {db} from "@/lib/db"


const getProgress = async(
    userId: string,
    courseId: string,

): Promise<number> => {
    try {
        const publishedsections = await db.section.findMany({
            where: {
                courseId,
                isPublished: true,
            },
            select: { 
                id: true,
            }
        });
        const publishedChaptersIds = publishedsections.map((chapter) => chapter.id)

        const completedSections = await db.progress.count({
            where: {
                studentId: userId,
                sectionId: {
                    in: publishedChaptersIds,
                
            },
            isCompleted: true,
        }
      
    })
    const progressPercentage = (completedSections / publishedChaptersIds.length) * 100;
    return progressPercentage;
} catch (error) {
    console.error("[GET_PROGRESS]:", error);
    return 0;
    }}
export default getProgress;
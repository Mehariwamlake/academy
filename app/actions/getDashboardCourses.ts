import {Course, Category, Section} from "@prisma/client"
import { db } from "@/lib/db"
import getProgress from "./get-progress"

export type CourseWithProgressWithCategory = Course & {
    category: Category | null;
    sections: Section[];
    progress: number | null;
}
type DashboardCourses = {
    completedCourses: CourseWithProgressWithCategory[];
    coursesInProgress: CourseWithProgressWithCategory[];
  }

export const getDashboardCourses = async (userId: string): Promise<DashboardCourses> => {
    try {
        const purchasedCourses = await db.purchase.findMany({
            where: {
                customerId: userId,
            },
            select: {
                course: {
                    include: {
                        category: true,
                        sections: {
                            where: {
                                isPublished: true,
                            },
                        },
                    },
                },
            },
        });

        const courses = purchasedCourses.map((purchase) => purchase.course) as CourseWithProgressWithCategory[];

        for (const course of courses) {
            const progress = await getProgress(userId, course.id);
            course["progress"] = progress;
        }
        const completedCourses = courses.filter((course) => course.progress === 100)
        const coursesInProgress = courses.filter((course) => (course.progress ?? 0) < 100)
    
        return {
            completedCourses,
            coursesInProgress,
        }
    } catch (error) {
        console.error("[GET_DASHBOARD_COURSES]:", error);
        return {
            completedCourses: [],
            coursesInProgress: [],
        }
    }
}
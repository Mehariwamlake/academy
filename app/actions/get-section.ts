import { db } from "@/lib/db"
import { Section } from "@prisma/client"


interface GetSectionProps {
    userId: string;
    courseId: string;
    sectionId: string;
};

export const getSection = async ({
    userId,
    courseId,
    sectionId,
}: GetSectionProps) => {
    try {
        const purchase = await db.purchase.findUnique({
            where: {
                customerId_courseId: {
                    customerId: userId,
                    courseId,
                },
            },
        });
        console.log("Purchase:", purchase);
        const Course = await db.course.findUnique({
            where: {
                id: courseId,
                isPublished: true,
            },
            select: {
                price: true,
            }
        });
        const section = await db.section.findUnique({
            where: {
                id: sectionId,
                isPublished: true,
            },
        });
        if (!section || !Course) {
            throw new Error("Section not found");
        }
        let nextSection: Section | null = null;

        if (section.isFree || purchase) {
            nextSection = await db.section.findFirst({
                where: {
                    courseId,
                    isPublished: true,
                    position: {
                        gt: section.position,
                    }
                },
                orderBy: {
                    position: "asc",
                },
            });
        }
        const userprogress = await db.progress.findFirst({
            where: {
                studentId: userId,
                sectionId,
            },
        })
        return { section, nextSection, userprogress, purchase, Course, };
    } catch (error) {
        console.error("[GET_SECTION]:", error);
        return { section: null, nextSection: null, userprogress: null, purchase: null, Course: null, };
    }
}
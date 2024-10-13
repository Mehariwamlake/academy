export const isTeacher = (userId?: string | null) => {
    return userId === process.env.Next_PUBLIC_TEACHER_USER_ID;
}
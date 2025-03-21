export function getUserCourseAccessGlobalTag() {
    return "userCourseAccess";
  }
  
  export function getUserCourseAccessIdTag({
    courseId,
    userId,
  }: {
    courseId: string;
    userId: string;
  }) {
    return `userCourseAccess_course:${courseId}_user:${userId}`;
  }
  
  export function getUserCourseAccessUserTag(userId: string) {
    return `userCourseAccess_user:${userId}`;
  }
  
  export function revalidateUserCourseAccessCache({
    courseId,
    userId,
  }: {
    courseId: string;
    userId: string;
  }) {
    // Remove course-user access cache
    localStorage.removeItem(getUserCourseAccessIdTag({ courseId, userId }));
  
    // Optionally, remove all user course access cache
    localStorage.removeItem(getUserCourseAccessUserTag(userId));
  
    // Optionally, remove global cache for all user-course accesses
    localStorage.removeItem(getUserCourseAccessGlobalTag());
  }
  
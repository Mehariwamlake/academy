export function getCourseGlobalTag() {
    return "courses";
  }
  
  export function getCourseIdTag(id: string) {
    return `course_${id}`;
  }
  
  export function revalidateCourseCache(id: string) {
    // Remove course-specific cache
    localStorage.removeItem(getCourseIdTag(id));
  
    // Optionally, remove global cache for all courses
    localStorage.removeItem(getCourseGlobalTag());
  }
  
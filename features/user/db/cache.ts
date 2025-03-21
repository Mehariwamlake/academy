export function getUserGlobalTag() {
    return "users";
  }
  
  export function getUserIdTag(id: string) {
    return `user_${id}`;
  }
  
  export function revalidateUserCache(id: string) {
    // Remove user-specific cache
    localStorage.removeItem(getUserIdTag(id));
  
    // Optionally, remove global cache for all users
    localStorage.removeItem(getUserGlobalTag());
  }
  
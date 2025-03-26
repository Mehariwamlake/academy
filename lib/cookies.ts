export type Cookies = {
    // Set a cookie with various options (secure, httpOnly, etc.)
    set: (
      key: string, 
      value: string, 
      options: {
        secure?: boolean;    // If the cookie should be sent over HTTPS only
        httpOnly?: boolean;  // If the cookie should only be accessed by the server
        sameSite?: "strict" | "lax"; // Control cross-origin request behavior
        expires?: number;    // Set an expiration timestamp for the cookie
      }
    ) => void;
  
    // Get a cookie by its key, returns an object with name and value, or undefined if not found
    get: (key: string) => { name: string; value: string | undefined  } | undefined;
  
    // Delete a cookie by its key
    delete: (key: string) => void;
  };
  
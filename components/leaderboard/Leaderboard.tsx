'use client';

import React, { useEffect, useState } from "react";

// Define the types for the user data
interface User {
  id: string;
  name: string;
  xp: number;
}

const Leaderboard = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Fetch users and their XP
  const fetchLeaderboard = async () => {
    try {
      const response = await fetch("/api/leaderboard"); // Call the API endpoint we created
      const data: User[] = await response.json();
      setUsers(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching leaderboard data:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  return (
    <div className="p-6 max-w-3xl mx-auto bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-700 text-white rounded-lg shadow-lg">
      <h2 className="text-3xl font-semibold text-center mb-6">
        🏆 Leaderboard
      </h2>
      <p className='text-muted-foreground md:text-lg m-4 text-white'>
        Welcome to the leaderboard! Check out the top performers and see where you rank. Compete, climb the ranks, and show off your achievements!
      </p>

      {loading ? (
        <div className="flex justify-center items-center">
          <div className="w-12 h-12 border-t-4 border-white border-solid rounded-full animate-spin"></div>
        </div>
      ) : (
        <ul className="space-y-4">
          {users.map((user, index) => (
            <li
              key={user.id}
              className="flex justify-between items-center p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition-all duration-300"
            >
              <div className="flex items-center">
                <span className="text-xl font-bold text-primary mr-4">#{index + 1}</span>
                <span className="text-lg">{user.name}</span>
              </div>
              <span className="text-xl font-medium">{user.xp} XP</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Leaderboard;

'use client';

import { useEffect, useState } from 'react';

// Define the types for the user data
interface User {
  id: string;
  name: string;
  xp: number;
}

const medals = ['🥇', '🥈', '🥉'];

const Leaderboard = () => {
  const [users, setUsers] = useState<User[]>([]);

  // Dummy data for now; replace this with your fetch logic
  useEffect(() => {
    const dummyUsers: User[] = [
      { id: '1', name: 'Alice', xp: 3200 },
      { id: '2', name: 'Bob', xp: 2700 },
      { id: '3', name: 'Charlie', xp: 2300 },
      { id: '4', name: 'Daisy', xp: 1900 },
      { id: '5', name: 'Evan', xp: 1600 },
    ];

    // Sort users by XP descending
    const sorted = dummyUsers.sort((a, b) => b.xp - a.xp);
    setUsers(sorted);
  }, []);

  const maxXP = users[0]?.xp || 1;

  return (
    <div className="p-6 max-w-3xl mx-auto bg-transparent text-white rounded-2xl shadow-xl ">
      <h2 className="text-3xl font-semibold text-center mb-4">
        🏆 Leaderboard
      </h2>
      <p className="text-white/80 text-center md:text-lg mb-8">
        Welcome to the leaderboard! Compete, climb the ranks, and show off your achievements.
      </p>

      <div className="space-y-4">
        {users.map((user, index) => (
          <div
            key={user.id}
            className="flex items-center gap-4 bg-white/10 hover:bg-white/20 transition-colors p-4 rounded-xl shadow-inner"
          >
            <div className="text-2xl w-8 text-center">
              {medals[index] || index + 1}
            </div>
            <div className="flex-1">
              <div className="font-medium">{user.name}</div>
              <div className="w-full bg-white/20 h-2 rounded mt-1">
                <div
                  className="h-2 bg-green-400 rounded"
                  style={{
                    width: `${(user.xp / maxXP) * 100}%`,
                  }}
                />
              </div>
            </div>
            <div className="font-mono text-sm">{user.xp} XP</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Leaderboard;

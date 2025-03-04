'use client';


// Define the types for the user data
interface User {
  id: string;
  name: string;
  xp: number;
}

const Leaderboard = () => {


  // Fetch users and their XP
 

  return (
    <div className="p-6 max-w-3xl mx-auto bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-700 text-white rounded-lg shadow-lg">
      <h2 className="text-3xl font-semibold text-center mb-6">
        🏆 Leaderboard
      </h2>
      <p className='text-muted-foreground md:text-lg m-4 text-white'>
        Welcome to the leaderboard! Check out the top performers and see where you rank. Compete, climb the ranks, and show off your achievements!
      </p>

     
    </div>
  );
};

export default Leaderboard;

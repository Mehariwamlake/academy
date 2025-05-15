import Leaderboard from '@/features/leaderboard/components/Leaderboard'
import React from 'react'

const page = () => {
  return (
    <div className='min-h-[calc(100vh-80px)] md:min-h-screen flex items-center justify-center flex-col ml-8 mr-8 '>
    
      <Leaderboard />
    </div>
  )
}

export default page
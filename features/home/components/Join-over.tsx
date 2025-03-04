import React from 'react'
import { buttonVariants } from '../../../components/ui/button'
import Link from 'next/link'
import { cn } from '@/lib/utils'

function JoinOver() {
  return (
    <div className='bg-[#00d38d] rounded-3xl'>
        <h1 className='text-white text-xl md:text-6xl text-left py-20 pl-10 md:pl-20'>
            Join over 50 learners and start Learing HTML, CSS today!
        </h1>
        <div className='flex flex-row justify-center gap-4 mb-10 md:justify-start md:ml-20'>
            <button
              className={cn(
                buttonVariants({ variant: "outline" }),
                "w-auto duration-300 transition-all h-9 md:h-11  rounded-full md:px-8 px-3"
              )}
              
            >
              <Link href="/learning/dashboard" aria-label="Enroll Now!">
                Enroll Now!
              </Link>
            </button>
            <p className='text-[#F2F0EF] text-xl md:text-2xl'>
                only 30 spots left!
            </p>
        </div>
        
    </div>
  )
}

export default JoinOver
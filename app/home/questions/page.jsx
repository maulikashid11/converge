import { Button } from '@/components/ui/button'
import { Dot, MessageCircleQuestion, MessageCircleReply, SquarePen, ThumbsUp } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
    <div className='mx-5 sm:mx-10 lg:mx-30 py-10  '>
      <div className='flex flex-wrap justify-between items-center'>
        <div>
          <p className='text-2xl font-semibold'>All Questions</p>
          <p className='text-md text-gray-500 my-4'>Get answers from people who know</p>
        </div>
        <Button variant='secondary'><SquarePen /> Ask Question</Button>
      </div>
      <div className='my-5'>
        <Link href={"/home/questions/sdf"} className='flex gap-4 border-b border-gray-800 py-5'>
          <div className='relative min-w-7 h-7'>
            <Image className='rounded-full' fill alt='' src="https://miro.medium.com/v2/resize:fill:132:132/1*G8AjDNKe3_NBl14pXfJ2NA.jpeg" />
          </div>
          <div>
            <div className='flex '>
              <p className='text-sm text-gray-200'>Jessika Park</p>
              <p className='text-sm text-gray-400 flex '><Dot /> 3 hours ago</p>
            </div>
            <p className='text-lg font-semibold mt-1'>How do I optimize PostgreSQL queries with multiple JOINs?</p>
            <p className='text-sm text-gray-500 '>I have a query that joins 5 tables and it is taking over 3 seconds. What are the best strategies for optimization?</p>
            <div className='text-xs flex gap-5 mt-3'>
              <p className='flex gap-1'><ThumbsUp className='w-4 h-4' /> 9k</p>
              <p className='flex gap-1'><MessageCircleReply className='w-4 h-4' /> 200</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  )
}

export default page
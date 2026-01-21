import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { BookOpen, Check, Dot, Heart, MessageCircle, MessageCircleReply, Pointer, Reply, ThumbsUp } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

const page = () => {
  return (
    <div className=' mx-5 sm:mx-10 lg:mx-40 py-10 '>

      <div className='flex items-start flex-wrap justify-between'>
        <div className='flex items-center gap-2 mb-4'>
          <Image width={30} height={30} className='rounded-full' alt='' src={"https://miro.medium.com/v2/resize:fill:132:132/1*G8AjDNKe3_NBl14pXfJ2NA.jpeg"} />
          <p className='text-md'>Alex Mathers</p>
          <button className={"rounded-full px-4 py-1 bg-gray-800 cursor-pointer text-xs"} >Follow</button>
        </div>
          <p className='text-gray-400 text-xs'>Oct 14, 2025</p>
      </div>
      <div className='mb-4'>
        <h3 className='text-xl md:text-3xl font-bold mb-2'>Ten stupid simple behaviours that make people respect you more</h3>
        <p className='text-gray-400'>React Server Components represent a paradigm shift in how we think about building React applications...

          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      </div>
      <div className='text-xs flex gap-5 border-b border-gray-700 py-5'>
        <p className='flex gap-1'><ThumbsUp className='w-4 h-4' /> 9k</p>
        <p className='flex gap-1'><MessageCircleReply className='w-4 h-4' /> 200</p>

      </div>
      <div className='py-6'>
        <p className='text-xl font-semibold mb-8'>3 Answers</p>
        <div className='flex flex-col items-end'>
          <Textarea type={"text"} className={"mb-5"} placeholder="Add answer" />
          <Button className={"mb-5 text-sm "} variant='secondary'>Post Answer</Button>
        </div>
        <div>
          <div className='flex items-start gap-3 border-b border-gray-800'>
            <Image width={30} height={30} className='rounded-full' alt='' src={"https://miro.medium.com/v2/resize:fill:132:132/1*G8AjDNKe3_NBl14pXfJ2NA.jpeg"} />
            <div className=''>
              <div className='flex items-center gap-2 justify-between  mb-3'>
                <div className='flex items-center gap-2'>
                  <p className='text-md'>Alex Mathers</p>
                  <p className='text-gray-400 text-xs'>Oct 14, 2025</p>
                </div>
                <p className='flex items-center text-green-500 text-sm gap-2'><Check className='w-4 h-4 '/> Accepted answer</p>
              </div>
              <p className='text-sm text-gray-400'>This is a really insightful article! I have been struggling to understand when to use Server Components vs Client Components. Your explanation about data fetching on the server really cleared things up for me.</p>
              <div className='my-3 flex gap-5'>
                <p className='flex text-sm items-center gap-2'><Heart className='w-4 h-4' /> 345</p>
                <p className='flex text-sm items-center gap-2'><Reply className='w-4 h-4' /> Reply</p>
                <p className='flex text-sm items-center gap-2 text-gray-200 cursor-pointer'>Mark as accepted</p>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default page
import { Button } from '@/components/ui/button'
import { BookOpen, Clock, Hourglass, MessageCircle, Plus, ThumbsUp, Timer } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
    <div className='p-6 flex gap-5'>
      <div className='w-[70%]'>
        <div className='flex justify-between items-center pb-6'>
          <p className='text-sm'>Your Feed</p>
          <Button ><Plus /> New Post</Button>
        </div>
        <Link href={"/home/sdf"} className='block py-4 border-b border-gray-800'>
          <div className='flex items-center md:flex-row flex-col-reverse gap-5 '>
            <div className=''>
              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-2 mb-4'>
                  <div className='relative w-5 h-5 '>
                  <Image fill className='rounded-full ' alt='' src={"https://miro.medium.com/v2/resize:fill:132:132/1*G8AjDNKe3_NBl14pXfJ2NA.jpeg"} />
                  </div>
                  <p className='text-sm'>Alex Mathers</p>
                </div>
                <p className='text-xs flex gap-1 items-center text-gray-400'><BookOpen className='w-3 h-3'/> 2 min to read</p>
              </div>
              <div className='mb-4'>
                <h3 className='text-xl md:text-2xl font-bold mb-2'>Ten stupid simple behaviours that make people respect you more</h3>
                <p className='text-sm md:text-md text-gray-500'>I’ve learned a lot about human behaviour through years of awkwardness.</p>
              </div>
              <div className='text-xs flex gap-5'>
                <p className='text-gray-300'>Oct 14, 2025</p>
                <p className='flex gap-1'><ThumbsUp className='w-4 h-4' /> 9k</p>
                <p className='flex gap-1'><MessageCircle className='w-4 h-4' /> 200</p>
              </div>
            </div>
            <div>
              <img className='w-70 min-w-40' src={"/post.webp"} />
            </div>
          </div>
        </Link>

      </div>
      <div className='w-[30%]'>
        <div className='bg-gray-950 border border-gray-800 p-4 rounded-md'>
          <h3 className='text-md'>Popular this week</h3>
          <div className='py-5 border-b border-gray-800'>
            <p className='mb-3 text-sm'>Why I Switched from React to Svelte</p>
            <div className='text-xs flex gap-5'>
              <p className='flex gap-1'><ThumbsUp className='w-4 h-4' /> 9k</p>
              <p className='flex gap-1'><MessageCircle className='w-4 h-4' /> 200</p>
            </div>
          </div>
          <div className='py-5 border-b border-gray-800'>
            <p className='mb-3 text-sm'>Why I Switched from React to Svelte</p>
            <div className='text-xs flex gap-5'>
              <p className='flex gap-1'><ThumbsUp className='w-4 h-4' /> 9k</p>
              <p className='flex gap-1'><MessageCircle className='w-4 h-4' /> 200</p>
            </div>
          </div>
          <div className='py-5 border-b border-gray-800'>
            <p className='mb-3 text-sm'>Why I Switched from React to Svelte</p>
            <div className='text-xs flex gap-5'>
              <p className='flex gap-1'><ThumbsUp className='w-4 h-4' /> 9k</p>
              <p className='flex gap-1'><MessageCircle className='w-4 h-4' /> 200</p>
            </div>
          </div>
        </div>
        <div className='bg-gray-950 border border-gray-800 p-4 rounded-md'>
          <h3 className='text-md'>Popular tags</h3>
          <div className='flex flex-wrap gap-3 mt-3'>
            {
              [
                "React",
                "JavaScript",
                "TypeScript",
                "Node.js",
                "Python",
                "CSS",
                "Web Development",
                "Database",
              ].map((tag, index) => {
                return <p key={index} className='px-3  rounded-full bg-slate-800 text-slate-400 text-sm'>
                  {tag}
                </p>
              })
            }
          </div>
        </div>
      </div>

    </div>
  )
}

export default page
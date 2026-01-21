import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Users } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const page = () => {
  const categories = [
    "All",
    "Most Visited",
    "Internet Culture",
    "Games",
    "Q&As & Stories",
    "Movies & TV",
    "Technology",
    "Pop Culture",
    "Places & Travel",
    "Sports",
    "Business & Finance",
    "Fashion & Beauty",
    "News & Politics",
    "Education & Career",
    "Music",
    "Vehicles",
    "Home & Garden",
    "Food & Drinks",
    "Anime & Cosplay",
    "Humanities & Law",
    "Reading & Writing",
    "Art",
    "Sciences",
    "Collectibles & Other Hobbies",
    "Wellness",
    "Spooky",
    "Nature & Outdoors",
  ]
  return (
    <div className='p-6 '>
      <div className='flex flex-wrap justify-between items-center '>
        <div>
          <h1 className='text-2xl font-semibold '>Explore Communities</h1>
          <p className='text-gray-400 text-md my-2'>Join communities and connect with people who share your interests</p>
        </div>
        <Button variant='secondary'>Create Components</Button>
      </div>
      <Input className={"my-5 border-gray-700"} placeholder="Search communities..." />
      <div className='flex gap-4 flex-wrap border-b border-gray-800 pb-4'>
        {
          categories.map((category, index) => {
            return <Button key={index} variant='' className={"text-xs p-2 cursor-pointer"}>{category}</Button>
          })
        }
      </div>
      <div>
        <p className='text-gray-400 font-semibold text-md my-3'>Recommended for you</p>
        <div className='grid grid-cols-3 gap-3'>
          <Link href={'/home/community/srf'} className='p-3 rounded-md border border-gray-700'>
            <div className='flex items-center justify-between'>
              <div className='flex gap-3 items-center'>
                <div className='relative w-8 h-8'>
                  <Image className='rounded-full' fill src={"/post.webp"} />
                </div>
                <div>
                  <p className='text-sm'>Web development</p>
                  <p className='flex items-center mt-1 gap-2 text-sm text-gray-400'>
                    <Users className='w-4 h-4'/> 1222
                  </p>
                </div>
              </div>
              <Button className={"rounded-full text-xs "}>Join</Button>
            </div>
            <p className='text-[14px] text-gray-400 mt-3'>Discussions about HTML, CSS, JavaScript, and modern web frameworks</p>
          </Link>
          <Link href={'/home/community/srf'} className='p-3 rounded-md border border-gray-700'>
            <div className='flex items-center justify-between'>
              <div className='flex gap-3 items-center'>
                <div className='relative w-8 h-8'>
                  <Image className='rounded-full' fill src={"/post.webp"} />
                </div>
                <div>
                  <p className='text-sm'>Web development</p>
                  <p className='flex items-center mt-1 gap-2 text-sm text-gray-400'>
                    <Users className='w-4 h-4'/> 1222
                  </p>
                </div>
              </div>
              <Button className={"rounded-full text-xs "}>Join</Button>
            </div>
            <p className='text-[14px] text-gray-400 mt-3'>Discussions about HTML, CSS, JavaScript, and modern web frameworks</p>
          </Link>
          <Link href={'/home/community/srf'} className='p-3 rounded-md border border-gray-700'>
            <div className='flex items-center justify-between'>
              <div className='flex gap-3 items-center'>
                <div className='relative w-8 h-8'>
                  <Image className='rounded-full' fill src={"/post.webp"} />
                </div>
                <div>
                  <p className='text-sm'>Web development</p>
                  <p className='flex items-center mt-1 gap-2 text-sm text-gray-400'>
                    <Users className='w-4 h-4'/> 1222
                  </p>
                </div>
              </div>
              <Button className={"rounded-full text-xs "}>Join</Button>
            </div>
            <p className='text-[14px] text-gray-400 mt-3'>Discussions about HTML, CSS, JavaScript, and modern web frameworks</p>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default page
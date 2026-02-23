"use client"
import { Button } from '@/components/ui/button'
import { BookOpen, MessageCircle, Plus, ThumbsUp } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

const Page = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      const res = await (await fetch('/api/posts/getposts', {
        method: "GET",
        header: {
          "Content-Type": 'application/json'
        }
      })).json();
      if (res.success) {
        setPosts(res.posts);
      }
    }
    fetchPosts()
  }, []);

  return (
    <div className='p-6 flex gap-5'>
      <div className='px-3 lg:px-10'>
        <div className='flex justify-between items-center pb-6'>
          <p className='text-sm'>Your Feed</p>
          <Link href="/home/createpost"><Button ><Plus /> New Post</Button></Link>
        </div>
        {posts.map((post, index) => (
          <Link key={index} href={`/home/${post._id}`} className='block py-4 border-b border-gray-800'>
            <div className='flex items-center md:flex-row flex-col-reverse gap-5 '>
              <div className=''>
                <div className='flex items-center justify-between'>
                  <div className='flex items-center gap-2 mb-4'>
                    <div className='relative w-5 h-5 '>
                      <Image fill className='rounded-full ' alt='' src={post.userId.imageUrl} />
                    </div>
                    <p className='text-sm'>{post.userId.username}</p>
                  </div>
                  <p className='text-xs flex gap-1 items-center text-gray-400'><BookOpen className='w-3 h-3' />{post.minToRead} min to read</p>
                </div>
                <div className='mb-4'>
                  <h3 className='text-xl md:text-2xl font-bold mb-2'>{post.title}</h3>
                  <p className='text-sm md:text-md text-gray-500'>{post.description.split(" ", 23).join(" ")} ...</p>
                </div>
                <div className='text-xs flex gap-5'>
                  <p className='text-gray-300'>{new Date(post.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "2-digit",
                    year: "numeric",
                  })}</p>
                  <p className='flex gap-1'><ThumbsUp className='w-4 h-4' /> {post.likes.length}</p>
                  <p className='flex gap-1'><MessageCircle className='w-4 h-4' />{post.commentsCount}</p>
                </div>
              </div>
              <div>
                <Image width={70} height={100} alt="blog image" className='w-70 min-w-40' src={post.image} />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* <div className='w-[30%]'>
        <div className='bg-gray-950  border border-gray-800 p-4 rounded-md mb-4'>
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
      </div> */}

    </div>
  )
}

export default Page
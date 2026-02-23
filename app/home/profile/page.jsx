"use client";
import { useUser } from '@clerk/nextjs'
import { ArrowUp, Award, BookOpen, Calendar, CheckCircle, Dot, MessageCircle, MessageCircleReply, MessageSquare, ThumbsUp } from 'lucide-react'
import Image from 'next/image';
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

const Page = () => {

  const [profile, setProfile] = useState({})
  const [activeTab, setActiveTab] = useState('Posts');

  const [posts, setPosts] = useState([]);
  const [questions, setQuestions] = useState([]);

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

  useEffect(() => {
    const fetchQuestions = async () => {
      const res = await (await fetch('/api/questions/getquestions', {
        method: "GET",
        header: {
          "Content-Type": 'application/json'
        }
      })).json();
      if (res.success) {
        setQuestions(res.questions);
      }
    }
    fetchQuestions()
  }, []);

  useEffect(() => {
    const a = async () => {
      const res = await (await fetch('/api/profile/getinfo')).json();
      if (res.success) {
        setProfile(res.user);
      }
    }
    a();
  }, [])

  return (
    <div className='p-6'>
      <div className='border-b border-gray-800 flex gap-5 items-center px-10'>
        <div className='py-5'>
          <Image width={60} height={60} className='rounded-full' alt='' src={profile?.user?.imageUrl} />
        </div>
        <div className='flex flex-col gap-2'>
          <h3 className='font-semibold text-2xl'>{profile?.user?.username}</h3>
          <div className='flex gap-3 items-center'><Calendar className='w-3 h-3 text-gray-500' />
            <p className='text-xs text-gray-500'>Joined {new Date(profile?.user?.createdAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })}</p>
          </div>
        </div>
      </div>
      <div className='flex justify-around px-10 py-5 border-b border-gray-800'>
        <div>
          <h4 className='text-xl font-semibold text-center'>{profile?.postsCount}</h4>
          <p className='text-sm text-center text-gray-500'>posts</p>
        </div>
        <div>
          <h4 className='text-xl font-semibold text-center'>{profile?.questionsCount}</h4>
          <p className='text-sm text-center text-gray-500'>questions</p>
        </div>
        <div>
          <h4 className='text-xl font-semibold text-center'>{profile?.answersCount}</h4>
          <p className='text-sm text-center text-gray-500'>answers</p>
        </div>
      </div>
      <div className='border-b border-gray-800 px-5 flex gap-3'>
        {
          ["Posts", "Questions"].map((item, index) => {
            return <p key={index} onClick={(e) => { setActiveTab(item) }} className={`p-4 text-sm text-gray-400 cursor-pointer ${activeTab === item && 'text-white border-b-3 border-b-white'} `}>
              {item}
            </p>
          })
        }
      </div>
      {
        activeTab === "Posts" ?
          <div>
            {posts.map((post, index) => (
              <Link key={index} href={`/home/${post._id}`} className='block py-4 px-8 border-b border-gray-800'>
                <div className='flex items-center md:flex-row flex-col-reverse gap-5 '>
                  <div className=''>
                    <div className='mb-4'>
                      <h3 className='text-sm md:text-md font-bold mb-2'>{post.title}</h3>
                      <p className='text-xs md:text-sm text-gray-500'>{post.description.split(" ", 23).join(" ")} ...</p>
                    </div>
                    <div className='text-xs flex gap-5'>
                      <p className='text-gray-500'>{new Date(post.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "2-digit",
                        year: "numeric",
                      })}</p>
                      <p className='flex gap-1'><ThumbsUp className='w-4 h-4' /> {post.likes.length}</p>
                      <p className='flex gap-1'><MessageCircle className='w-4 h-4' />{post.commentsCount}</p>
                    </div>
                  </div>
                  <div>
                    <Image width={70} height={100} alt="blog image" className='w-30 min-w-40' src={post.image} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
          :
          <div>
            {questions?.length > 0 &&
              questions.map((question, index) => {
                return <Link key={index} href={`/home/questions/${question._id}`} className='flex gap-4 border-b border-gray-800  py-4 px-8'>
                  <div>
                    <p className='text-md font-semibold mt-1'>{question?.question}</p>
                    <p className='text-sm text-gray-500 '>{question?.description}</p>
                    <div className='text-xs flex gap-5 mt-3'>
                      <p className='text-xs text-gray-500 flex '>{new Date(question?.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "2-digit",
                        year: "numeric",
                      })}</p>
                      <p className='flex gap-1'><ThumbsUp className='w-4 h-4' /> {question?.likes?.length}</p>
                      <p className='flex gap-1'><MessageCircleReply className='w-4 h-4' /> {question?.answersCount}</p>
                    </div>
                  </div>
                </Link>
              })
            }
          </div>
      }

    </div>
  )
}

export default Page
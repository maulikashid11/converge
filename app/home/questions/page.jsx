"use client"
import { Button } from '@/components/ui/button'
import { Dot, MessageCircleReply, SquarePen, ThumbsUp } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

const Page = () => {

  const [questions, setQuestions] = useState([]);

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

  return (
    <div className='mx-5 sm:mx-10 lg:mx-30 py-10  '>
      <div className='flex flex-wrap justify-between items-center'>
        <div>
          <p className='text-2xl font-semibold'>All Questions</p>
          <p className='text-md text-gray-500 my-4'>Get answers from people who know</p>
        </div>
        <Link href={"/home/questions/createquestion"}><Button variant='secondary'><SquarePen /> Ask Question</Button></Link>
      </div>
      <div className='my-5'>
        {questions?.length > 0 &&
          questions.map((question, index) => {
            return <Link key={index} href={`/home/questions/${question._id}`} className='flex gap-4 border-b border-gray-800 py-5'>
              <div className='relative min-w-7 h-7'>
                <Image className='rounded-full' fill alt='' src={question?.userId?.imageUrl} />
              </div>
              <div>
                <div className='flex '>
                  <p className='text-sm text-gray-200'>{question?.userId?.username}</p>
                  <p className='text-sm text-gray-400 flex '><Dot />{new Date(question?.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "2-digit",
                    year: "numeric",
                  })}</p>
                </div>
                <p className='text-lg font-semibold mt-1'>{question?.question}</p>
                <p className='text-sm text-gray-500 '>{question?.description}</p>
                <div className='text-xs flex gap-5 mt-3'>
                  <p className='flex gap-1'><ThumbsUp className='w-4 h-4' /> {question?.likes?.length}</p>
                  <p className='flex gap-1'><MessageCircleReply className='w-4 h-4' /> {question?.answersCount}</p>
                </div>
              </div>
            </Link>
          })
        }
      </div>
    </div>
  )
}

export default Page
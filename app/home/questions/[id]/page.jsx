"use client"
import { addAnswer } from '@/app/actions/answerAction'
import { toggleQuestionLike } from '@/app/actions/questionAction'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { getAllReplies } from '@/lib/utils'
import { useUser } from '@clerk/nextjs'
import { Check, Heart, MessageCircleReply, Reply, ThumbsUp } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import React, { useActionState, useEffect, useState } from 'react'
import { toast } from 'react-toastify'

const Page = () => {

  const params = useParams()
  const [answer, setAnswer] = useState("");
  const [question, setQuestion] = useState({});
  const { user } = useUser();
  const [state, formAction, isPending] = useActionState(addAnswer, {});
  const [likeQuestionState,likeQuestionFormAction,isLikeQuestionPending] = useActionState(toggleQuestionLike,{});

  useEffect(() => {
    if (state.success) {
      toast.success(state.message);
    } else {
      toast.error(state.message);
    }
  }, [state])
  useEffect(() => {
    const fetchPost = async () => {
      const res = await (await fetch('/api/questions/getquestion', {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ id: params.id })
      })).json()
      if (res.success) {
        setQuestion(res.question);
        setAnswer("");
      } else {
        toast.error(res.message);
      }
    }
    fetchPost();
  }, [])
  return (
    <div className=' mx-5 sm:mx-10 lg:mx-40 py-10 '>
      <div className='flex items-start flex-wrap justify-between'>
        <div className='flex items-center gap-2 mb-4'>
          <Image width={30} height={30} className='rounded-full' alt='' src={question?.userId?.imageUrl} />
          <p className='text-md'>{question?.userId?.username}</p>
          <button className={"rounded-full px-4 py-1 bg-gray-800 cursor-pointer text-xs"} >Follow</button>
        </div>
        <p className='text-gray-400 text-xs'>{new Date(question.createdAt).toLocaleDateString("en-US", {
          month: "short",
          day: "2-digit",
          year: "numeric",
        })}</p>
      </div>
      <div className='mb-4'>
        <h3 className='text-xl md:text-3xl font-bold mb-2'>{question?.question}</h3>
        <p className='text-gray-400'>{question?.description}</p>
      </div>
      <div className='text-xs flex gap-5 border-b border-gray-700 py-5'>
        <p onClick={(e)=>{likeQuestionFormAction({questionId:question.questionId})}} className='flex gap-1'><ThumbsUp className='w-4 h-4' /> {question?.likes?.length}</p>
        <p className='flex gap-1'><MessageCircleReply className='w-4 h-4' /> {question?.answers?.length}</p>

      </div>
      <div className='py-6'>
        <p className='text-xl font-semibold mb-8'>{question?.answers?.length} Answers</p>
        <div className='flex flex-col items-end'>
          <Textarea onChange={(e)=>setAnswer(e.target.value)} value={answer} type={"text"} className={"mb-5"} placeholder="Add answer" />
          <Button onClick={(e)=>{formAction({answer,questionId:question._id})}} className={"mb-5 text-sm "} variant='secondary'>Post Answer</Button>
        </div>
        <div>
          {question?.answers?.length > 0 &&
            question?.answers?.map((answer, index, answers) => {
              if (answer.parentId !== null) {
                return
              }
              const a = getAllReplies(answers, answer._id);
              return <div key={index} className='flex items-start gap-3 border-b border-gray-800'>
                <Image width={30} height={30} className='rounded-full' alt='' src={answer?.userId?.imageUrl} />
                <div className=''>
                  <div className='flex items-center gap-2 justify-between  mb-3'>
                    <div className='flex items-center gap-2'>
                      <p className='text-md'>{answer?.userId?.username}</p>
                      <p className='text-gray-400 text-xs'>{new Date(answer.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "2-digit",
                        year: "numeric",
                      })}</p>
                    </div>
                    {answer?.isAccepted && <p className='flex items-center text-green-500 text-sm gap-2'><Check className='w-4 h-4 ' /> Accepted answer</p>}
                  </div>
                  <p className='text-sm text-gray-400'>{answer?.content}</p>
                  <div className='my-3 flex gap-5'>
                    <p className='flex text-sm items-center gap-2'><Heart className='w-4 h-4' /> {answer?.likes?.length}</p>
                    <Link href={`/home/questions/${question._id}/answer/${answer._id}`} className='flex text-sm items-center gap-2'><Reply className='w-4 h-4' />{a.length} Reply</Link>
                    <p className='flex text-sm items-center gap-2 text-gray-200 cursor-pointer'>Mark as accepted</p>

                  </div>
                </div>
              </div>
            })
          }
        </div>
      </div>
    </div>
  )
}

export default Page
"use client"
import { addReply } from '@/app/actions/commentAction';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { getAllReplies } from '@/lib/utils';
import { Heart, Loader2, Reply, ThumbsUp } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import React, { useActionState, useEffect, useState } from 'react';
import { toast } from 'react-toastify';

export default function Page() {
  const params = useParams()
  const [content, setContent] = useState("");
  const [comments, setComments] = useState("");
  const [state, formAction, isPending] = useActionState(addReply, {});
  useEffect(() => {
    if (state.success) {
      toast.success(state.message);
    } else {
      toast.error(state.message);
    }
  }, [state])

  useEffect(() => {
    const fetchPost = async () => {
      const res = await (await fetch('/api/comments/getcomments', {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ id: params.cid })
      })).json()
      if (res.success) {
        setComments(res.comments);
        setContent("");
      } else {
        toast.error(res.message);
      }
    }
    fetchPost();
  }, [state])

  return (
    <div className=' mx-5 sm:mx-10 lg:mx-40 py-10 '>

      <div className='flex items-start flex-col lg:flex-row justify-between'>
        <div className='flex items-center gap-2 mb-4'>
          <Image width={30} height={30} className='rounded-full' alt='' src={comments?.userId?.imageUrl} />
          <p className='text-md'>{comments?.userId?.username}</p>
        </div>
        <div className='flex items-center gap-2'>
          <p className='text-gray-400 text-xs'>{new Date(comments?.createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric",
          })}</p>
        </div>
      </div>
      <h3 className='text-xl md:text-3xl font-bold my-2'>{comments?.content}</h3>
      <div className='text-xs flex gap-5 border-b border-gray-700 py-5'>
        <p className='flex gap-1'><ThumbsUp className='w-4 h-4' /> {comments?.likes?.length}</p>
      </div>
      <div className='py-6'>
        <div className='flex flex-col items-end'>
          <Textarea onChange={(e) => setContent(e.target.value)} value={content} type={"text"} className={"mb-5"} placeholder="write your reply" />
          <Button onClick={e => { formAction({ content, postId: comments.postId, parentId: comments._id }) }} className={`mb-5 text-sm ${isPending && "cursor-not-allowed"}`} variant='secondary'>{isPending ? <Loader2 className='w-4 h-4 animate-spin' /> : "Add reply"}</Button>
        </div>
        {
          comments?.replies == [] ? <p>No comments yet</p> :
            comments?.replies?.map((reply, index, r) => {
              if (reply.parentId !== comments._id) {
                return
              }
              const replies = getAllReplies(r, reply._id);
              return <div key={index} className='flex items-start gap-3 border-b pt-3 border-gray-800'>
                <Image width={30} height={30} className='rounded-full' alt='' src={reply?.userId?.imageUrl} />
                <div className=''>
                  <div className='flex items-center gap-2 mb-3'>
                    <p className='text-md'>{reply?.userId?.username}</p>
                    <p className='text-gray-400 text-xs'>{new Date(reply?.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "2-digit",
                      year: "numeric",
                    })}</p>
                  </div>
                  <p className='text-sm text-gray-400'>{reply.content}</p>
                  <div className='my-3 mb-1 flex gap-4'>
                    <p className='flex text-sm items-center gap-2'><Heart className='w-4 h-4' /> {reply?.likes?.length}</p>
                    <p className='flex text-sm items-center gap-2'><Reply className='w-4 h-4' /> {replies.length}</p>
                    <Link className='text-gray-300 duration-300 hover:text-white' href={`/home/${reply.postId}/comment/${reply._id}`}>Reply</Link>
                  </div>
                </div>
              </div>
            })
        }
      </div>
    </div>
  )
}
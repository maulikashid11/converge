"use client"
import { addComment, toggleLike } from '@/app/actions/commentAction'
import { togglePostLike } from '@/app/actions/postAction'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { getAllReplies } from '@/lib/utils'
import { useUser } from '@clerk/nextjs'
import { BookOpen, Dot, Heart, Loader2, MessageCircle, Pointer, Reply, ThumbsUp } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import React, { useActionState, useEffect, useState } from 'react'
import { toast } from 'react-toastify'

export default function Page() {
  const params = useParams()
  const [comment, setComment] = useState("");
  const [post, setPost] = useState({});
  const { user } = useUser();
  const [state, formAction, isPending] = useActionState(addComment, {});
  const [likeState, likeFormAction, likedIsPending] = useActionState(toggleLike, {});
  const [likePostState, likePostFormAction, likedPostIsPending] = useActionState(togglePostLike, {});
  useEffect(() => {
    if (state.success) {
      toast.success(state.message);
    } else {
      toast.error(state.message);
    }
  }, [state])
  useEffect(() => {
    if (likeState.success) {
      toast.success(likeState.message);
    } else {
      toast.error(likeState.message);
    }
  }, [likeState])

  useEffect(() => {
    if (likePostState.success) {
      toast.success(likePostState.message);
    } else {
      toast.error(likePostState.message);
    }
  }, [likePostState])

  useEffect(() => {
    const fetchPost = async () => {
      const res = await (await fetch('/api/posts/getpost', {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ id: params.id })
      })).json()
      if (res.success) {
        setPost(res.post);
        setComment("");
      } else {
        toast.error(res.message);
      }
    }
    fetchPost();
  }, [state, likeState,likePostState])




  return (
    <div className=' mx-5 sm:mx-10 lg:mx-40 py-10 '>
      <div className='relative w-full h-80 mb-6'>
        <Image fill className='object-cover ' priority src={post.image} alt="" />
      </div>
      <div className='flex items-start flex-col lg:flex-row justify-between'>
        <div className='flex items-center gap-2 mb-4'>
          <Image width={30} height={30} className='rounded-full' alt='' src={post?.userId?.imageUrl} />
          <p className='text-md'>{post?.userId?.username}</p>
          <button className={"rounded-full px-4 py-1 bg-gray-800 cursor-pointer text-xs"} >Follow</button>
        </div>
        <div className='flex items-center gap-2'>
          <p className='text-xs flex gap-1 items-center text-gray-400'><BookOpen className='w-3 h-3' />{post?.minToRead} min to read <Dot /></p>
          <p className='text-gray-400 text-xs'>{new Date(post?.createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric",
          })}</p>
        </div>
      </div>
      <div className='mb-4'>
        <h3 className='text-xl md:text-3xl font-bold mb-4'>{post.title}</h3>
        <p className='text-gray-400'>{post.description}</p>
      </div>
      <div className='text-xs flex gap-5 border-b border-gray-700 py-5'>
        <p className='flex gap-1 cursor-pointer' onClick={(e) => { likePostFormAction({ postId: post._id }) }}><ThumbsUp className='w-4 h-4' /> {post?.likes?.length}</p>
        <p className='flex gap-1'><MessageCircle className='w-4 h-4' /> {post?.comments == [] ? 0 : post?.comments?.length}</p>
      </div>
      <div className='py-6'>
        <p className='text-xl font-semibold mb-8'>{post?.comments == [] ? 0 : post?.comments?.length} Comments</p>
        <div className='flex flex-col items-end'>
          <Textarea onChange={(e) => setComment(e.target.value)} value={comment} type={"text"} className={"mb-5"} placeholder="Add a thoughtful comment" />
          <Button onClick={(e) => formAction({ comment, postId: post._id })} className={`mb-5 text-sm ${isPending && "cursor-not-allowed"}`} variant='secondary'>{isPending ? <Loader2 className='w-4 h-4 animate-spin' /> : "Post Comment"}</Button>
        </div>
        {
          post?.comments == [] ? <p>No comments yet</p> :
            post?.comments?.map((comment, index, comments) => {
              if (comment.parentId !== null) {
                return
              }
              const replies = getAllReplies(comments, comment._id);
              return <div key={index} className='flex items-start gap-3 border-b mt-3 border-gray-800'>
                <Image width={30} height={30} className='rounded-full' alt='' src={comment?.userId?.imageUrl} />
                <div className=''>
                  <div className='flex items-center gap-2 mb-3'>
                    <p className='text-md'>{comment?.userId?.username}</p>
                    <p className='text-gray-400 text-xs'>{new Date(comment?.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "2-digit",
                      year: "numeric",
                    })}</p>
                  </div>
                  <p className='text-sm text-gray-400'>{comment.content}</p>
                  <div className='my-3 flex gap-4'>
                    <p className='flex text-sm items-center cursor-pointer gap-2' onClick={(e) => { likeFormAction({ commentId: comment._id }) }}><Heart className='w-4 h-4' /> {comment?.likes?.length}</p>
                    <p className='flex text-sm items-center gap-2'><Reply className='w-4 h-4' /> {replies.length}</p>
                    <Link className='text-gray-300 duration-300 hover:text-white' href={`/home/${post._id}/comment/${comment._id}`}>Reply</Link>
                  </div>
                </div>
              </div>
            })
        }
      </div>
    </div>
  )
}
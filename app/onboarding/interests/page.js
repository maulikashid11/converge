"use client"
import { chooseInterests } from '@/app/actions/userAction';
import { Button } from '@/components/ui/button'
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React, { useActionState, useEffect, useState, useTransition } from 'react'
import { toast } from 'react-toastify';

const interests = [
  "Technology",
  "Programming",
  "Artificial Intelligence",
  "Web Development",
  "Data & Analytics",
  "Science",
  "Mathematics",
  "Startups",
  "Entrepreneurship",
  "Freelancing",
  "Marketing",
  "Personal Branding",
  "Remote Work",
  "Career Growth",
];


const Page = () => {
  const [select, setSelect] = useState([]);
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [state, formAction, isPending] = useActionState(chooseInterests, {});

  useEffect(() => {
    if (state.success) {
      router.push('/');
    } else {
      toast.error(state.message);
    }
  }, [state])

  const changeInterests = (interest) => {
    if (select.includes(interest)) {
      setSelect(prev => prev.filter(i => i !== interest));
    } else {
      setSelect([...select, interest])
    }
  }

  const submit = () => {
    if (select.length > 0) {
      startTransition(() => {
        formAction({ interests: select });
      })
    } else {
      toast.error("Please choose interest");
    }
  }

  return (
    <div className='w-100 md:w-200 mx-auto h-screen flex flex-col gap-10 items-center justify-center text-white'>
      <p className='text-3xl font-semibold'>Choose what you like!</p>
      <div className='flex gap-2 flex-wrap'>
        {
          interests.map((interest, index) => {
            return <Button className={`cursor-pointer ${select.includes(interest) && "text-gray-600 border border-white"}`} onClick={e => changeInterests(interest)} key={index}>{interest}</Button>
          })
        }
      </div>
      <Button onClick={submit} variant='secondary' className={"w-full cursor-pointer"}>{isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "NEXT"}</Button>
    </div>
  )
}

export default Page
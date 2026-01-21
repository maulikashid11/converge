"use client";
import { selectUsername } from '@/app/actions/userAction';
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React, { useActionState, useEffect, useState, useTransition } from 'react'
import { toast } from 'react-toastify';

const Page = () => {
  const [username, setUsername] = useState('');
  const [_, startTransition] = useTransition();
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(selectUsername, {});

  useEffect(() => {
    if (state.success) {
      router.push('/onboarding/interests');
    }else{
      toast.error(state.message)
    }
  }, [state])

  const submit = () => {
    if (username.length >= 4) {
      startTransition(() => {
        formAction({ username });
      })
    } else {
      toast.error('Username should at least 4 characters')
    }
  }
  return (
    <div className='w-100 md:w-200 mx-auto h-screen flex flex-col gap-10 items-center justify-center text-white'>
      <p className='text-3xl font-semibold'>Select Username</p>
      <Input onChange={(e) => { setUsername(e.target.value) }} value={username} className="" placeholder="Ex : johndoe" />
      <Button variant='secondary' onClick={submit} className={`w-full ${isPending && "cursor-not-allowed"}`}>{isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "NEXT"}</Button>
    </div>
  )
}

export default Page
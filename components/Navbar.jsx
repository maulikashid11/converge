"use client"
import Image from 'next/image'
import React from 'react'
import { Button } from './ui/button'
import { LogIn } from 'lucide-react'
import Link from 'next/link'
import { SignInButton, SignUpButton, UserButton, useUser } from '@clerk/nextjs'

const Navbar = () => {
  const { isSignedIn } = useUser();
  return (
    <div className='px-10 py-3 w-full flex items-center justify-between border-b border-gray-700 bg-[#0a0a0a]'>
      <Link href={"/"}><Image src={"/logo.png"} className='' alt="logo" width={80} height={80} /></Link>
      {!isSignedIn ?
        <SignInButton signUpForceRedirectUrl="/onboarding"
        ><Button className={'bg-white hover:text-white hover:border-gray-400 hover:border text-black'}> <LogIn /> Sign In</Button></SignInButton>
        : <UserButton />  
      }
    </div>
  )
}

export default Navbar
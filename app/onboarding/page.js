"use client"
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation'
import React, { useEffect } from 'react'
import { toast } from 'react-toastify';

const Page = () => {
    const router = useRouter();
    const { user } = useUser();
    console.log(user);
    const createUser = async () => {
        const res = await (await fetch('/api/auth/createuser', {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ clerkId: user.id, email: user.emailAddresses[0].emailAddress, imageUrl: user.imageUrl })
        })).json();

        if (res.success) {
            if (res.createdUser) {
                router.push('/onboarding/username')
            } else {
                router.push('/');
            }
        } else {
            toast.error(res.message)
        }

    }
    useEffect(() => {
        if (user) {
            createUser();
        }
    }, [user])

    return (
        <div className='text-white p-10'>Redirecting you on boarding...</div>
    )
}

export default Page
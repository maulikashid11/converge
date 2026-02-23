import { BarChart3, HelpCircle, Home, User, UsersRound } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const layout = ({ children }) => {
    return (
        <div className='flex bg-[#0a0a0a] text-white'>
            <div className='min-h-screen flex flex-col p-5 text-white gap-8 border-r border-gray-800'>
                <Link className='flex gap-3 text-sm' href={'/home'}><Home className='w-5 h-5' /> <span className='hidden xl:block'>Feed</span></Link>
                <Link className='flex gap-3 text-sm' href={'/home/questions'}><HelpCircle className='w-5 h-5' /> <span className='hidden xl:block'>Questions</span></Link>
                {/* <Link className='flex gap-3 text-sm' href={'/home/community'}><UsersRound className='w-5 h-5' /> <span className='hidden xl:block'>Community</span></Link> */}
                {/* <Link className='flex gap-3 text-sm' href={'/home/analytics'}><BarChart3 className='w-5 h-5' /> <span className='hidden xl:block'>Stats</span></Link> */}
                <Link className='flex gap-3 text-sm' href={'/home/profile'}><User className='w-5 h-5' /> <span className='hidden xl:block'>Profile</span></Link>
            </div>
            <div className='w-full'>
                {children}
            </div>
        </div>
    )
}

export default layout
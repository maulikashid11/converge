import { TrendingUp, Eye, ThumbsUp, MessageSquare, Activity } from 'lucide-react';  
import React from 'react';

const page = () => {
    return (
        <div className='p-5 px-6 md:px-13'>
            <div className=''>
                <h4 className='text-2xl font-semibold'>Analytics</h4>
                <p className='text-sm mt-2 text-zinc-400'>Track your content performance and engagement</p>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8'>
                <div className='rounded-md border border-zinc-700 p-3'> 
                    <div className='flex justify-between items-center text-zinc-400'>
                        <p className='text-xs'>Total Views</p>
                        <Eye className="w-4 h-4" />
                    </div>
                    <p className='text-2xl mt-3'>12,323</p>
                    <p className='text-green-500 text-xs flex gap-1 items-center'><TrendingUp className='w-3'/><span>+12.5% from last month</span></p>
                </div>
                <div className='rounded-md border border-zinc-700 p-3'> 
                    <div className='flex justify-between items-center text-zinc-400'>
                        <p className='text-xs'>Total Likes</p>
                        <ThumbsUp className="w-4 h-4" />
                    </div>
                    <p className='text-2xl mt-3'>12,323</p>
                    <p className='text-green-500 text-xs flex gap-1 items-center'><TrendingUp className='w-3'/><span>+12.5% from last month</span></p>
                </div>
                <div className='rounded-md border border-zinc-700 p-3'> 
                    <div className='flex justify-between items-center text-zinc-400'>
                        <p className='text-xs'>Total Comments</p>
                        <MessageSquare className="w-4 h-4" />
                    </div>
                    <p className='text-2xl mt-3'>12,323</p>
                    <p className='text-green-500 text-xs flex gap-1 items-center'><TrendingUp className='w-3'/><span>+12.5% from last month</span></p>
                </div>
                
            </div>
        </div>
    )
}

export default page
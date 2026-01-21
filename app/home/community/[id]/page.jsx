import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { BookOpen, Dot, MessageCircle, ThumbsUp, Users } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const page = () => {
    return (
        <div className='p-6'>
            <div className='flex items-center justify-between border-b border-gray-800 py-5'>
                <div className='flex gap-3 items-center'>
                    <div className='relative w-8 h-8'>
                        <Image className='rounded-full' fill src={"/post.webp"} alt='' />
                    </div>
                    <div>
                        <p className='text-lg font-bold'>Web development</p>
                        <div className='flex mt-1'>
                            <p className='flex items-center gap-2 text-sm text-gray-400'><Users className='w-4 h-4' /> 1222 members <Dot /></p>
                            <p className='flex items-center gap-2 text-sm text-gray-400'><Users className='w-4 h-4' /> 1823 posts</p>
                        </div>
                    </div>
                </div>
                <Button variant='secondary' className={"rounded-full text-xs px-5"}>Join</Button>
            </div>
            <div className='py-7 flex gap-7'>
                <div className='w-[70%]'>
                    <div>
                        <Input placeholder="Whats on your mind?" className={'border-gray-400'} />
                    </div>
                    <div>
                        <Link href={"/home/sdf"} className='block py-3  pt-10 border-b border-gray-800'>
                            <div className='flex items-center lg:flex-row flex-col-reverse gap-5 '>
                                <div className=''>
                                    <div className='flex items-center justify-between'>
                                        <div className='flex items-center gap-2 mb-4  '>
                                            <div className='relative w-6 h-6 '>
                                                <Image fill className='rounded-full ' alt='' src={"https://miro.medium.com/v2/resize:fill:132:132/1*G8AjDNKe3_NBl14pXfJ2NA.jpeg"} />
                                            </div>
                                            <div className='flex items-center  gap-1 text-gray-400'>
                                                <p className='text-xs flex items-center'>Posted by Alex Mathers <Dot /></p>
                                                <p className='text-xs'>4 hours ago</p>
                                            </div>
                                        </div>

                                    </div>
                                    <div className='mb-4'>
                                        <h3 className='text-md md:text-lg -pt-10 font-bold mb-2'>Ten stupid simple behaviours that make people respect you more</h3>
                                        <p className='text-sm md:text-md text-gray-500'>I’ve learned a lot about human behaviour through years of awkwardness.</p>
                                    </div>
                                    <div className='text-xs flex gap-5 text-gray-400'>
                                        <p className='flex gap-1'><ThumbsUp className='w-3 h-3' /> 9k</p>
                                        <p className='flex gap-1'><MessageCircle className='w-3 h-3' /> 200</p>
                                    </div>
                                </div>
                                <div>
                                    <img className='w-60 min-w-30' src={"/post.webp"} />
                                </div>
                            </div>
                        </Link>
                    </div>
                </div>
                <div className='w-[30%]'>
                    <div className='rounded-md border border-gray-800 p-3'>
                        <p className='text-sm text-gray-300 font-semibold'>ABOUT COMMUNITY</p>
                        <p className='text-sm text-gray-400 pt-2'>Discussions about HTML, CSS, JavaScript, and modern web frameworks</p>
                        <div className='flex justify-between pt-3'>
                            <p className='text-gray-400 text-xs'>Created</p>
                            <p className='text-gray-200 text-xs'>Jan 15, 2023</p>
                        </div>
                        <div className='flex justify-between pt-3'>
                            <p className='text-gray-400 text-xs'>Members</p>
                            <p className='text-gray-200 text-xs'>45,230</p>
                        </div>
                        <Button variant='secondary' className={"rounded-full w-full text-sm mt-3 px-5"}>Join Community</Button>
                    </div>
                    <div className='rounded-md border border-gray-800 p-3 mt-5'>
                        <p className='text-sm text-gray-300 font-semibold'>RULES</p>
                        <ol className='list-decimal text-sm pl-5 pt-2 text-gray-400'>
                            <li>Be respectful and constructive</li>
                            <li>No spam or self-promotion</li>
                            <li>Stay on topic</li>
                            <li>Provide sources when making claims</li>
                            <li>Use proper formatting for code</li>
                        </ol>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default page
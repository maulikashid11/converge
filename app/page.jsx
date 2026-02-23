"use client"
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SignInButton, SignUpButton, useUser } from "@clerk/nextjs";
import Link from "next/link";

export default function Home() {
  const { user } = useUser();
  const features = [
    {
      title: "Write what matters",
      description: "Share your knowledge in long-form posts, or drop quick thoughts when inspiration strikes."
    },
    {
      title: "Ask real questions",
      description: "Get answers from people who actually know, not just quick replies for points."
    },
    {
      title: "Learn without the noise",
      description: "No clickbait. No spam. Just quality content from curious people like yo"
    },
  ]

  const howItWorks = [
    {
      title: "Browse topics you care about",
      description: "Find posts, questions, and discussions in areas that interest you.",
    },
    {
      title: "Join the conversation",
      description: "Vote on helpful content, write thoughtful replies, or ask your own questions.",
    },
    {
      title: "Share your knowledge",
      description: "Write a post, answer a question, or share an opinion. Your experience matters.",
    },
  ]
  return (
    <div className="bg-[#0a0a0a] min-h-screen text-white">
      <div className="flex flex-col px-5 py-20 items-center">
        <h1 className="text-5xl  md:text-6xl font-semibold">Share what you know. Learn from others.</h1>
        <p className="text-xl md:text-2xl mt-8 text-gray-400">A place for thoughtful writing, honest questions, and real conversations.</p>
        {
          user ?
            <Link href={'/home'}><Button className={'bg-white text-black  hover:text-white hover:border-gray-400 hover:border mt-8 text-md duration-200'}>Start exploring</Button></Link>
            :
            <SignInButton signUpForceRedirectUrl="/onboarding"><Button className={'bg-white text-black  hover:text-white hover:border-gray-400 hover:border mt-8 text-md duration-200'}>Start exploring</Button></SignInButton>

        }
      </div>
      <div className="p-10 pb-20 lg:px-20 flex flex-col lg:flex-row gap-8">
        {features.map((feature, index) => {
          return <div className="p-5 border border-gray-600 bg-gray-950 rounded-md" key={index}>
            <h2 className="text-lg font-semibold">{feature.title}</h2>
            <p className="text-gray-400 text-md">{feature.description}</p>
          </div>
        })}
      </div>
      <div className="bg-[#121212] flex flex-col gap-15 lg:py-20 py-10 lg:px-50 px-10">
        <p className="text-xl font-semibold text-center">How it works</p>
        {
          howItWorks.map((work, index) => {
            return <div className="flex gap-8 items-center " key={index}>
              <Badge variant={"secondary"} className={"text-md w-10 h-10"}>{index + 1}</Badge>
              <div className="">
                <h4 className="text-lg mb-3 font-semibold">{work.title}</h4>
                <p className="text-md text-gray-400">{work.description}</p>
              </div>
            </div>
          })
        }
      </div>
      <div className=" py-15 lg:px-60 px-10">
        <h5 className="text-lg lg:text-xl font-semibold text-center mb-5">Why this platform is different</h5>
        <p className="text-md lg:text-lg text-gray-400 text-center">Most platforms optimize for clicks and engagement. We optimize for quality and clarity. No algorithm pushing viral content. No pressure to post daily. Just a simple space where good ideas can be shared and discussed without the noise.</p>
      </div>
      <div className="bg-[#121212] py-15 flex flex-col items-center border-b border-gray-500">
        <p className="text-xl font-semibold">Ready to join?</p>
        {
          user ?
            <Link href={'/home'}><Button className={'bg-white text-black  hover:text-white hover:border-gray-400 hover:border mt-8 text-md duration-200'}>Start exploring</Button></Link>
            :
            <SignInButton signUpForceRedirectUrl="/onboarding"><Button className={'bg-white text-black  hover:text-white hover:border-gray-400 hover:border mt-8 text-md duration-200'}>Start exploring</Button></SignInButton>

        }
      </div>
      <div className="py-5">
        <p className="text-gray-400 lg:text-md text-sm font-semibold text-center">A calm place for quality knowledge sharing</p>
      </div>
    </div>
  );
}

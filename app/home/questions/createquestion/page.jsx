"use client"
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react'
import { toast } from 'react-toastify';

const Page = () => {

  const [details, setDetails] = useState({
    question: "",
    description: "",
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleDetailsChange = (e) => {
    setDetails(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }
  const handleSubmit = async () => {
    setLoading(true);
    if (!(details.question && details.description)) {
      toast.error('Please fill all details');
      return
    }

 
    const res = await (await fetch(`/api/questions/createquestion`, {
      method: "POST",
      body: JSON.stringify({details})
    })).json();

    if (res.success) {
      setLoading(false);
      setDetails({question:'',description:""});
      toast.success("Your question has been published", {
        onClose: () => router.push("/home/questions"),
      })

    } else {
      setLoading(false);
      toast.error(res.message)
      return
    }
  }
  return (
    <div className="min-h-screen text-white">
      <div className="max-w-4xl mx-auto px-6 py-8">
        <Link
          href="/home/questions"
          className="flex items-center gap-2 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Questions
        </Link>

        <div className=" border border-border rounded-lg p-8">
          <h1 className="mb-6 text-xl font-semibold">Create a Question</h1>

          <div className="space-y-6">
            <div>
              <Label className="block mb-2">Question</Label>
              <Input
                type="text"
                value={details.question}
                onChange={(e) => handleDetailsChange(e)}
                name="question"
                placeholder="Write your question"
                required
              />
            </div>
            <div>
              <Label className="block mb-2">Description</Label>
              <Textarea
                value={details.description}
                onChange={(e) => handleDetailsChange(e)}
                name='description'
                placeholder=""
                rows={12}
                required
              />

            </div>
            <div className="flex items-center gap-4 pt-6 ">
              <Button
                onClick={handleSubmit}
                className={`px-6 py-3 rounded-lg ${loading && "cursor-not-allowed"}`}
              >
                {
                  loading ?
                    <Loader2 className='w-4 h-4 animate-spin' /> :
                    "Publish Question"
                }
              </Button>
              <Link href={'/home/question'}>
                <Button
                  className="px-6 py-3  "
                >
                  Cancel
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Page
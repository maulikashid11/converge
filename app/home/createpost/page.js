"use client"
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, Loader2  } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react'
import { toast } from 'react-toastify';

const Page = () => {

  const [details, setDetails] = useState({
    title: "",
    description: "",
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
  }
  const handleDetailsChange = (e) => {
    setDetails(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }
  const handleSubmit = async () => {
    setLoading(true);
    if (!(details.title && details.description && image)) {
      toast.error('Please fill all details');
      return
    }

    const formData = new FormData();
    formData.append('title', details.title);
    formData.append('description', details.description);
    formData.append('file', image);

    const res = await (await fetch(`/api/posts/createpost`, {
      method: "POST",
      body: formData
    })).json();

    if (res.success) {
      setLoading(false);
      toast.success("Your blog has been published", {
        onClose: () => router.push("/home"),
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
          href="/home"
          className="flex items-center gap-2 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to feed
        </Link>

        <div className=" border border-border rounded-lg p-8">
          <h1 className="mb-6 text-xl font-semibold">Create a Post</h1>

          <div className="space-y-6">
            <div>
              <Label className="block mb-2">Title</Label>
              <Input
                type="text"
                value={details.title}
                onChange={(e) => handleDetailsChange(e)}
                name="title"
                placeholder="Give your post a clear, descriptive title"
                required
              />
            </div>

            <div>
              <Label className="block mb-2">Cover Image </Label>
              <Input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageChange(e)}
              />
              {image && (
                <div className="mt-3">
                  <Image
                    src={URL.createObjectURL(image)}
                    alt="Preview"
                    className="w-full h-64 object-cover rounded-lg"
                    width={100}
                    height={100}
                  />
                </div>
              )}
            </div>

            <div>
              <Label className="block mb-2">Description</Label>
              <Textarea
                value={details.description}
                onChange={(e) => handleDetailsChange(e)}
                name='description'
                placeholder="Share your knowledge, insights, and experiences..."
                rows={12}
                required
              />
              <p className=" mt-2 text-gray-500 text-sm">
                Write clearly and provide examples where helpful
              </p>
            </div>
            <div className="flex items-center gap-4 pt-6 ">
              <Button
                onClick={handleSubmit}
                className={`px-6 py-3 rounded-lg ${loading && "cursor-not-allowed"}`}
              >
                {
                  loading ?
                    <Loader2 className='w-4 h-4 animate-spin' /> :
                    "Publish Post"
                }
              </Button>
              <Link href={'/home'}>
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
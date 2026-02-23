import connectDB from '@/lib/connectDB';
import Post from '@/models/postModel';
import User from '@/models/userModel';
import { currentUser } from '@clerk/nextjs/server';
import cloudinary from 'cloudinary';
import { NextResponse } from 'next/server';

cloudinary.v2.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
})

export const POST = async (req) => {
    const formData = await req.formData();
    const title = formData.get('title');
    const description = formData.get('description');
    const file = formData.get('file');

    try {
        await connectDB();
        const loggedInUser = await currentUser();
        const user = await User.findOne({ clerkId: loggedInUser.id });

        const buffer = await file.arrayBuffer();
        const bytes = Buffer.from(buffer);

        const result = await new Promise((resolve, reject) => {
            cloudinary.v2.uploader.upload_stream(
                { folder: "converge" },
                (err, result) => {
                    if (err) reject(err);
                    resolve(result);
                }
            ).end(bytes);
        })
        const minToRead = Math.round(description.split(' ').length / 150);
        const post = await Post.create({
            title, description, image: result.secure_url, userId: user.id, minToRead
        })

        return NextResponse.json({ success: true, message: "Post created successfully." });
    } catch (error) {
        return NextResponse.json({ success: false, message: error.message });
    }
}  
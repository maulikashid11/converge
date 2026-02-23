import connectDB from "@/lib/connectDB";
import Post from "@/models/postModel";
import { NextResponse } from "next/server";
import User from "@/models/userModel";
import Comment from "@/models/commentModel";


export const GET = async (req) => {
    try {
        await connectDB();

        const postsDB = await Post.find().populate('userId', "username imageUrl").lean();
        
        const posts = await Promise.all(
            postsDB.map(async (post)=>{
                const commentsCount = await Comment.countDocuments({postId:post._id});
                return {
                    ...post,
                    commentsCount
                }
            })
        );

        return NextResponse.json({ success: true, message: "All posts fetched successfully.", posts });
    } catch (error) {
        return NextResponse.json({ success: false, message: error.message });
    }
}
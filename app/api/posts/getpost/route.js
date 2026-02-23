import connectDB from "@/lib/connectDB";
import Comment from "@/models/commentModel";
import Post from "@/models/postModel";
import User from "@/models/userModel";
import { NextResponse } from "next/server";

export const POST = async (req) => {
    const { id } = await req.json();
    try {
        await connectDB()
        const post = await Post.findById(id).populate("userId", "username imageUrl").lean();
        const comments = await Comment.find({ postId: id }).populate("userId", "username imageUrl").lean();

        return NextResponse.json({ success: true, message: "Post fetched successfully", post: { ...post, comments } });
    } catch (error) {
        return NextResponse.json({ success: false, message: error.message })
    }
}
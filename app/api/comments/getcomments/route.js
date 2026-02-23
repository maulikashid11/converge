import connectDB from "@/lib/connectDB";
import Comment from "@/models/commentModel";
import User from "@/models/userModel";
import { NextResponse } from "next/server";

export const POST = async (req) => {
    const { id } = await req.json();
    try {
        await connectDB()
        const comment = await Comment.findOne({ _id: id }).populate("userId", "username imageUrl").lean();

        const replies = await Comment.find({ postId: comment.postId }).populate("userId", "username imageUrl").lean();
        return NextResponse.json({ success: true, message: "Comments fetched successfully", comments: { ...comment, replies } });
    } catch (error) {
        return NextResponse.json({ success: false, message: error.message })
    }
}
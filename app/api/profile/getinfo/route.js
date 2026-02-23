import connectDB from "@/lib/connectDB"
import Answer from "@/models/answerModel";
import Post from "@/models/postModel";
import Question from "@/models/questionModel";
import User from "@/models/userModel";
import { currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export const GET = async (req) => {
    try {
        await connectDB();
        const loggedInUser = await currentUser();
        const user = await User.findOne({ clerkId: loggedInUser.id });
        const postsCount = await Post.countDocuments({ userId: user._id });
        const questionsCount = await Question.countDocuments({ userId: user._id });
        const answersCount = await Answer.countDocuments({ userId: user._id });

        return NextResponse.json({ success: true, message: "Profile fetched successfully", user: { user, postsCount, questionsCount, answersCount } });
    } catch (error) {
        return NextResponse.json({ success: false, message: error.message });
    }
}
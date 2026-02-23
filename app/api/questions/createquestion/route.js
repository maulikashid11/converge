import connectDB from "@/lib/connectDB"
import Question from "@/models/questionModel";
import User from "@/models/userModel";
import { currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export const POST = async (req) => {
    const { question, description } = (await req.json()).details;
    const loggedInUser = await currentUser();
    const user = await User.findOne({ clerkId: loggedInUser.id });

    try {
        await connectDB();
        const createdQuestion = await Question.create({
            question, description, userId: user._id
        });
        return NextResponse.json({ success: true, message: "Question created successfully." })
    } catch (error) {
        return NextResponse.json({ success: false, message: error.message })

    }
}
import connectDB from "@/lib/connectDB";
import Answer from "@/models/answerModel";
import Question from "@/models/questionModel";
import User from "@/models/userModel";
import { NextResponse } from "next/server";

export const POST = async (req) => {
    const { id } = await req.json();
    try {
        await connectDB()
        const question = await Question.findById(id).populate("userId", "username imageUrl").lean();
        const answers = await Answer.find({ questionId: id }).populate("userId", "username imageUrl").lean();

        return NextResponse.json({ success: true, message: "Question fetched successfully", question: { ...question, answers } });
    } catch (error) {
        return NextResponse.json({ success: false, message: error.message })
    }
}
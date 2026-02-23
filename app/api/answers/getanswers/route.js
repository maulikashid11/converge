import connectDB from "@/lib/connectDB";
import Answer from "@/models/answerModel";
import User from "@/models/userModel";
import { NextResponse } from "next/server";

export const POST = async (req) => {
    const { id } = await req.json();
    try {
        await connectDB()
        const ans = await Answer.findOne({ _id: id }).populate("userId", "username imageUrl").lean();

        const replies = await Answer.find({ questionId: ans.questionId }).populate("userId", "username imageUrl").lean();
        return NextResponse.json({ success: true, message: "Answers fetched successfully", answers: { ...ans, replies } });
    } catch (error) {
        return NextResponse.json({ success: false, message: error.message })
    }
}
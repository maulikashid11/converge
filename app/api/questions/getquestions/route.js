import connectDB from "@/lib/connectDB";
import question from "@/models/questionModel";
import { NextResponse } from "next/server";
import User from "@/models/userModel";
import Comment from "@/models/commentModel";
import Question from "@/models/questionModel";
import Answer from "@/models/answerModel";


export const GET = async (req) => {
    try {
        await connectDB();

        const questionsDB = await Question.find().populate('userId', "username imageUrl").lean();
        
        const questions = await Promise.all(
           questionsDB.map(async (question)=>{
                const answersCount = await Answer.countDocuments({questionId:question._id});
                return {
                    ...question,
                    answersCount
                }
            })
        );
        return NextResponse.json({ success: true, message: "All questions fetched successfully.",questions});
    } catch (error) {
        return NextResponse.json({ success: false, message: error.message });
    }
}
"use server"

import connectDB from "@/lib/connectDB";
import Question from "@/models/questionModel";
import question from "@/models/questionModel";
import User from "@/models/userModel";
import { currentUser } from "@clerk/nextjs/server";

export const toggleQuestionLike = async (_, formData) => {
    try {
        const { questionId } = formData;
        await connectDB();
        const loggedInUser = await currentUser()
        const user = await User.findOne({ clerkId: loggedInUser.id });
        const question = await Question.findById(questionId);
        if (question.likes.includes(user._id)) {
            question.likes = question.likes.filter(l => l === user._id);
            question.save();
            return { success: true, message: "disliked" }
        } else {
            question.likes = [...question.likes, user._id];
            question.save();
            return { success: true, message: "liked" }
        }

    } catch (error) {
        return { success: false, message: error.message }
    }
}
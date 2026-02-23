"use server";
import connectDB from "@/lib/connectDB";
import Answer from "@/models/answerModel";
import Comment from "@/models/commentModel";
import User from "@/models/userModel";
import { currentUser } from "@clerk/nextjs/server";

export const addAnswer = async (_, formData) => {
    try {
        await connectDB();
        const { answer, questionId } = formData;
        const loggedInUser = await currentUser();
        const user = await User.findOne({ clerkId: loggedInUser.id });

        const createdAnswer = await Answer.create({
            content: answer, questionId, userId: user.id
        })
        return { success: true, message: "Answer added successfully." };
    } catch (error) {
        return { success: false, message: error.message };
    }
}

export const addAnswerReply = async (_, formData) => {
    try {
        await connectDB();
        const { content, questionId, parentId } = formData;
        const loggedInUser = await currentUser();
        const user = await User.findOne({ clerkId: loggedInUser.id });


        const createdReply = await Answer.create({
            content, questionId, userId: user.id, parentId
        })
        return { success: true, message: "Reply added successfully." };
    } catch (error) {
        return { success: false, message: error.message };
    }
}

export const toggleAnswerLike = async (_, formData) => {
    try {
        const { answerId } = formData;
        await connectDB();
        const loggedInUser = await currentUser()
        const user = await User.findOne({ clerkId: loggedInUser.id });
        const answer = await Answer.findById(answerId);
        if(answer.likes.includes(user._id)){
            answer.likes = answer.likes.filter(l=>l===user._id);
            answer.save();
            return {success:true,message:"disliked"}
        }else{
            answer.likes = [...answer.likes,user._id];
            answer.save();
            return {success:true,message:"liked"}
        }
        
    } catch (error) {
        return {success:false,message:error.message}
    }
}

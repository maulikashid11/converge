"use server";

import connectDB from "@/lib/connectDB";
import Comment from "@/models/commentModel";
import User from "@/models/userModel";
import { currentUser } from "@clerk/nextjs/server";

export const addComment = async (_, formData) => {
    try {
        await connectDB();
        const { comment, postId } = formData;
        const loggedInUser = await currentUser();
        const user = await User.findOne({ clerkId: loggedInUser.id });


        const createdComment = await Comment.create({
            content: comment, postId, userId: user.id
        })
        return { success: true, message: "Comment added successfully." };
    } catch (error) {
        return { success: false, message: error.message };
    }
}

export const addReply = async (_, formData) => {
    try {
        await connectDB();
        const { content, postId, parentId } = formData;
        const loggedInUser = await currentUser();
        const user = await User.findOne({ clerkId: loggedInUser.id });


        const createdReply = await Comment.create({
            content, postId, userId: user.id, parentId
        })
        return { success: true, message: "Comment added successfully." };
    } catch (error) {
        return { success: false, message: error.message };
    }
}

export const toggleLike = async (_, formData) => {
    try {
        const { commentId } = formData;
        await connectDB();
        const loggedInUser = await currentUser()
        const user = await User.findOne({ clerkId: loggedInUser.id });
        const comment = await Comment.findById(commentId);
        if(comment.likes.includes(user._id)){
            comment.likes = comment.likes.filter(l=>l===user._id);
            comment.save();
            return {success:true,message:"disliked"}
        }else{
            comment.likes = [...comment.likes,user._id];
            comment.save();
            return {success:true,message:"liked"}
        }
        
    } catch (error) {
        return {success:false,message:error.message}
    }
}

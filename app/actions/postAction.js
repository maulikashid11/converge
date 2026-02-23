"use server"

import connectDB from "@/lib/connectDB";
import Post from "@/models/postModel";
import User from "@/models/userModel";
import { currentUser } from "@clerk/nextjs/server";

export const togglePostLike = async (_, formData) => {
    try {
        const { postId } = formData;
        await connectDB();
        const loggedInUser = await currentUser()
        const user = await User.findOne({ clerkId: loggedInUser.id });
        const post = await Post.findById(postId);
        if(post.likes.includes(user._id)){
            post.likes = post.likes.filter(l=>l===user._id);
            post.save();
            return {success:true,message:"disliked"}
        }else{
            post.likes = [...post.likes,user._id];
            post.save();
            return {success:true,message:"liked"}
        }
        
    } catch (error) {
        return {success:false,message:error.message}
    }
}
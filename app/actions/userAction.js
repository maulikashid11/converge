"use server"
import connectDB from "@/lib/connectDB";
import User from "@/models/userModel";
import { currentUser } from "@clerk/nextjs/server";

export const selectUsername = async (previousData, formdata) => {
    try {
        await connectDB();
        const loggedInUser = await currentUser();

        const existingUser = await User.findOneAndUpdate({ clerkId: loggedInUser.id }, {
            username: formdata.username,
        }, { new: true });

        return { success: true, message: "Username selected successfully" };

    } catch (error) {
        return { success: false, message: "Internal server error" };
    }
}

export const chooseInterests = async (previousData, formdata) => {
    try {
        await connectDB();
        const loggedInUser = await currentUser();

        const existingUser = await User.findOneAndUpdate({ clerkId: loggedInUser.id }, {
            interests: formdata.interests,
        }, { new: true });
        return { success: true, message: "Interests choosed successfully" };
    } catch (error) {
        return { success: false, message: "Internal server error" };
    }
}
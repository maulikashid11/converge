import connectDB from "@/lib/connectDB";
import User from "@/models/userModel";
import { NextResponse } from "next/server";

export const POST = async (req) => {
    await connectDB();
    const { clerkId, email, imageUrl } = await req.json();

    try {
        const existingUser = await User.findOne({ clerkId });

        if (existingUser) {
            return NextResponse.json({ success: true, message: "User successfully logged in" });
        }

        const createdUser = await User.create({
            email,
            clerkId,
            imageUrl,
        })

        return NextResponse.json({ success: true, message: "User created successfully", createdUser })

    } catch (error) {
        return NextResponse.json({ success: false, message: "Internal server error" })
    }
}
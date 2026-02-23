import mongoose, { Schema } from 'mongoose';

const questionSchema = new Schema({
    question: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true
    },
    likes: [{
        type: String,
        required: true
    }],
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    }
}, { timestamps: true });

const Question = mongoose.models.Question || mongoose.model("Question", questionSchema);

export default Question
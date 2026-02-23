import mongoose, { Schema } from 'mongoose';

const answerSchema = new Schema({
    questionId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Question",
        index: true,
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    parentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Answer",
        default: null
    },
    content: {
        type: String,
        required: true,
    },
    likes: [{
        type: String,
        required: true
    }],
    isAccepted: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

const Answer = mongoose.models.Answer || mongoose.model('Answer', answerSchema);

export default Answer;
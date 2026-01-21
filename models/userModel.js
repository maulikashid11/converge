import mongoose, { Schema } from 'mongoose';

const userSchema = new Schema({
    username:{
        type:String,
        default:"username"
    },
    email:{
        type:String,
        required:true,
    },
    clerkId:{
        type:String,
        required:true,
    },
    imageUrl:{
        type:String,
        requried:true,
    },
    interests:[{
        type:String,
    }]
},{timestamps:true});

const User = mongoose.models.user || mongoose.model('user',userSchema);

export default User
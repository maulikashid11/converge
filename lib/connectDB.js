import mongoose from "mongoose";


const MONGODB_URL = process.env.MONGODB_URL;

if(!MONGODB_URL){
    throw new Error('MONGODB_URL is not found');
}

let cached = global.mongoose;

if(!cached){
    cached = global.mongoose = {conn:null,promise:null};
}

export default async function connectDB (){
    if(cached.conn) return cached.conn;

    if(!cached.promise){
        cached.promise = mongoose.connect(MONGODB_URL,{
            bufferCommands:false,
        });
    }

    cached.conn = await cached.promise;

    return cached.conn;
}

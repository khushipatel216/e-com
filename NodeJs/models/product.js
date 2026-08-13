import mongoose from "mongoose";

const product=mongoose.Schema({
    name:String,
    price:Number,
    description:String,
    image:String,
    category:String
})


import mongoose from "mongoose";

const category=mongoose.Schema({
    name:String,
    image:String
})

export const Category=mongoose.model(category,"category")
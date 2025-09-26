import mongoose from "mongoose";
const noteSchema= new mongoose.Schema({
    id:{
           type:String
    },
    title:{
        type:String,
        required:true
    },
     content:{
        type:String,
        required:true
    }
},{timestamps:true})
export const NoteModel= mongoose.model('Note',noteSchema)
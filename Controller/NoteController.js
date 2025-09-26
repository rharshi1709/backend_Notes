import { NoteModel } from "../Model/NoteModel.js";
export const createNote=async (req,res)=>{
    const details=req.body
    try{
     const create =await NoteModel.create(details)
     res.status(201).json({
        message:"Created a note successfully",
        data:create
     })
    }
    catch(err){
        res.status(400).json({
            message:"Error Occured",
            error:err.message
        })
    }
}
export const allNotes = async (req,res)=>{
    try{
        const data= await NoteModel.find({})
        res.status(200).json({
            message:"All the Notes",
            data:data
        })
    }
    catch(err){
         res.status(400).json({
            message:"Something wrong happened",
            error:err.message
        })
    }
}
export const deleteNote= async (req,res)=>{
    const {id} =req.params
    try{
        const isNote= await  NoteModel.findById(id)
        if (!isNote){
          return     res.status(404).json({
            message:"Note with the id not found"
        })
        }
      
        const deleted= await NoteModel.findByIdAndDelete(id)
          res.status(200).json({
            message:"Deleted the Note",
            data:deleted
        })
    }
     catch(err){
         res.status(400).json({
            message:"Something wrong happened",
            error:err.message
        })
    }
}

export const updateNote= async (req,res)=>{
    const {id} =req.params
    const updatedData=req.body
    try{
        const isNote= await  NoteModel.findById(id)
        if (!isNote){
          return     res.status(404).json({
            message:"Note with the id not found"
        })
        }
      
        const updated= await NoteModel.findByIdAndUpdate(id,updatedData,{ new: true })
          res.status(200).json({
            message:"updated the Note",
            data:updated
        })
    }
     catch(err){
         res.status(400).json({
            message:"Something wrong happened",
            error:err.message
        })
    }
}
export const findByTitle= async (req,res)=>{
    const {title} = req.query
    try{
      if (!title) {
            return res.status(400).json({ message: "Please provide a title to search" });
        }

        const notes = await NoteModel.find({ title: { $regex: title, $options: "i" } });
        if (notes.length === 0) {
            return res.status(404).json({ message: "No notes found with this title" });
        }

        res.status(200).json({ message: "Notes found", data: notes });

    }
     catch(err){
         res.status(400).json({
            message:"Something wrong happened",
            error:err.message
        })
    }
}

export const findByContent= async (req,res)=>{
    const {content} = req.query
    try{
      if (!content) {
            return res.status(400).json({ message: "Please provide a content to search" });
        }

        const notes = await NoteModel.find({ content: { $regex: content, $options: "i" } });
        if (notes.length === 0) {
            return res.status(404).json({ message: "No notes found with this content" });
        }

        res.status(200).json({ message: "Notes found", data: notes });

    }
     catch(err){
         res.status(400).json({
            message:"Something wrong happened",
            error:err.message
        })
    }
}
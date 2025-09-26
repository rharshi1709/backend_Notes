import express from'express'
import { allNotes, createNote, deleteNote, updateNote ,findByContent,findByTitle} from '../Controller/NoteController.js'
const router =express.Router()
router.get('/',(req,res)=>{
    res.json({
        message:"GET IS SUCCESSFULL"
    })
})

router.post('/notes',createNote)
router.get('/notes',allNotes)
router.delete('/notes/:id',deleteNote)
router.put('/notes/:id',updateNote)
router.get('/notes/search/title', findByTitle);     // Search by title only
router.get('/notes/search/content', findByContent);

export default router
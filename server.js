import express from'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import router from './Router/Router.js'
import cors from 'cors'
dotenv.config()
const app=express()
app.use(express.json())
app.use(cors())
app.use('/api',router)
const PORT=process.env.PORT
const URI=process.env.MONGO_URI
mongoose.connect(URI)
.then(()=>{
    app.listen(PORT,()=>{
        console.log(`Server is Running on PORT ${PORT}`)
    })
    console.log("Mongodb connected successfully")
})
.catch((err)=>{
    console.log(err.message)
})
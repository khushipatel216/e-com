import dotenv from 'dotenv'
import mongoose from 'mongoose'
import express from 'express'
dotenv.config()

const mongoConnect=async()=>{
    try {
        await mongoose.connect(process.env.MONGOURL)
        console.log("mongodb is connected")
    } catch (error) {
        console.log(error.message)
    }
}

const app = express()
app.use(express.json())
mongoConnect()
const PORT =process.env.PORT

app.listen(PORT,()=>{
    console.log(`server is running on this port ${PORT}`)
})
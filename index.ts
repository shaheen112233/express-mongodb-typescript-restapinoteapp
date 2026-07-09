import express from "express"
import mongoose from "mongoose"
import dotenv from "dotenv"
import noteRoutes from "./routes/note.routes";
const app=express()
dotenv.config()
 app.use(express.json())
 app.use("/api/notes", noteRoutes);
mongoose.connect(process.env.DB as string)
.then(()=>{console.log("db connected")})
.catch((error:any)=>{console.log(error)})
app.listen(process.env.port,()=>{
    console.log("server is running ")
})

import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import connetedDB from "./config/db.js"
import studentRoutes from "./Router/Student.js"
import subjectRoutes from "./Router/Subject.js"

dotenv.config()

connetedDB()


const app = express()


app.use(cors())
app.use(express.json())

app.use("/api/students", studentRoutes)
app.use("/api/subjects", subjectRoutes)



app.get("/",(req,res)=>{
    res.send("Server Running Successfully")
})

const port = process.env.PORT



app.listen(port,()=>{
    console.log("server Running on ", port)
})
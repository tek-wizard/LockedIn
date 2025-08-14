import express from "express"
import { connectDB } from "./db/connection.js"
import sessionRoutes from "./routes/sessions.routes.js"

import dotenv from "dotenv"
dotenv.config()


const app=express()
const port=3000

app.use(express.json())
app.use("/api/sessions",sessionRoutes)

app.listen(port,()=>{
    console.log(`server started on ${port}`)
    connectDB()
})

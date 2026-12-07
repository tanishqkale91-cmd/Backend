import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
const app = express()

app.use(cors({
    origin:process.env.CORS_ORIGIN, // Allowing Only a particular origin
    credentials:true
}))

app.use(express.json({limit:"16kb"})) // Configuring Express with json
app.use(express.urlencoded({extended:true,limit:"16kb"})) // Parses URL Encoded Data

app.use(express.static("public")) // Public assets
app.use(cookieParser())
// routes import

import userRouter from "./routes/user.routes.js"

// routes declaration


app.use("/api/v1/users",userRouter)
// http:localhost:8000/api/v1/users/register
export default app
import "dotenv/config"
import express from "express"
import userRouter from "./routes/user.js"
import postRouter from "./routes/post.js"
import commentRouter from "./routes/comments.js"
import cors from "cors"
import cookieParser from "cookie-parser"
import {createUser} from "./seeders/user.js"
import {comments} from "./seeders/comment.js"
import {followers}  from "./seeders/follower.js"
import {postByUser} from "./seeders/post.js"
import {replies}  from "./seeders/replies.js"
import {repost} from "./seeders/repost.js"
import { likes } from "./seeders/like.js"
import jwt from "jsonwebtoken"

// createUser(1)
// comments(1)
// postByUser(1)
// followers(1)

// replies(1)
// repost(1)
// likes(1)

const app=express()

const allowedOrigins = new Set(
    (process.env.CLIENT_ORIGINS || process.env.CLIENT_ORIGIN || "")
        .split(",")
        .map((origin) => origin.trim())
        .filter(Boolean)
)

app.use(cors({
    origin(origin, callback) {
        const isLocalDevelopmentOrigin = process.env.NODE_ENV !== "production"
            && /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin || "")

        if (!origin || allowedOrigins.has(origin) || isLocalDevelopmentOrigin) {
            return callback(null, true)
        }

        return callback(new Error(`Origin ${origin} is not allowed by CORS`))
    },
    credentials:true
}))
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({extended:true}))



app.use("/api/v1/user",userRouter)
app.use("/api/v1/post",postRouter)
app.use("/api/v1/comments",commentRouter)

const port = Number(process.env.PORT) || 5000

app.listen(port,()=>{
    console.log("server is running")
})

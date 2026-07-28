import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv"
import cors from "cors";
import connectDB from "./conf/DB.js";
import auth from "./routes/auth.js";
import playerProfile from "./routes/player.js";
import agentRouter from "./routes/agent.js";
import searchPlayer from "./routes/searsh.js";
import requestsRouter from "./routes/reques.js";
import messagesRouter from "./routes/message.js";
import http from "http"
import { Server } from "socket.io"
import initSocket from "./sockets/index.js";




dotenv.config()
const app =express()
app.use(cors())
app.use(express.json())

connectDB()

const server = http.createServer(app)
const io = new Server(server, {
    cors: { origin: "*" }
})
app.set('io', io)
initSocket(io)

app.use("/api/auth" , auth)
app.use("/api/player" , playerProfile)
app.use("/api/agent" , agentRouter)
app.use("/api/searsh" , searchPlayer)
app.use("/api/request" , requestsRouter)
app.use("/api/messages" , messagesRouter)

app.use((err, req, res, next) => {
    console.log(err)
    res.status(400).json({ message: err.message })
})










const port  = process.env.PORT
server.listen(port,()=>{
    console.log(`server is running on http://localhost:${port}`)
})    
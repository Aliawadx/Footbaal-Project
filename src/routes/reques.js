import express from "express";
import authMiddleware from "../middlewares/auth.js";
import { getMyConnectionRequests , sendRequest, respondToConnectionRequest, getSentConnectionRequests } from "../controllers/request.js";
import { setDriver } from "mongoose";
const router = express.Router()





router.post("/send" ,authMiddleware ,sendRequest)
router.get("/get" ,authMiddleware ,getMyConnectionRequests)
router.get("/sent" ,authMiddleware ,getSentConnectionRequests)
router.post("/respond/:id" ,authMiddleware ,respondToConnectionRequest)



export default router 

import { updateAgentProfile,getAgentProfile } from "../controllers/agent.js";
import express from "express";
import authMiddleware from "../middlewares/auth.js";

const router = express.Router()



router.get("/profile", authMiddleware, getAgentProfile)
router.put("/profile", authMiddleware, updateAgentProfile)


export default router
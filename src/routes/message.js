import express from "express";
import authMiddleware from "../middlewares/auth.js";
import { getMessages } from "../controllers/message.js";

const router = express.Router()

router.get("/:connectionId", authMiddleware, getMessages)

export default router

import express from "express";
import { searchPlayer } from "../controllers/playerSearsh.js";
import authMiddleware from "../middlewares/auth.js";

const router = express.Router()


router.get("/players" , authMiddleware, searchPlayer)



export default router
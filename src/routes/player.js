import express from "express";
import authMiddleware from "../middlewares/auth.js";
import upload from "../middlewares/upload.js";
import { updateMyProfile,getMyProfile, uploadVideo }from "../controllers/player.js";
const router = express.Router()



router.get("/profile" , authMiddleware,getMyProfile)
router.put("/profile" , authMiddleware , updateMyProfile)
router.post("/video", authMiddleware, upload.single("video"), uploadVideo)






export default router
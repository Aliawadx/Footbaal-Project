import express from "express";
import { logIn, register, uploadProfileImage } from "../controllers/auth.js";
import authMiddleware from "../middlewares/auth.js";
import { uploadImage } from "../middlewares/upload.js";

const router = express.Router()



router.post("/register" , register)
router.post("/login" , logIn)
router.post("/profile-image", authMiddleware, uploadImage.single("image"), uploadProfileImage)






export default router
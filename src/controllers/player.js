import  Player  from "../model/Player.js";
import User from "../model/User.js";
import cloudinary from "../conf/cloudinary.js";
import fs from "fs";

    export const getMyProfile = async(req,res)=>{
        try {
            const player  = await Player.findOne({userId : req.user._id}).populate('userId', 'userName email')

            if(!player){
                return res.status(404).json({message:"Player not found"})
            }

            res.status(200).json(player)
        } catch (error) {
            console.log(error)
            return res.status(500).json({message:"server error"})
        }
        
    }




export const updateMyProfile = async (req, res) => {
    try {
        const { displayName, position, age, currentClub, nationality } = req.body
        
        const player = await Player.findOne({ userId: req.user._id })
        
        if (!player) {
            return res.status(404).json({ message: "Player profile not found" })
        }
        
        if (displayName) player.displayName = displayName.trim()
        if (position) player.position = position
        if (age) player.age = age
        if (currentClub) player.currentClub = currentClub.trim()
        if (nationality) player.nationality = nationality.trim()
        
        await player.save()
        
        res.status(200).json({
            message: "Profile updated successfully",
            player
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "server error" })
    }
}


export const uploadVideo = async (req, res) => {
    try {
        
        if (!req.file) {
            return res.status(400).json({ message: "Video is required" })
        }

        const player = await Player.findOne({ userId: req.user._id })
        if (!player) {
        
            fs.unlinkSync(req.file.path)
            return res.status(404).json({ message: "Player not found" })
        }

        console.log(req.user);
console.log(req.body);
console.log(req.file);  
        const result = await cloudinary.uploader.upload(req.file.path, {
            resource_type: "video",
            folder: "football-connect/players-videos",
            timeout: 60000,
        })

        
        fs.unlinkSync(req.file.path)

        player.videos.push({
            url: result.secure_url,
            title: req.body.title || "",
        })

        await player.save()

        res.status(200).json({
            message: "Video uploaded successfully",
            video: result.secure_url,
        })
    } catch (error) {
        console.log(error)
        if (req.file) {
            fs.unlink(req.file.path, () => {})
        }
        res.status(500).json({ message: "server error" })
    }
}
import express from "express";
import jwt from "jsonwebtoken"
import User from "../model/User.js";
import Agent from "../model/Agent.js";
import bcrypt from "bcryptjs";
import Player from "../model/Player.js";
import cloudinary from "../conf/cloudinary.js";
import fs from "fs";



///register
export const register = async(req,res)=>{
    try {
        const {email,password,role,userName ,phone} =req.body

        if(!email || typeof email !=="string" || !email.trim()){
        return res.status(400).json({success:false , message:"email is requierd"})
        }
        if(!password || typeof password !=="string" || !password.trim()){
        return res.status(400).json({success:false , message:"password is requierd"})
        }
        if(!role ||!["Player" , "Agent"].includes(role)|| typeof role !=="string" ){
        return res.status(400).json({success:false , message:"Role is requierd"})
        }
        if(!phone || typeof phone !=="string" || !phone.trim()){
        return res.status(400).json({success:false , message:"phone number is requierd"})
        }


        const existUser = await User.findOne({email:email.trim().toLowerCase()})
        if(existUser){
            return res.status(400).json({message:"User already exist"})
        }

        const hashPassword = await bcrypt.hash(password,10)
        const newUser = new User({
            userName:userName.trim(),
            email:email.trim().toLowerCase(),
            password:hashPassword,
            role,
            phone
        })
        await newUser.save()

        if(newUser.role === "Player"){
            const NewPlayer = new Player({
                userId:newUser._id,
            
            })
            await NewPlayer.save()
        }
    
        
        if(newUser.role === "Agent"){
            const NewAgent = new Agent({
                userId:newUser._id
            })
            await NewAgent.save()
        }


const userResponse = newUser.toObject()
delete userResponse.password
res.status(201).json({
            success:true,
            message:"register successfully",
            user:userResponse
        })
        

    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"server error"})
    }
}









export const logIn = async(req,res)=>{
    try {
        const {email , password} = req.body
        if(!email.trim()|| typeof email!== "string" || !password.trim()|| typeof password !== "string"){
            return res.status(400).json({message:"Email and password are requierd"})
        }

        const existUser =await User.findOne({email:email.trim().toLowerCase()})
        if(!existUser){
            return res.status(404).json({message:"User not found"})
        }

        const isMatch = await bcrypt.compare(password , existUser.password)
        if(!isMatch){
            return res.status(400).json({message:"Email or password is not valid"})
        }

        const token = jwt.sign({userId : existUser._id} , process.env.JWT_SECRET , {expiresIn:'7d'})

        const userResponse = existUser.toObject()
        delete userResponse.password

        res.status(200).json({user:userResponse , token})
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"server error"})
    }
}


export const uploadProfileImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "Image is required" })
        }

        const result = await cloudinary.uploader.upload(req.file.path, {
            resource_type: "image",
            folder: "football-connect/profile-images",
            timeout: 30000,
        })

        fs.unlinkSync(req.file.path)

        const user = await User.findByIdAndUpdate(
            req.user._id,
            { profileImage: result.secure_url },
            { new: true }
        ).select("-password")

        res.status(200).json({
            message: "Profile image uploaded successfully",
            user
        })
    } catch (error) {
        console.log(error)
        if (req.file) {
            fs.unlink(req.file.path, () => {})
        }
        return res.status(500).json({ message: "server error" })
    }
}
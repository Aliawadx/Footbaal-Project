import mongoose from "mongoose";
import User from "./User.js";




const PlayerSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true,
        unique: true
    },
    displayName: {
        type: String,
        
        trim: true,
        minlength: 3
    },
    position: {
        type: String,
        enum: ["Goalkeeper", "Right Back", "Left Back", "Centre Back", "Midfielder", "Defensive Midfielder", "Attacking Midfielder", "Striker", "Left Winger", "Right Winger"]
        
    },
    age: {
        type: Number,
        default:""
    },
    currentClub: {
        type: String,
        trim: true,
        default: "Without a club"
    },
    nationality: {
        type: String,
        trim: true,
        default:"Egypt"
    },
    videos: [
        {
            url: { type: String, required: true },
            title: { type: String, trim: true, default: "" },
            uploadedAt: { type: Date, default: Date.now }
        }
    ],
    isAvailableForTransfer: {
        type: Boolean,
        default: true
    }
}, {timestamps: true})


const Player = mongoose.model("player" , PlayerSchema)

export default Player
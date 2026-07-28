import User from "./User.js";
import mongoose from "mongoose";


const ConnectionSchema  = new mongoose.Schema({
    fromAgent: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    toPlayer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    message: {
        type: String,
        trim: true,
        default: ""
    },
    status: {
        type: String,
        enum: ["pending", "accepted", "rejected"],
        default: "pending"
    }
}, {timestamps: true})

const Connection = mongoose.model("Connection", ConnectionSchema)
export default Connection


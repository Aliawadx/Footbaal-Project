import mongoose from "mongoose";


const AgentSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true,
        unique: true
    },
    agencyName: {
        type: String,
        trim: true,
        default: ""
    },
    licenseNumber: {
        type: String,
        trim: true,
        default: ""
    },
    verificationStatus: {
        type: String,
        enum: ["pending", "verified", "rejected"],
        default: "pending"
    }
}, {timestamps: true})



const Agent = mongoose.model("agent" , AgentSchema)
export default Agent
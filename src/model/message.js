
import mongoose from "mongoose"


const MessageSchema = new mongoose.Schema({
    connectionId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Connection",
        required: true
    },
    sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    text: {
        type: String,
        required: true,
        trim: true
    }
}, {timestamps: true})



const Messages = mongoose.model("messages" , MessageSchema)
export default Messages
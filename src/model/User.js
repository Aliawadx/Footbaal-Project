import mongoose from "mongoose";



const userSchema = new mongoose.Schema({
    userName: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        minlength: 4
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true,
        trim: true,
        minlength: 6
    },
    role: {
        type: String,
        enum: ["Player", "Admin", "Agent"],
        required: true
    },
    phone: {
        type: String,
        required: true,
        trim: true
    },
    profileImage: {
        type: String,
        default: ""
    }
}, {timestamps: true})




const User =  mongoose.model("user" , userSchema)
export default User
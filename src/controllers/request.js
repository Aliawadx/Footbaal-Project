
import Connection from "../model/Connection.js";
import Player from "../model/Player.js";
import User from "../model/User.js";

export const sendRequest = async(req, res) => {
    try {
        if(req.user.role !== "Agent"){
            return res.status(403).json({ message: "Only agents can send connection" })
        }
        
        const {message, playerId} = req.body

        if(!playerId){
            return res.status(400).json({ message: "Player Id is required" })
        }
        
        const player = await User.findById(playerId)
        if(!player || player.role !== "Player"){
            return res.status(404).json({message: "Player not found"})
        }

        const existingRequest = await Connection.findOne({
            fromAgent: req.user._id,
            toPlayer: playerId,
            status: "pending"
        })

        if(existingRequest){
            return res.status(409).json({message: "you already have a pending request"})
        }
        
        const connection = new Connection({
            fromAgent: req.user._id,
            toPlayer: playerId,
            message: message ? message.trim() : ""
        })
        await connection.save()

        res.status(201).json({message: "Connection request sent successfully", connection})

    } catch (error) {
        console.log(error)
        return res.status(500).json({message: "server error"})
    }
}


export const getMyConnectionRequests  = async(req,res)=>{
    try {
        if(req.user.role !== "Player"){
            return res.status(403).json({message:"only Players can view connections"})
        }

        const requests = await Connection.find({toPlayer:req.user._id}).populate("fromAgent","userName email").sort({createdAt:-1})

        if(!requests){
            return res.status(404).json({message:"you dont have any request"})
        }

        res.status(200).json(requests)
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"server error"})
    }


}   





export const getSentConnectionRequests = async (req, res) => {
    try {
        if (req.user.role !== "Agent") {
            return res.status(403).json({ message: "only Agents can view sent requests" })
        }

        const requests = await Connection.find({ fromAgent: req.user._id })
            .populate("toPlayer", "userName email")
            .sort({ createdAt: -1 })

        res.status(200).json(requests)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "server error" })
    }
}


export const respondToConnectionRequest = async (req, res) => {
    try {
        const { status } = req.body
        
        if (!["accepted", "rejected"].includes(status)) {
            return res.status(400).json({ message: "Status must be accepted or rejected" })
        }
        
        const connection = await Connection.findById(req.params.id)
        
        if (!connection) {
            return res.status(404).json({ message: "Connection request not found" })
        }
        
        if (connection.toPlayer.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "You are not authorized to respond to this request" })
        }
        
        if (connection.status !== "pending") {
            return res.status(400).json({ message: "This request has already been responded to" })
        }
        
        connection.status = status
        await connection.save()
        
        res.status(200).json({
            message: `Request ${status} successfully`,
            connection
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "server error" })
    }
}


import Connection from "../model/Connection.js";
import Messages from "../model/message.js";

import jwt from "jsonwebtoken";

function initSocket(io) {

    io.on("connection", (socket) => {

        const token = socket.handshake.query.token;

        if (!token) {
            socket.emit("error", "No token provided");
            socket.disconnect();
            return;
        }

        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            socket.data.userId = decoded.userId;
        } catch (error) {
            socket.emit("error", "Invalid token");
            socket.disconnect();
            return;
        }
        
        socket.on("joinRoom" , async (connectionId)=>{
            const connection = await Connection.findById(connectionId)
            if(!connection || connection.status !== "accepted"){
            socket.emit('error', 'Connection not found or not accepted')
            return
            }

            const userId = socket.data.userId
            const isParticipant  =  connection.fromAgent.toString() ===userId || 
                                    connection.toPlayer.toString()=== userId 

            if(!isParticipant){
            socket.emit('error', 'You are not part of this conversation')
            return
            }
            
    socket.join(connectionId)
    console.log(`user ${userId} joined room ${connectionId}`)
        })


        socket.on("sendMessage" ,async ({connectionId , text})=>{
            const connection = await Connection.findById(connectionId)
            if(!connection || connection.status !== "accepted"){
            socket.emit('error', 'Connection not found or not accepted')
            return
            }
            const userId = socket.data.userId;
            const isParticipant = connection.fromAgent.toString() === userId ||
            connection.toPlayer.toString() === userId;
            
            if (!isParticipant) {
        socket.emit('error', 'You are not part of this conversation');
        return;}
        
        if(!text){
            socket.emit('error', 'Text is requierd');
            return;}
            const message = await Messages.create({
                connectionId,
                sender:userId,
                text
            })
            const populatedMessage = await Messages.findById(message._id)
            .populate('sender', 'userName')
            
            io.to(connectionId).emit("newMessage", populatedMessage);
        })
    });
}




export default initSocket;
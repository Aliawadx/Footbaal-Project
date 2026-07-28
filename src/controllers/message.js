
import Connection from "../model/Connection.js";
import Messages from "../model/message.js";

export const getMessages = async (req, res) => {
    try {
        const { connectionId } = req.params

        const connection = await Connection.findById(connectionId)
        if (!connection) {
            return res.status(404).json({ message: "Connection not found" })
        }

        const userId = req.user._id.toString()
        const isParticipant = connection.fromAgent.toString() === userId ||
                            connection.toPlayer.toString() === userId

        if (!isParticipant) {
            return res.status(403).json({ message: "You are not part of this conversation" })
        }

        const messages = await Messages.find({ connectionId })
            .populate("sender", "userName")
            .sort({ createdAt: 1 })

        res.status(200).json(messages)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "server error" })
    }
}

import User from "../model/User.js";
import Agent from "../model/Agent.js";



export const getAgentProfile  = async(req,res)=>{

try {
    const agent = await Agent.findOne({userId: req.user._id })
    if(!agent){
        return res.status(404).json({message:"Agent not found"})
    }

    res.status(200).json(agent)

} catch (error) {
    console.log(error)
    return res.status(500).json({message:"server error"})
}
}



export const updateAgentProfile = async(req,res)=>{
    
    try {
        const{ agencyName,  licenseNumber} =req.body

    const agent = await Agent.findOne({userId :req.user._id})
    if(!agent){
        return res.status(404).json({message:"Agent not found"})
    }


    if(agencyName) agent.agencyName = agencyName.trim()
    if(licenseNumber) agent .licenseNumber = licenseNumber
    
        await agent.save()

        res.status(201).json(agent)
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"server error"})
    }


}
import User from "../model/User.js";
import Player from "../model/Player.js";


export const searchPlayer = async(req,res)=>{
    try {
        const {position, nationality, minAge, maxAge, isAvailableForTransfer} = req.query


    const filter = {}


    if(position) filter.position =position
    if(nationality) filter.nationality=nationality
    if(isAvailableForTransfer) filter.isAvailableForTransfer =isAvailableForTransfer


    if(minAge||maxAge){
        filter.age = {}
        if(minAge) filter.age.$gte = parseInt(minAge)
        if(maxAge) filter.age.$lte = parseInt(maxAge)    
    }


    const player =await Player.find(filter).populate("userId" , "userName email")

    res.status(200).json(player)
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"server error"})
    }

}
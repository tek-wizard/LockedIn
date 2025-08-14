import Session from "../models/sessions.model.js"

export const createSession=async (req,res,next)=>{
    try {
        const {userId,startTime,endTime}=req.body

        if(!userId || !startTime || !endTime){
            return res.status(400).json({
                message:"Provide all information"
            })
        }
        
        // const newSession=new Session({
        //     userId:userId,
        //     startTime:startTime,
        //     endTime:endTime
        // })

        const savedSession=await Session.create(req.body)


        res.status(201).json({
            message:"session created succesfully",
            session:savedSession
        })

        

    } catch (error) {
        return res.status(500).json({
            message:"Not able to create session",
            error:error
        })
    }
}
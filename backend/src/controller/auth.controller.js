import userModel from "../model/user.model";
import moduleName from 'module'



export const register=async (req,res)=>{
    const {email,contact,password,fullname,isSeller}=req.body;
    try {
        const existUser=await userModel.findOne({
            $or:[
                {email},{contact}
            ]
        })
        if(existUser){
            return res.status(400).json({message:"user with this email or contact already exist"})
        }
        const user=await userModel.create({
            email,
            contact,
            password,
            fullname,
            role:isSeller?"seller":"buyer"
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"server error"})
    }

}
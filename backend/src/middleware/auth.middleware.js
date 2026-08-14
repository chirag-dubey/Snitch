import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config';

export const authenticationSeller=(req,res,next)=>{
    const token=req.cookies.token;
    if(!token){
        return res.status(401).json({message:"Unauthorized"})
    }
    try{
        const decoded=jwt.verify(token,JWT_SECRET);
        const user=await userModel.findById(decoded.id);
        if(!user || user.role!=="seller"){
            return res.status(403).json({message:"Forbidden"})
        }
        req.user=user;
        next();
    }catch(err){
        return res.status(401).json({message:"Unauthorized"})
    }
}
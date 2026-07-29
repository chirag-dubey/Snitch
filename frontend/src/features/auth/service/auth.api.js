import axios from "axios";

const authApiInstance=axios.create({
 baseURL:"http://localhost:3000/api",
 withCredentials:true
})

export async function register({email,contact,password,fullname}){
    
const response =await authApiInstance.post("/register",{
    email,
    password,
    contact,
    fullname,
    isSeller
})
    }
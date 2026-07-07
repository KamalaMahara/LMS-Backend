import userModel from "../model/user.model.js"
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const register=async(req,res)=>{
  try{
      const{username,email,password}=req.body;

      if(!username || !email || !password){
        return res.status(400).json({
          message:"all the fields are required",

        })
      }
 
      const isUserExist= await userModel.findOne({
        username,email
      })
       if(isUserExist){
        return res.status(400).json({
          message:"user already exist"
        })
       }

       const hashedPassword= await bcrypt.hash(password,10); 
      
       const newUser = await userModel.create({
        username,
        email,
        password:hashedPassword
       })


      //  // send token using  jwt
      //   const token=jwt.sign({id:newUser._id},process.env.JWT_SECRET,{expiresIn:"1hr"})

      //   res.status(201).json({
      //     message:"user registered successfully",
      //     token
      //   })
      }
  catch(err){
   console.error("Error registering user:", err);
  }
}
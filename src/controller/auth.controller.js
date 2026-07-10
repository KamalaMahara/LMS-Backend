import userModel from "../model/user.model.js"
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import generateToken from "../../services.js";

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


        res.status(201).json({
          message:"user registered sucessfully"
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
export const login=async (req,res)=>{

  const {email,password}=req.body;
  try{
    if(!email ||!password){
      return res.status(400).json({
        meassage:"all the fields are required"
      })
    }
  }
  catch(err){
    console.error("error logging in user:",err);
  }

  //check email exist or not
  const user =await userModel.findOne({email});

  if(!user){
    return res.status(400).json({
      message:"user not found"
    })
  }

  //check password 
  if(!bcrypt.compare(password,user.password)){
    return res.status(400).json({
      message:"invalid password"
    })
  }
  
  //password is correct now generate token using jwt
  const token = generateToken(user._id);

  res.status(200).json({
    message:"login successful",
    token
  });

}
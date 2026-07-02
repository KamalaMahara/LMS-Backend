import userModel from "../model/user.model.js"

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
      
       const newUser = new usermodel({
        username,
        email,
        password:hashedPassword
       })
       
      }
  catch(err){
   console.error("Error registering user:", err);
  }
}
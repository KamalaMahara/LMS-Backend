import express from 'express';
import AuthRouter from './routes/auth.routes.js';
import connectDB from './configuration/database.js';
connectDB(); 
import cors from "cors";



const app=express();
app.use(express.json());
app.use(cors(
  {
    origin: "http://localhost:5173",
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  }
))

app.use('/', AuthRouter);


app.get('/',(req,res)=>{
  res.send("home page");
})

app.get('/about',(req,res)=>{
  res.send("about page")
})






export default app
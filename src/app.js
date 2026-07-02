import express from 'express';
import AuthRouter from './routes/auth.routes.js';
import connectDB from './configuration/database.js';
connectDB(); 

const app=express();
app.use(express.json());

app.use('/api/auth', AuthRouter);


app.get('/',(req,res)=>{
  res.send("home page");
})

app.get('/about',(req,res)=>{
  res.send("about page")
})






export default app
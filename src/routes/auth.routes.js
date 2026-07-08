import {Router} from "express";
import * as authController from "../controller/auth.controller.js";
const AuthRouter=Router();


AuthRouter.post('/register', authController.register); 
AuthRouter.post('/login', authController.login);


export default AuthRouter;

 //here in this file we just declare the api route for register and login and we will implement the logic in controller folder
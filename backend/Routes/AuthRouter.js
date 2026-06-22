import { Router } from "express";
import { forgotpassword, login, Resetpassword, signup } from '../controller/authController.js'
import { forgotPasswordValidation, loginValidation, resetPasswordValidation, signupValidation } from "../middleware/AuthValidation.js";

const router = Router();

router.post("/login",loginValidation ,login);

router.post('/signup',signupValidation, signup);

router.post('/forgotpassword',forgotPasswordValidation ,forgotpassword);

router.put('/resetpassword',resetPasswordValidation,Resetpassword);

export default router;
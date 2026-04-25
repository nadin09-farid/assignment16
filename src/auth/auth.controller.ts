import express from 'express';
import successResponse from '../common/response/success.response.js';
import AuthServices from './auth.service.js';
import type { LoginDto, SignupDtp } from './auth.dto.js';
import { validation } from '../middleware/validation.middleware.js';
import { loginSchema, signupSchema } from './auth.validation.js';


const authController = express.Router();

authController.get('/' , (req , res) => {
    return successResponse({res , msg: 'Auth Page' , statusCode : 200});
});
authController.post('/signup', validation(signupSchema) , async(req , res) => {
    const result =  await AuthServices.signup(req.body);
    return successResponse<any>({res , data: result , statusCode: 201});
});
authController.post('/login' ,validation(loginSchema) ,async(req , res) => {
const result = await AuthServices.login(req.body);
    return successResponse<{
        access_token: string;
        refresh_token: string;
    }>({res , data: result , statusCode: 200 });});
export default authController;
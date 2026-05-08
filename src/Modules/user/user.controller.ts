import express from 'express';
import { authentication } from '../../middleware/authentication.middleware.js';
import successResponse from '../../common/response/success.response.js';
import { validation } from '../../middleware/validation.middleware.js';
import { logoutSchema } from './user.validation.js';
import userService from './user.service.js';

const userRouter = express.Router();

userRouter.get('/' , authentication() , (req , res) =>{
    return successResponse({res , msg:' User Page ...' , data: req.user , statusCode: 200});
});

userRouter.post('/logout' , 
    authentication() , 
    validation(logoutSchema),
    async(req , res) =>{
        const result = await userService.logout(
            req.user._id,
            req.tokenPayload,
            req.body.logoutOption,
        );
    return successResponse({res , data: result , statusCode:200})
});


export default userRouter;
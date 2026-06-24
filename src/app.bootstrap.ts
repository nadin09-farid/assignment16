import express from 'express';
import authController from './Modules/auth/auth.controller.js';
import globalErrorHandlingMiddleware from './middleware/globalErr.middleware.js';
import { SERVER_PORT } from './config/config.service.js';
import testDBConnection from './DB/connection.js';
import { testRedisConnection } from './DB/Redis/redis.connection.js';
import userRouter from './Modules/user/user.controller.js';
import postController from './Modules/post/post.controller.js';
import { authentication } from './middleware/authentication.middleware.js';
import { createHandler } from 'graphql-http/lib/use/express';
import schema from './Modules/GQL/schema.gql.js';

async function bootStrap(){
    const app : express.Express = express();
    const port = SERVER_PORT
    
    app.use(express.json());
    await testDBConnection();
    await testRedisConnection();


    app.all('/graphql', 
        authentication(),
        createHandler({
            schema : schema ,
            context : (req) => ({
                user : req.raw.user , 
                tokenPayload : req.raw.tokenPayload,
            }) ,
        }),
    );

    app.use('/auth' , authController);
    app.use('/user' , userRouter);
    app.use('/post' , postController);
    

    app.post('/send-notification' , async (req , res) => {
        return res.json({body : req.body});
    }); 

    
    app.use(globalErrorHandlingMiddleware);

    app.listen(port , () => {
        console.log(`App listening on port ${port}`);
    });
}

export default bootStrap;
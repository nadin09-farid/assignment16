import express from 'express';
import authController from './Modules/auth/auth.controller.js';
import globalErrorHandlingMiddleware from './middleware/globalErr.middleware.js';
import { SERVER_PORT } from './config/config.service.js';
import testDBConnection from './DB/connection.js';
import { testRedisConnection } from './DB/Redis/redis.connection.js';
import userRouter from './Modules/user/user.controller.js';
async function bootStrap() {
    const app = express();
    const port = SERVER_PORT;
    app.use(express.json());
    await testDBConnection();
    await testRedisConnection();
    app.use('/auth', authController);
    app.use('/user', userRouter);
    app.use(globalErrorHandlingMiddleware);
    app.listen(port, () => {
        console.log(`App listening on port ${port}`);
    });
}
export default bootStrap;
//# sourceMappingURL=app.bootstrap.js.map
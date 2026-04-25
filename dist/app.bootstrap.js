import express from 'express';
import authController from './auth/auth.controller.js';
import globalErrorHandlingMiddleware from './middleware/globalErr.middleware.js';
import { SERVER_PORT } from './config/config.service.js';
import testDBConnection from './DB/connection.js';
async function bootStrap() {
    const app = express();
    const port = SERVER_PORT;
    app.use(express.json());
    await testDBConnection();
    app.use('/auth', authController);
    app.use(globalErrorHandlingMiddleware);
    app.listen(port, () => {
        console.log(`App listening on port ${port}`);
    });
}
export default bootStrap;
//# sourceMappingURL=app.bootstrap.js.map
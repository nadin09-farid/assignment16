import express from "express";
import authController from "./Modules/auth/auth.controller.js";
import globalErrorHandlingMiddleware from "./middleware/globalErr.middleware.js";
import { SERVER_PORT } from "./config/config.service.js";
import testDBConnection from "./DB/connection.js";
import { testRedisConnection } from "./DB/Redis/redis.connection.js";
import userRouter from "./Modules/user/user.controller.js";
import postController from "./Modules/post/post.controller.js";
import { authentication } from "./middleware/authentication.middleware.js";
import { createHandler } from "graphql-http/lib/use/express";
import schema from "./Modules/GQL/schema.gql.js";
import { Server, type ExtendedError } from "socket.io";
import tokenService from "./common/security/token.service.js";
import type { SocketAuthType } from "./common/interfaces/express.interface.js";
import z from "zod";
import { validationReakTime } from "./middleware/validation.middleware.js";
import realtimeGateway from "./Modules/chat/reallTime/realtime.gateway.js";
import s3bucketService from "./common/S3Bucket/s3bucket.service.js";
import successResponse from "./common/response/success.response.js";
import commentController from "./Modules/comment/comment.controller.js";

async function bootStrap() {
  const app: express.Express = express();
  const port = SERVER_PORT;

  app.use(express.json());
  await testDBConnection();
  await testRedisConnection();

  app.all(
    "/graphql",
    authentication(),
    createHandler({
      schema: schema,
      context: (req) => ({
        user: req.raw.user,
        tokenPayload: req.raw.tokenPayload,
      }),
    }),
  );

  app.use("/auth", authController);
  app.use("/user", userRouter);
  app.use("/post", postController);
  app.use("/comment", commentController);

  app.get("/pre-signed-upload/*path", async (req, res, next) => {
    const { path } = req.params;
    const { filename, download } = req.query;

    const Key = path.join("/");
    const result = await s3bucketService.createPreSignedGetFile({
      Key,
      filename: (filename as string) || (path[path.length - 1] as string),
      download: download as string,
    });
    return successResponse({ res, msg: "Done", statusCode: 200, data: result });
  });

  app.post("/send-notification", async (req, res) => {
    return res.json({ body: req.body });
  });

  app.use(globalErrorHandlingMiddleware);

  const server = app.listen(port, () => {
    console.log(`App listening on port ${port}`);
  });

  realtimeGateway.initializeTo(server);
}

export default bootStrap;

import express from "express";
import { authentication } from "../../middleware/authentication.middleware.js";
import successResponse from "../../common/response/success.response.js";
import { validation } from "../../middleware/validation.middleware.js";
import { logoutSchema } from "./user.validation.js";
import userService from "./user.service.js";
import cloudFileUpload from "../../common/multer/multer.config.js";
import { StorgaeApprochEnum } from "../../common/enums/multer.enum.js";
import { allowedFileFormats } from "../../common/multer/multer.validation.js";
import chatController from "../chat/chat.controller.js";

const userRouter = express.Router();
userRouter.use("/:userId/chat", chatController);

userRouter.get("/", authentication(), (req, res) => {
  return successResponse({
    res,
    msg: " User Page ...",
    data: req.user,
    statusCode: 200,
  });
});

userRouter.post(
  "/upload-profile-pic",
  authentication(),
  cloudFileUpload({
    storageApproch: StorgaeApprochEnum.Memory,
    fileSize: 25,
  }).single("profilePic"),
  async (req, res) => {
    const result = await userService.uploadProfilePic(
      req.file as Express.Multer.File,
      req.user,
    );
    return successResponse({
      res,
      msg: "Uploaded",
      statusCode: 201,
      data: result,
    });
  },
);

userRouter.post(
  "/upload-cover-pics",
  authentication(),
  cloudFileUpload({
    storageApproch: StorgaeApprochEnum.Memory,
    fileSize: 25,
  }).array("coverPics"),
  async (req, res) => {
    const result = await userService.uploadCoverPics(
      req.files as Express.Multer.File[],
      req.user,
    );
    return successResponse({
      res,
      msg: "Uploaded",
      statusCode: 201,
      data: result,
    });
  },
);

userRouter.delete("/", authentication(), async (req, res) => {
  const result = await userService.deleteUser(req.user);
  return successResponse({
    res,
    statusCode: 200,
    msg: "deleted",
    data: result,
  });
});

userRouter.post(
  "/logout",
  authentication(),
  validation(logoutSchema),
  async (req, res) => {
    const result = await userService.logout(
      req.user._id,
      req.tokenPayload,
      req.body.logoutOption,
    );
    return successResponse({ res, data: result, statusCode: 200 });
  },
);

export default userRouter;

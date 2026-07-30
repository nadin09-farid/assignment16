import { Router } from "express";
import cloudFileUpload from "../../common/multer/multer.config.js";
import { validation } from "../../middleware/validation.middleware.js";
import {
  createPostSchema,
  FindPostSchema,
  reactPostSchema,
  updatePostSchema,
} from "./post.validation.js";
import successResponse from "../../common/response/success.response.js";
import { authentication } from "../../middleware/authentication.middleware.js";
import postService from "./post.service.js";

const postController = Router();

postController.post(
  "/",
  authentication(),
  cloudFileUpload({}).array("attachments", 5),
  validation(createPostSchema),
  async (req, res) => {
    const result = await postService.createPost(
      req.body,
      req.user._id,
      req.files as Express.Multer.File[],
    );
    return successResponse<any>({ res, data: result });
  },
);

postController.patch(
  "/:postId",
  authentication(),
  cloudFileUpload({}).array("attachments", 5),
  validation(updatePostSchema),
  async (req, res) => {
    const result = await postService.updatePost(
      req.body,
      req.params.postId as string,
      req.user._id,
      req.files as Express.Multer.File[],
    );
    return successResponse<any>({ res, data: result });
  },
);

postController.post(
  "/react-post/:id",
  authentication(),
  validation(reactPostSchema),
  async (req, res) => {
    const result = await postService.likeOrDislikePost(
      req.params.id as string,
      req.query.react as string,
      req.user,
    );
    return successResponse({ res, data: result });
  },
);

postController.get(
  "/",
  authentication(),
  validation(FindPostSchema),
  async (req, res) => {
    const result = await postService.findPost(req.user, req.query);
    return successResponse<any>({ res, data: result });
  },
);

export default postController;

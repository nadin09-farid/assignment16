import { Router } from "express";
import { authentication } from "../../middleware/authentication.middleware.js";
import cloudFileUpload from "../../common/multer/multer.config.js";
import commentService from "./comment.service.js";
import successResponse from "../../common/response/success.response.js";
const commentController = Router();

commentController.post(
  "/:postId",
  authentication(),
  cloudFileUpload({}).array("attachments", 5),
  async (req, res) => {
    const result = await commentService.createComment(
      req.body,
      req.user,
      req.params.postId as string,
      req.files as Express.Multer.File[],
    );
    return successResponse({ res, data: result });
  },
);

commentController.post(
  "/:postId/reply/:commentId",
  authentication(),
  cloudFileUpload({}).array("attachments", 5),
  async (req, res) => {
    const result = await commentService.replyComment(
      req.body,
      req.user,
      req.params.postId as string,
      req.params.commentId as string,
      req.files as Express.Multer.File[],
    );
    return successResponse({ res, data: result });
  },
);

commentController.get("/:commentId", authentication(), async (req, res) => {
  const result = await commentService.getCommentDetails(
    req.params.commentId as string,
    req.user,
  );
  return successResponse({ res, data: result });
});

export default commentController;

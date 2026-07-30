import type { Types } from "mongoose";
import notificationService from "../../common/notification/notification.service.js";
import s3bucketService from "../../common/S3Bucket/s3bucket.service.js";
import type { IHUser } from "../../DB/Models/User.Model.js";
import redisService from "../../DB/Redis/redis.service.js";
import postRepo from "../../DB/Repo/post.repo.js";
import userRepo from "../../DB/Repo/user.repo.js";
import {
  BadRequestException,
  NotFoundException,
} from "../../common/exceptions/domain.exception.js";
import commentRepo from "../../DB/Repo/comment.repo.js";
import type { IPost } from "../../DB/Models/Post.Model.js";

class CommentService {
  private _postRepo = postRepo;
  private _commentRepo = commentRepo;
  private _userRepo = userRepo;
  private _notificationRepo = notificationService;
  private _redisService = redisService;
  private _s3Bucket = s3bucketService;

  async createComment(
    bodyData: any,
    user: IHUser,
    postId: Types.ObjectId | string,
    files?: Express.Multer.File[],
  ) {
    const { tags } = bodyData;
    const post = await this._postRepo.findOne({
      filter: {
        _id: postId,
        $or: this._postRepo.checkPostPrivacy(user),
      },
    });
    if (!post) {
      throw new NotFoundException("post not found");
    }

    const comment = this._commentRepo.getDBDoc(bodyData);

    if (tags?.length) {
      const mentionedUsers = await this._userRepo.find({
        filter: {
          _id: { $in: tags },
        },
      });

      if (tags.length != mentionedUsers?.length) {
        throw new BadRequestException(
          "Some or All the mentioned users don't exist ",
        );
      }

      for (const tag of tags) {
        const tokens = await this._redisService.getMemberFCMToken(tag);

        if (tokens.length) {
          await this._notificationRepo.sendNotifications({
            tokens,
            data: {
              title: "comment made",
              body: JSON.stringify({
                message: "You Have Been Tagged on comment",
                commentId: comment._id,
              }),
            },
          });
        }
      }
    }
    if (files?.length) {
      const paths = await this._s3Bucket.uploadFiles({
        files: files as Express.Multer.File[],
        path: `/Post/${post?._id}/comment/${comment._id}`,
      });
      comment.attachments = paths;
    }
    comment.createdBy = user._id as Types.ObjectId;
    comment.postId = post._id;
    return await comment.save();
  }

  async replyComment(
    bodyData: any,
    user: IHUser,
    postId: Types.ObjectId | string,
    commentId: Types.ObjectId | string,
    files?: Express.Multer.File[],
  ) {
    const { tags } = bodyData;
    const parentComment = await this._commentRepo.findOne({
      filter: { id: commentId, postId },
      options: {
        populate: [
          {
            path: "postId",
            match: {
              $or: this._postRepo.checkPostPrivacy(user),
            },
          },
        ],
      },
    });

    if (!parentComment || !(parentComment.postId as IPost)) {
      throw new NotFoundException("comment not found");
    }

    const comment = this._commentRepo.getDBDoc(bodyData);

    if (tags?.length) {
      const mentionedUsers = await this._userRepo.find({
        filter: {
          _id: { $in: tags },
        },
      });

      if (tags.length != mentionedUsers?.length) {
        throw new BadRequestException(
          "Some or All the mentioned users don't exist ",
        );
      }

      for (const tag of tags) {
        const tokens = await this._redisService.getMemberFCMToken(tag);

        if (tokens.length) {
          await this._notificationRepo.sendNotifications({
            tokens,
            data: {
              title: "comment made",
              body: JSON.stringify({
                message: "You Have Been Tagged on comment",
                commentId: comment._id,
              }),
            },
          });
        }
      }
    }
    if (files?.length) {
      const paths = await this._s3Bucket.uploadFiles({
        files: files as Express.Multer.File[],
        path: `/Post/${postId}/comment/${comment._id}`,
      });
      comment.attachments = paths;
    }
    comment.createdBy = user._id as Types.ObjectId;
    comment.postId = postId as Types.ObjectId;
    comment.commentId = commentId as Types.ObjectId;
    return await comment.save();
  }

  async getCommentDetails(commentId: Types.ObjectId | string, user: IHUser) {
    const comment = await this._commentRepo.findById({
      id: commentId as Types.ObjectId,
      options: {
        populate: [{ path: "replies" }],
      },
    });
    return comment;
  }
}
export default new CommentService();

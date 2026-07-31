import type { Types } from "mongoose";
import notificationService from "../../common/notification/notification.service.js";
import postRepo from "../../DB/Repo/post.repo.js";
import userRepo from "../../DB/Repo/user.repo.js";
import type { FindPostDto, PostDto, UpdatePostDto } from "./post.dto.js";
import {
  BadRequestException,
  NotFoundException,
} from "../../common/exceptions/domain.exception.js";
import redisService from "../../DB/Redis/redis.service.js";
import s3bucketService from "../../common/S3Bucket/s3bucket.service.js";
import type { IHUser } from "../../DB/Models/User.Model.js";

class PostService {
  private _postRepo = postRepo;
  private _userRepo = userRepo;
  private _notificationRepo = notificationService;
  private _redisService = redisService;
  private _s3Bucket = s3bucketService;

  async createPost(
    bodyData: any,
    userId: Types.ObjectId | string,
    files?: Express.Multer.File[],
  ) {
    if (bodyData.tags) {
      const mentionedUsers = await this._userRepo.find({
        filter: {
          _id: { $in: bodyData.tags },
        },
      });

      if (bodyData.tags.length != mentionedUsers?.length) {
        throw new BadRequestException(
          "Some or All the mentioned users don't exist ",
        );
      }
    }

    const post = this._postRepo.getDBDoc(bodyData);

    if (files?.length) {
      const filePaths = await this._s3Bucket.uploadFiles({
        files: files as Express.Multer.File[],
        path: `/Post/${post?._id}`,
      });
      post.attachments = filePaths;
    }

    // for (const tag of bodyData.tags || []) {
    //   // const tokens = await this._redisService.getUserBrowserTokens(tag);
    //   const tokens = await this._redisService.getMemberFCMToken(tag);

    //   if (tokens.length) {
    //     await this._notificationRepo.sendNotifications({
    //       tokens,
    //       data: {
    //         title: "Mention",
    //         body: JSON.stringify({
    //           postId: post?._id,
    //           message: "You Have Been Mentioned",
    //         }),
    //       },
    //     });
    //   }
    // }

    post.createdBy = userId as Types.ObjectId;
    return await this._postRepo.saveDBDoc(post);
  }

  async findPost(user: IHUser, queryData: FindPostDto) {
    const { page, size, search } = queryData;
    const searchQuery = search?.length
      ? { content: { $regex: search as string, $options: "i" } }
      : {};

    const posts = await this._postRepo.paginate({
      filter: {
        $or: this._postRepo.checkPostPrivacy(user),
        ...searchQuery,
      },
      page: +(page as number),
      size: +(size as number),
      options: {
        populate: [{ path: "comments", populate: { path: "commentId" } }],
      },
    });

    return posts;
  }

  async updatePost(
    bodyData: UpdatePostDto,
    userId: Types.ObjectId | string,
    postId: Types.ObjectId | string,
    files?: Express.Multer.File[],
  ) {
    const post = await this._postRepo.findOne({
      filter: { _id: postId, createdBy: userId },
    });
    if (!post) {
      throw new NotFoundException("post not found");
    }

    if (
      !post.content &&
      !bodyData.content &&
      !post.attachments?.length &&
      !files?.length &&
      post.attachments?.length == bodyData.removeFiles?.length
    ) {
      throw new BadRequestException("you cannot leave post empty");
    }

    let uploadedFiles: string[] = [];

    if (files?.length) {
      const filePaths = await this._s3Bucket.uploadFiles({
        files: files as Express.Multer.File[],
        path: `/Post/${post?._id}`,
      });
      uploadedFiles = filePaths;
    }

    if (bodyData.removeFiles?.length) {
      const removedFiles: { Key: string }[] = bodyData.removeFiles.map(
        (path) => {
          return { Key: path };
        },
      );
      await this._s3Bucket.deleteFiles(removedFiles);
    }

    // for (const tag of bodyData.tags || []) {
    //   // const tokens = await this._redisService.getUserBrowserTokens(tag);
    //   // const tokens = await this._redisService.getMemberFCMToken(tag);

    //   if (tokens.length) {
    //     await this._notificationRepo.sendNotifications({
    //       tokens,
    //       data: {
    //         title: "Mention",
    //         body: JSON.stringify({
    //           postId: post?._id,
    //           message: "You Have Been Mentioned",
    //         }),
    //       },
    //     });
    //   }
    // }

    return await this._postRepo.findOneAndUpdate({
      filter: { _id: postId },
      update: [
        {
          $set: {
            content: bodyData.content || post.content,
            privacy: bodyData.privacy || post.privacy,

            tags: {
              $setUnion: [
                {
                  $setDifference: ["$tags", bodyData.removeTags || []],
                },
                bodyData.tags || [],
              ],
            },
            attachments: {
              $setUnion: [
                {
                  $setDifference: ["$attachments", bodyData.removeFiles || []],
                },
                uploadedFiles || [],
              ],
            },
          },
        },
      ],
      options: {
        updatePipeline: true,
        returnDocument: "after",
      },
    });
  }

  async likeOrDislikePost(
    postId: Types.ObjectId | string,
    react: number | string,
    user: IHUser,
  ) {
    const updateQuery =
      react == 1
        ? { $addToSet: { likes: user._id } }
        : { $pull: { likes: user._id } };

    const post = await this._postRepo.findOneAndUpdate({
      filter: {
        _id: postId,
        $or: this._postRepo.checkPostPrivacy(user),
      },
      update: updateQuery,
      options: { returnDocument: "after" },
    });

    if (!post) {
      throw new NotFoundException("post not found");
    }
  }
}

export default new PostService();

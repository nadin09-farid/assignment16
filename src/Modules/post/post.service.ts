import type { Types } from "mongoose";
import notificationService from "../../common/notification/notification.service.js";
import postRepo from "../../DB/Repo/post.repo.js";
import userRepo from "../../DB/Repo/user.repo.js";
import type { PostDto } from "./post.dto.js";
import { BadRequestException } from "../../common/exceptions/domain.exception.js";
import redisService from "../../DB/Redis/redis.service.js";
import s3bucketService from "../../common/S3Bucket/s3bucket.service.js";
import type { IHUser } from "../../DB/Models/User.Model.js";





class PostService{
    private _postRepo = postRepo;
    private _userRepo = userRepo;
    private _notificationRepo = notificationService;
    private _redisService = redisService;
    private _s3Bucket = s3bucketService;


    async createPost (
        bodyData : any , 
        userId : Types.ObjectId |string,
        files?: Express.Multer.File[], 
    ){
        if(bodyData.tags){
            const mentionedUsers = await this._userRepo.find({
                filter:{
                    _id: {$in : bodyData.tags},
                },
            });

            if(bodyData.tags.length != mentionedUsers?.length){
                throw new BadRequestException("Some or All the mentioned users don't exist ");
            }
        }

        const post = this._postRepo.getDBDoc(bodyData);

        // if(files?.length){
        //     const filePaths = await this._s3Bucket.uploadFile({
        //         files : files as Express.Multer.File[],
        //         folderName  :`/Post/${post?._id}`,
        //     });
        //     post.attachments = filePaths,
        // }


            for(const tag of bodyData.tags || []){
                // const tokens = await this._redisService.getUserBrowserTokens(tag);
                const tokens = await this._redisService.getMemberFCMToken(tag);
                
                if(tokens.length){
                    await this._notificationRepo.sendNotifications({
                        tokens,
                        data:{
                            title: 'Mention',
                            body: JSON.stringify({
                                postId : post?._id,
                                message : 'You Have Been Mentioned'
                            }),
                        },
                    });
                }
            }


            post.createdBy = userId as Types.ObjectId;
            return await this._postRepo.saveDBDoc(post);
        
    }

    async findPost(user : IHUser){
        // public posts
        // friends posts
        // tagged posts
        // own posts

        return await this._postRepo.find({
            filter : {
                $or : this._postRepo.checkPostPrivacy(user),
            }
        })
    }
}

export default new PostService();
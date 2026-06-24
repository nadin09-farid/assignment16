import type { Types } from "mongoose";
import redisService from "../../DB/Redis/redis.service.js";
import userRepo from "../../DB/Repo/user.repo.js";
import type { JwtPayload } from "jsonwebtoken";
import s3bucketService from "../../common/S3Bucket/s3bucket.service.js";


class UserService {
    private _userRepo = userRepo;
    private _redisService = redisService;
    private _s3BucketService = s3bucketService;
    
    async logout(
        userId: string | Types.ObjectId,
        tokenData : JwtPayload,
        logoutOption : string
    ){
        if(logoutOption == 'all'){
            await this._userRepo.updateOne({
                filter : {_id : userId},
                update : {changeCreditTime : new Date()},
            });
        }
        else{
            await this._redisService.set({
                key : this._redisService.getBlackListTokenKey({
                    userId: userId as string,
                    tokenId : tokenData.jti as string,
                }),
                value : tokenData.jti as string,
                exValue : 60 * 60 * 24 * 365 - (Date.now() / 1000 - tokenData.iat!),
            });
        }
    }

    async uploadProfilePic(file : Express.Multer.File){
        return await this._s3BucketService.uploadFile(file);
    }
}

export default new UserService();
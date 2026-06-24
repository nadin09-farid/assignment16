import { PostPrivacyEnum } from "../../common/enums/post.enums.js";
import type { IPost } from "../Models/Post.Model.js";
import postModel from "../Models/Post.Model.js";
import type { IHUser } from "../Models/User.Model.js";
import DBRepo from "./db.repo.js";





class PostRepo extends DBRepo<IPost>{
    constructor(){
        super(postModel);
    }

    checkPostPrivacy(user : IHUser){
        return [
            {privacy : PostPrivacyEnum.Public},
            {
                createdBy : { $in : user.friends!},
                privacy : PostPrivacyEnum.Friends,
            },
            {tags : {$in : [user._id]}},
            {createdBy : user._id},
        ];
    }
}

export default new PostRepo();
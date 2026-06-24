import { Schema, Types, type HydratedDocument , model } from "mongoose";
import { PostPrivacyEnum } from "../../common/enums/post.enums.js";


export interface IPost {
    content?: string;
    attachments?: string;
    likes?: Types.ObjectId[];
    tags?: Types.ObjectId[];
    privacy : PostPrivacyEnum;
    createdBy: Types.ObjectId;
    deletedAt : Date;
}

export type HIPost = HydratedDocument<IPost>;

const postSchema = new Schema<IPost>(
    {
        content:{
            type: String,
            required: function(): boolean{
                return !this.attachments?.length;
            },
        },
        attachments : [String],
        likes : [{type: Types.ObjectId , ref : 'User'}],
        tags : [{type: Types.ObjectId , ref : 'User'}],

        privacy: {
            type : Number,
            enum: PostPrivacyEnum,
            default: PostPrivacyEnum.Public,
        },
        createdBy: {type : Types.ObjectId , ref:"User" , required: true},
        deletedAt: Date,
    },
    {
        timestamps: true,
    },
);


postSchema.pre(["findOne" , "find"], function(){
    const query = this.getQuery();
    if(!query.getSoftDelete){
        this.setQuery({...query, deletedAt: {$exists: false}});
    }
});


const postModel = model<IPost>('Post' , postSchema);
export default postModel;
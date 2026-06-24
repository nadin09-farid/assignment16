import z from "zod";
import { PostPrivacyEnum } from "../../common/enums/post.enums.js";
import { Types } from "mongoose";



export const createPostSchema = {
    body: z
    .object({
        content : z.string().min(3).max(1000).optional(),
        files : z.array(z.any()).optional(),
        tags : z.array(z.any()).optional(),
        privacy : z.coerce.number().default(PostPrivacyEnum.Public),
    })
    .superRefine((args, ctx)=>{
        if(!args.files?.length && !args.content){
            ctx.addIssue({
                code: 'custom',
                path: ['content'],
                message: 'You Should Add Content At Least Or Upload One Attachment',
            });
        }

        for(const tag of args.tags as string[]){
            if(!Types.ObjectId.isValid(tag)){
                ctx.addIssue({
                code: 'custom',
                path: ['tags'],
                message: `Invalid tag ObjectID ${tag}`,
                });
            }
        }

        const uniqueTags = [...new Set(args.tags)];

        if(uniqueTags.length != args.tags?.length){
            ctx.addIssue({
                code: 'custom',
                path: ['tags'],
                message: 'Duplicated Values',
            });
        }
    }),
};
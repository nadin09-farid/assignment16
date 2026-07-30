import z from "zod";
import { PostPrivacyEnum } from "../../common/enums/post.enums.js";
import { Types } from "mongoose";
import { commonValidationFields } from "../../middleware/validation.middleware.js";

export const createPostSchema = {
  body: z
    .object({
      content: z.string().min(3).max(1000).optional(),
      files: z.array(z.any()).optional(),
      tags: z.array(z.any()).optional(),
      privacy: z.coerce.number().default(PostPrivacyEnum.Public),
    })
    .superRefine((args, ctx) => {
      if (!args.files?.length && !args.content) {
        ctx.addIssue({
          code: "custom",
          path: ["content"],
          message: "You Should Add Content At Least Or Upload One Attachment",
        });
      }

      for (const tag of args.tags as string[]) {
        if (!Types.ObjectId.isValid(tag)) {
          ctx.addIssue({
            code: "custom",
            path: ["tags"],
            message: `Invalid tag ObjectID ${tag}`,
          });
        }
      }

      const uniqueTags = [...new Set(args.tags)];

      if (uniqueTags.length != args.tags?.length) {
        ctx.addIssue({
          code: "custom",
          path: ["tags"],
          message: "Duplicated Values",
        });
      }
    }),
};

export const FindPostSchema = {
  query: z.object({
    page: z.coerce.number().optional(),
    size: z.coerce.number().optional(),
    search: z.string().optional(),
  }),
};

export const updatePostSchema = {
  body: z
    .object({
      content: z.string().min(3).max(1000).optional(),
      tags: z.array(commonValidationFields.id).optional(),
      removeTags: z.array(commonValidationFields.id).optional(),
      files: z.array(z.any()).optional(),
      removeFiles: z.array(z.string()).optional(),
      privacy: z.number().optional(),
    })
    .superRefine((args, ctx) => {
      if (args.tags?.length) {
        const uniqueTags = [...new Set(args.tags)];

        if (args.tags?.length != uniqueTags.length) {
          ctx.addIssue({
            code: "custom",
            message: "duplicated tag",
          });
        }
      }
    }),
  params: z.object({
    postId: commonValidationFields.id,
  }),
};

export const reactPostSchema = {
  query: z.object({
    react: z.coerce.number(),
  }),
};

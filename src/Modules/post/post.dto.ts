import type z from "zod";
import type {
  createPostSchema,
  FindPostSchema,
  updatePostSchema,
} from "./post.validation.js";

export type PostDto = z.infer<typeof createPostSchema.body>;
export type UpdatePostDto = z.infer<typeof updatePostSchema.body>;
export type FindPostDto = z.infer<typeof FindPostSchema.query>;

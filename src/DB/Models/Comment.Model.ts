import { Schema, Types, type HydratedDocument, model } from "mongoose";
import { PostPrivacyEnum } from "../../common/enums/post.enums.js";
import type { IPost } from "./Post.Model.js";

export interface IComment {
  content?: string;
  attachments?: string[];
  likes?: Types.ObjectId[];
  tags?: Types.ObjectId[];
  postId: Types.ObjectId | IPost;
  commentId: Types.ObjectId;
  createdBy: Types.ObjectId;
  deletedAt: Date;
}

export type HIComment = HydratedDocument<IComment>;

const commentSchema = new Schema<IComment>(
  {
    content: {
      type: String,
      required: function (): boolean {
        return !this.attachments?.length;
      },
    },
    attachments: [String],
    likes: [{ type: Types.ObjectId, ref: "User" }],
    tags: [{ type: Types.ObjectId, ref: "User" }],

    createdBy: { type: Types.ObjectId, ref: "User", required: true },
    postId: { type: Types.ObjectId, ref: "Post", required: true },
    commentId: { type: Types.ObjectId, ref: "Comment" },
    deletedAt: Date,
  },
  {
    timestamps: true,
    toObject: { virtuals: true },
    toJSON: { virtuals: true },
  },
);

commentSchema.pre(["findOne", "find"], function () {
  const query = this.getQuery();
  if (!query.getSoftDelete) {
    this.setQuery({ ...query, deletedAt: { $exists: false } });
  }
});

commentSchema.virtual("replies", {
  localField: "_id",
  foreignField: "commentId",
  ref: "Comment",
  justOne: true,
});

const commentModel = model<IComment>("Comment", commentSchema);
export default commentModel;

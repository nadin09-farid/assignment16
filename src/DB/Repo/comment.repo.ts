import type { IComment } from "../Models/Comment.Model.js";
import commentModel from "../Models/Comment.Model.js";
import DBRepo from "./db.repo.js";

class CommentRepo extends DBRepo<IComment> {
  constructor() {
    super(commentModel);
  }
}

export default new CommentRepo();

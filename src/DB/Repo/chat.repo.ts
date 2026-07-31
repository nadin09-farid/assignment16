import type { IChat } from "../Models/Chat.Model.js";
import chatModel from "../Models/Chat.Model.js";
import DBRepo from "./db.repo.js";

class ChatRepo extends DBRepo<IChat> {
  constructor() {
    super(chatModel);
  }
}

export default new ChatRepo();

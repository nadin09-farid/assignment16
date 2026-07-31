import type { Server } from "socket.io";
import type { SocketAuthType } from "../../../common/interfaces/express.interface.js";
import redisService from "../../../DB/Redis/redis.service.js";
import { validationReakTime } from "../../../middleware/validation.middleware.js";
import { testSchema } from "../chat.validation.js";
import chatService from "./chat.service.js";

class ChatEvents {
  private _chatService = chatService;
  private _redisService = redisService;

  getChatEvent(socket: SocketAuthType) {
    return socket.on("getChat", async (args) => {
      console.log(args);
      validationReakTime(testSchema, args);
    });
  }

  sendMessage(socket: SocketAuthType, io: Server) {
    return socket.on("sendMessage", async (args) => {
      console.log(args);
      await this._chatService.sendMessage(args, socket.data.user);
      const socketIds = await this._redisService.getMemberSocketIoIds(
        socket.data.user._id,
      );
      io.to(socketIds).emit("successMessage", args);

      const socketIdAnotherUser = await this._redisService.getMemberSocketIoIds(
        args.sendTo,
      );

      if (socketIdAnotherUser.length) {
        io.to(socketIdAnotherUser).emit("newMessage", {
          content: args.content,
          from: socket.data.user._id,
        });
      }
    });
  }

  sendGroupMessage(socket: SocketAuthType, io: Server) {
    return socket.on("sendGroupMessage", async (args) => {
      console.log(args);
      await this._chatService.sendGroupMessage(args, socket.data.user);
      const socketIds = await this._redisService.getMemberSocketIoIds(
        socket.data.user._id,
      );
      io.to(socketIds).emit("successMessage", {
        content: args.content,
        sendTo: args.groupId,
      });
    });
  }
  joinRoom(socket: SocketAuthType, io: Server) {
    return socket.on("join_room", async (args) => {
      socket.join(args.roomId);
    });
  }
}

export const chatEvent = new ChatEvents();

import type { SocketAuthType } from "../../../common/interfaces/express.interface.js";
import { chatEvent } from "./chat.event.js";



class ChatGateway{
    private _chatEvent = chatEvent;
    
    registerEvents(socket: SocketAuthType){
        this._chatEvent.getChatEvent(socket);
    }
}

export default new ChatGateway();
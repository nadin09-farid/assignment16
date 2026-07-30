import type { SocketAuthType } from "../../../common/interfaces/express.interface.js";
import { validationReakTime } from "../../../middleware/validation.middleware.js";
import { testSchema } from "../chat.validation.js";


class ChatEvents {
    getChatEvent(socket : SocketAuthType){
        return socket.on('getChat' , async(args) => {
            console.log(args);
            validationReakTime(testSchema , args);
        });
    }
}

export const chatEvent = new ChatEvents();
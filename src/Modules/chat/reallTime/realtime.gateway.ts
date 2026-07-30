import { Server, type ExtendedError } from "socket.io";
import type { SocketAuthType } from "../../../common/interfaces/express.interface.js";
import tokenService from "../../../common/security/token.service.js";
import chatGateawy from "./chat.gateawy.js";
import {Server as httpServer} from 'http';

class RealTimeGateWay {
    private _tokenService = tokenService;
    private _chatGateway = chatGateawy;

    authentication = async(
        socket : SocketAuthType,
        next : (err? : ExtendedError) => void
    ) =>{
        try {
            const {user , verifiedToken} = await this._tokenService.checkToken(
                socket.handshake.auth.authorization
            );
            socket.data = {user , verifiedToken};
            next();
        } catch (error) {
            next(error as ExtendedError) // socket.emit("connect_error" , error) -->  the same
        }
    };

    initializeTo(server : httpServer){
        const io = new Server(server , {cors : {origin : "*"}});
        
        io.use(this.authentication);
        
        io.on('connection' , async (socket : SocketAuthType) => {
            this._chatGateway.registerEvents(socket);
    });
}
}

export default new RealTimeGateWay();
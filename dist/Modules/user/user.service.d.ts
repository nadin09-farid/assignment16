import type { Types } from "mongoose";
import type { JwtPayload } from "jsonwebtoken";
declare class UserService {
    private _userRepo;
    private _redisService;
    logout(userId: string | Types.ObjectId, tokenData: JwtPayload, logoutOption: string): Promise<void>;
}
declare const _default: UserService;
export default _default;
//# sourceMappingURL=user.service.d.ts.map
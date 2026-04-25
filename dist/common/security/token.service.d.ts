import type { SignOptions } from "jsonwebtoken";
import { RoleEnum } from "../enums/user.enums.js";
import jwt from "jsonwebtoken";
import type { IHUser } from "../../DB/Models/User.Model.js";
declare class TokenService {
    constructor();
    getSignature(role?: RoleEnum): {
        accessSignature: string;
        refreshSignature: string;
    };
    generateToken({ payload, siganture, options, }: {
        payload?: string | object;
        siganture: string;
        options?: SignOptions;
    }): string;
    verifyToken({ token, siganture }: {
        token: string;
        siganture: string;
    }): string | jwt.JwtPayload;
    decodeToken(token: string): string | jwt.JwtPayload | null;
    generateAccessAndRefreshTokens(user: IHUser): {
        access_token: string;
        refresh_token: string;
    };
}
declare const _default: TokenService;
export default _default;
//# sourceMappingURL=token.service.d.ts.map
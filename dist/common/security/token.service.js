import { TOKEN_SIGNATURE_ADMIN_ACCESS, TOKEN_SIGNATURE_ADMIN_REFRESH, TOKEN_SIGNATURE_USER_ACCESS, TOKEN_SIGNATURE_USER_REFRESH } from "../../config/config.service.js";
import { RoleEnum } from "../enums/user.enums.js";
import jwt from "jsonwebtoken";
import { randomUUID } from 'crypto';
import { TokenType } from "../enums/token.enum.js";
class TokenService {
    constructor() { }
    getSignature(role = RoleEnum.User) {
        let accessSignature = '';
        let refreshSignature = '';
        switch (role) {
            case RoleEnum.User:
                accessSignature = TOKEN_SIGNATURE_USER_ACCESS,
                    refreshSignature = TOKEN_SIGNATURE_USER_REFRESH;
                break;
            case RoleEnum.Admin:
                accessSignature = TOKEN_SIGNATURE_ADMIN_ACCESS;
                refreshSignature = TOKEN_SIGNATURE_ADMIN_REFRESH;
                break;
        }
        return { accessSignature, refreshSignature };
    }
    ;
    generateToken({ payload = {}, siganture, options = {}, }) {
        return jwt.sign(payload, siganture, options);
    }
    ;
    verifyToken({ token, siganture }) {
        return jwt.verify(token, siganture);
    }
    ;
    decodeToken(token) {
        return jwt.decode(token);
    }
    ;
    generateAccessAndRefreshTokens(user) {
        const { accessSignature, refreshSignature } = this.getSignature(user.role);
        const tokenId = randomUUID();
        `   `;
        const access_token = this.generateToken({
            siganture: accessSignature,
            options: {
                audience: [String(user.role), TokenType.access],
                expiresIn: 60 * 15,
                subject: user._id.toString(),
                jwtid: tokenId,
            },
        });
        const refresh_token = this.generateToken({
            siganture: refreshSignature,
            options: {
                audience: [String(user.role), TokenType.refresh],
                expiresIn: "1y",
                subject: user._id.toString(),
                jwtid: tokenId,
            },
        });
        return { access_token, refresh_token };
    }
    ;
}
;
export default new TokenService();
//# sourceMappingURL=token.service.js.map
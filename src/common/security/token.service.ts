import type { JwtPayload, SignOptions } from "jsonwebtoken";
import { TOKEN_SIGNATURE_ADMIN_ACCESS, TOKEN_SIGNATURE_ADMIN_REFRESH, TOKEN_SIGNATURE_USER_ACCESS, TOKEN_SIGNATURE_USER_REFRESH } from "../../config/config.service.js";
import { RoleEnum } from "../enums/user.enums.js";
import jwt from "jsonwebtoken";
import type { IHUser } from "../../DB/Models/User.Model.js";
import { randomUUID } from 'crypto';
import { TokenType } from "../enums/token.enum.js";
import redisService from "../../DB/Redis/redis.service.js";
import userService from "../../Modules/user/user.service.js";
import { BadRequestException, UnauthorizedException } from "../exceptions/domain.exception.js";
import userRepo from "../../DB/Repo/user.repo.js";

class TokenService {
    private _redisService = redisService;
    private _userRepo =  userRepo;
    constructor() { }

    getSignature(role: RoleEnum = RoleEnum.User): {
        accessSignature: string;
        refreshSignature: string;
    } {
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
    };

    generateToken(
        { payload = {},
            siganture,
            options = {},
        }: {
            payload?: string | object;
            siganture: string;
            options?: SignOptions;
        }) {
        return jwt.sign(payload, siganture, options);
    };

    verifyToken(
        { token, siganture }: { token: string; siganture: string }) {
        return jwt.verify(token, siganture);
    };

    async checkToken(token : string , tokenTypeParam = TokenType.access){
        const decodedToken = this.decodeToken(token) as JwtPayload;

            if(!decodedToken || !decodedToken.aud){
                throw new UnauthorizedException('Invalid Token Payload');
            }
            
            const [userRole , tokenType] = decodedToken.aud;
        
            if(tokenType != tokenTypeParam){
                throw new BadRequestException('Invalid Token Type');
            }

        
            const {accessSignature , refreshSignature} = this.getSignature(
                Number(userRole) as RoleEnum
            );
        
            const verifiedToken = this.verifyToken({
                token : token ,
                siganture : 
                tokenTypeParam == TokenType.access ? accessSignature : refreshSignature,
            }) as JwtPayload ;
// bn check lw la2ena aandna fel tokenmodel doc bel id bta3 el token elli galy fa hna baa bn stop w n2oolo 
// en m7tag l login tany yaani token gdeeda
            if(
                verifiedToken.jti &&
                (await this._redisService.exists(
                    this._redisService.getBlackListTokenKey({
                        userId : verifiedToken.sub as string,
                        tokenId: verifiedToken.jti,
                    }),
                ))
            ){
                throw new UnauthorizedException('you need to login again');
            };
        
            const user = await this._userRepo.findById({
                id : verifiedToken.sub as string,
            });
        
            if(!user){
                throw new UnauthorizedException('Account not found , signup again');
            };


            if(new Date(verifiedToken.iat! * 1000) < user.changeCreditTime!){
                throw new UnauthorizedException('You need to login again');
            }

            return { user , verifiedToken};
    }

    decodeToken(token: string) {
        return jwt.decode(token);
    };

    generateAccessAndRefreshTokens(user: IHUser) {
        const { accessSignature, refreshSignature } = this.getSignature(user.role);
        const tokenId = randomUUID();
`   `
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
    };
};
export default new TokenService();

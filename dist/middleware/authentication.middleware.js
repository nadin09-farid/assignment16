import { TokenType } from "../common/enums/token.enum.js";
import { BadRequestException, UnauthorizedException } from "../common/exceptions/domain.exception.js";
import tokenService from "../common/security/token.service.js";
import redisService from "../DB/Redis/redis.service.js";
import userRepo from "../DB/Repo/user.repo.js";
export function authentication(tokenTypeParam = TokenType.access) {
    return async (req, res, next) => {
        const { authorization } = req.headers;
        const [bearerKey, token] = authorization.split(" ");
        if (bearerKey != "Bearer") {
            throw new BadRequestException('Invalid bearer key');
        }
        ;
        if (!token) {
            throw new UnauthorizedException('You Need to Login First');
        }
        const decodedToken = tokenService.decodeToken(token);
        if (!decodedToken || !decodedToken.aud) {
            throw new UnauthorizedException('Invalid Token Payload');
        }
        const [userRole, tokenType] = decodedToken.aud;
        if (tokenType != tokenTypeParam) {
            throw new BadRequestException('Invalid Token Type');
        }
        const { accessSignature, refreshSignature } = tokenService.getSignature(Number(userRole));
        const verifiedToken = tokenService.verifyToken({
            token: token,
            siganture: tokenTypeParam == TokenType.access ? accessSignature : refreshSignature,
        });
        // bn check lw la2ena aandna fel tokenmodel doc bel id bta3 el token elli galy fa hna baa bn stop w n2oolo 
        // en m7tag l login tany yaani token gdeeda
        if (verifiedToken.jti &&
            (await redisService.exists(redisService.getBlackListTokenKey({
                userId: verifiedToken.sub,
                tokenId: verifiedToken.jti,
            })))) {
            throw new UnauthorizedException('you need to login again');
        }
        ;
        const user = await userRepo.findById({
            id: verifiedToken.sub,
        });
        if (!user) {
            throw new UnauthorizedException('Account not found , signup again');
        }
        ;
        if (new Date(verifiedToken.iat * 1000) < user.changeCreditTime) {
            throw new UnauthorizedException('You need to login again');
        }
        //bt add fel req 2 keys user shaiel el data bta3t el user wel tany shaiel el data bta3et el token 
        req.user = user;
        req.tokenPayload = verifiedToken;
        next();
    };
}
//# sourceMappingURL=authentication.middleware.js.map
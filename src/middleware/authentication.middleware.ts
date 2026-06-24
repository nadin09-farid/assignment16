import type { Request , Response, NextFunction } from "express";
import { TokenType } from "../common/enums/token.enum.js";
import { BadRequestException, UnauthorizedException } from "../common/exceptions/domain.exception.js";
import tokenService from "../common/security/token.service.js";
import type { JwtPayload } from "jsonwebtoken";
import type { RoleEnum } from "../common/enums/user.enums.js";
import redisService from "../DB/Redis/redis.service.js";
import userRepo from "../DB/Repo/user.repo.js";


export function authentication (tokenTypeParam = TokenType.access){
    return async(req: Request , res :Response , next : NextFunction) => {

            const {authorization} = req.headers;
        
            const [bearerKey , token] = authorization!.split(" ");
            
            if(bearerKey != "Bearer"){
                throw new BadRequestException ('Invalid bearer key')
            };
            if(!token){
                throw new UnauthorizedException('You Need to Login First');
            }
            
            const decodedToken = tokenService.decodeToken(token) as JwtPayload;

            if(!decodedToken || !decodedToken.aud){
                throw new UnauthorizedException('Invalid Token Payload');
            }
            
            const [userRole , tokenType] = decodedToken.aud;
        
            if(tokenType != tokenTypeParam){
                throw new BadRequestException ('Invalid Token Type');
            }

        
            const {accessSignature , refreshSignature} = tokenService.getSignature(
                Number(userRole) as RoleEnum
            );
        
            const verifiedToken = tokenService.verifyToken({
                token : token ,
                siganture : 
                tokenTypeParam == TokenType.access ? accessSignature : refreshSignature,
            }) as JwtPayload ;
// bn check lw la2ena aandna fel tokenmodel doc bel id bta3 el token elli galy fa hna baa bn stop w n2oolo 
// en m7tag l login tany yaani token gdeeda
            if(
                verifiedToken.jti &&
                (await redisService.exists(
                    redisService.getBlackListTokenKey({
                        userId : verifiedToken.sub as string,
                        tokenId: verifiedToken.jti,
                    }),
                ))
            ){
                throw new UnauthorizedException('you need to login again');
            };
        
            const user = await userRepo.findById({
                id : verifiedToken.sub as string,
            });
        
            if(!user){
                throw new UnauthorizedException('Account not found , signup again');
            };


            if(new Date(verifiedToken.iat! * 1000) < user.changeCreditTime!){
                throw new UnauthorizedException('You need to login again');
            }

//bt add fel req 2 keys user shaiel el data bta3t el user wel tany shaiel el data bta3et el token 
            req.user = user;
            req.tokenPayload = verifiedToken;
            next();
    }
}
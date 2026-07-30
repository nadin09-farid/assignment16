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
            
            const{user, verifiedToken} = await tokenService.checkToken(
                token , 
                tokenTypeParam
            );

//bt add fel req 2 keys user shaiel el data bta3t el user wel tany shaiel el data bta3et el token 
            req.user = user;
            req.tokenPayload = verifiedToken;
            next();
    }
}
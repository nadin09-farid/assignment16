import type { IHUser } from "../DB/Models/User.Model.js";
import UserRepo from "../DB/Repo/user.repo.js";
import type { LoginDto, SignupDtp } from "./auth.dto.js";
import { BadRequestException, ConflictException, NotFoundException } from "../common/exceptions/domain.exception.js";
import { compareOperation, hashOperation } from "../common/security/hash.js";
import { encryptValue } from "../common/security/encrypt.js";
import tokenService from "../common/security/token.service.js";

class AuthService { 
    private _userRepo = new UserRepo();
    private _tokenService = tokenService;
    constructor(){}

    public async signup(bodyData : SignupDtp) : Promise<IHUser>{
        const {email} = bodyData;
        const isEmail = await this._userRepo.findOne({filter : {email}});
        
        if(isEmail){
            throw new ConflictException('Email Already Exists');
        }

        bodyData.password = await hashOperation({plainText: bodyData.password});
        if(bodyData.phone){
            const phoneEncrypted = encryptValue({value: bodyData.phone});
            bodyData.phone = phoneEncrypted;
        }
        const [user] = await this._userRepo.create({data : [bodyData]});
        return user!;
    }

    public async login(body : LoginDto){
        const {email , password} = body;
        const user = await this._userRepo.findOne({
            filter : {email},
        });

        if(!user){
            throw new NotFoundException('Invalid Info');
        }
        // if(!user.confirmEmail){
        //     throw new BadRequestException('You need to confirm Your Email First');
        // }

        const isPasswordValid = await compareOperation({
            plainValue : password , 
            hashedValue : user.password,
        });
        if(!isPasswordValid){
            throw new NotFoundException('Invalid Info');
        }
        return this._tokenService.generateAccessAndRefreshTokens(user);
    }
}


// hna ba5aly el file elli 3ayez y import y import the instence , 34an lw msln aande kaza file hai import maifdlsh kol marra y import 
// instence gdeda w hya hya nfs kol haga ba consume el memory ala el fady
export default new AuthService();
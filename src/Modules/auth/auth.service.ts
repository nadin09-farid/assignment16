import type { IHUser } from "../../DB/Models/User.Model.js";
import UserRepo from "../../DB/Repo/user.repo.js";
import type { ConfirmEmailDto, LoginDto, ResetForgetPasswordDto, SignupDtp, VerifyForgetPasswordDto } from "./auth.dto.js";
import { BadRequestException, ConflictException, NotFoundException } from "../../common/exceptions/domain.exception.js";
import { compareOperation, hashOperation } from "../../common/security/hash.js";
import { encryptValue } from "../../common/security/encrypt.js";
import tokenService from "../../common/security/token.service.js";
import MailService from '../../common/email/email.service.js';
import { EmailTypeEnum } from "../../common/enums/email.enums.js";
import redisService from "../../DB/Redis/redis.service.js";
import { OAuth2Client } from "google-auth-library";
import { ProviderEnum } from "../../common/enums/user.enums.js";
import { TokenType } from "../../common/enums/token.enum.js";
import notificationService from '../../common/notification/notification.service.js';

class AuthService { 
    private _userRepo = UserRepo;
    private _tokenService = tokenService;
    private _mailService = MailService;
    private _redisService = redisService;
    private _notificationService = notificationService;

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

        await this._mailService.sendEmaiOtp({
            email,
            emailType: EmailTypeEnum.confirmEmail,
            subject: 'Confirm Your Email',
        });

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
        if(!user.confirmEmail){
            throw new BadRequestException('You need to confirm Your Email First');
        }

        const isPasswordValid = await compareOperation({
            plainValue : password , 
            hashedValue : user.password,
        });
        if(!isPasswordValid){
            throw new NotFoundException('Invalid Info');
        }

        if(body.FCM){
            await this._redisService.addFCMTokenToSet(user._id , body.FCM);

            const tokens = await this._redisService.getMemberFCMToken(user._id);
            await this._notificationService.sendNotifications({
                tokens,
                data: {
                    title : 'User Logged IN' , 
                    body : `New Log In at ${new Date()}`,
                },
            });
        }
        return this._tokenService.generateAccessAndRefreshTokens(user);
    }

    async confirmEmail(bodyData : ConfirmEmailDto){
        const {email , otp} = bodyData;
        const user = await this._userRepo.findOne({
            filter : {email , confirmEmail : false},
        });
        if(!user) {
            throw new BadRequestException('Invalid Email or Email already Confirmed');
        };

        const storedOtp = await this._redisService.get(
            this._redisService.getOTPKey({
                email , 
                emailType: EmailTypeEnum.confirmEmail,
            }),
        );

        if(!storedOtp){
            throw new BadRequestException('OTP Expired');
        }

        const isOTPValid = await compareOperation({
            plainValue: otp,
            hashedValue: storedOtp,
        });

        if(!isOTPValid){
            throw new BadRequestException('OTP Not Valid');
        }

        user.confirmEmail = true;
        await user.save();
    }

    async resendConfirmEmailOTP(email: string){
        await this._mailService.sendEmaiOtp({
            email,
            emailType: EmailTypeEnum.confirmEmail,
            subject: 'Another OTP To Confirm Your Email',
        });
    }

    async sendOTPForgetPassword(email: string){
        const user = await this._userRepo.findOne({
            filter: {email},
        });

        if(!user){
            return;
        }

        if(!user.confirmEmail){
            throw new BadRequestException('Confirm Your Email First ..');
        }

        await this._mailService.sendEmaiOtp({
            email, 
            emailType : EmailTypeEnum.forgetPassword,
            subject : 'Reset Your Password'
        });
    }

    async resendForgetPasswordOTP(email: string){
        await this._mailService.sendEmaiOtp({
            email,
            emailType: EmailTypeEnum.forgetPassword,
            subject:"Another OTP To Reset Your Password",
        });
    }

    async verifyOTPForgetPassword(bodyData : VerifyForgetPasswordDto ){
        const {email , otp} = bodyData;
        
        const emailOTP = await this._redisService.get(
            this._redisService.getOTPKey({
                email,
                emailType:EmailTypeEnum.forgetPassword,
            }),
        );

        if(!emailOTP){
            throw new BadRequestException('OTP Expired');
        };

        const isOTPValid = await compareOperation({
            plainValue : otp,
            hashedValue : emailOTP,
        });

        if(!isOTPValid){
            throw new BadRequestException("OTP NOT Valid");
        };
    }

    async resetPassword(bodyData : ResetForgetPasswordDto){
        const {email , password , otp} = bodyData;

        await this.verifyOTPForgetPassword({email, otp});
        await this._userRepo.updateOne({
            filter : {email},
            update:{password : await hashOperation({plainText : password})},
        });

        return;
    }

    async verifyGoogleToken(idToken : string){
        const client = new OAuth2Client();

        const ticket = await client.verifyIdToken({
            idToken,
        audience: '377351786664-5lf8ed32878t798e15rmjcq6h4u5l20d.apps.googleusercontent.com',
        });
        const payload = ticket.getPayload();
        return payload;
    }
    

    async loginWithGmail(idToken : string) : Promise<{
        access_token : string;
        refresh_token : string;
    }> {
    const payloadGoogleToken = await this.verifyGoogleToken(idToken);

    if(!payloadGoogleToken){
        throw new BadRequestException('Invalid Token Payload');
    };

    if(!payloadGoogleToken.email_verified){
        throw new BadRequestException("Email must be verified");
    };

    const user = await this._userRepo.findOne({
        filter : { email : payloadGoogleToken.email as string , provider : ProviderEnum.Google},
    });
    return this._tokenService.generateAccessAndRefreshTokens(user as IHUser);

    }

    async signupWithGmail(idToken : string) : Promise<{
        status : number;
        result : {
            access_token : string;
            refresh_token : string;
        };
    }> {
    const payloadGoogleToken = await this.verifyGoogleToken(idToken);

    if(!payloadGoogleToken){
        throw new BadRequestException('Invalid Token Payload');
    };

// lazem el email ykoon verified eno tmam
    if(!payloadGoogleToken.email_verified){
        throw new BadRequestException("Email must be verified");
    };

// check if email exists or not + provider is google wla system
//lw el provider => system handeh error w han2olo y login bel password eli 3malo
// lw el provider => google --> hanroo7 baa 3la el login function //
// han5aleeh y3ml login up 34an hwa already 3amel signup bel email da marra hya msh sho8lana
    const user = await this._userRepo.findOne({
        filter : { email : payloadGoogleToken.email as string},
    });

// Email Exists + Provider is System  -->> han2oolo y login b his acc wel pass
    if(user){
        if(user.provider == ProviderEnum.System){
            throw new BadRequestException("Account Already exists , Login with password");
        }
        return {status : 200 , result: await this.loginWithGmail(idToken)}; 
    };

// el email msh bi exists baa fa han store el data fel database 3ade

    const [newUser] = await this._userRepo.create({
        data : [{
            email : payloadGoogleToken.email ,
            userName : payloadGoogleToken.name,
            provider : ProviderEnum.Google,
// mada 3adda aslun mn el check elli foo2 da yb2a true 
            confirmEmail  : true,
        },]
    });
    return {
        status : 201 , 
        result: this._tokenService.generateAccessAndRefreshTokens(newUser!) }; 
    }
}





















// hna ba5aly el file elli 3ayez y import y import the instence , 34an lw msln aande kaza file hai import maifdlsh kol marra y import 
// instence gdeda w hya hya nfs kol haga ba consume el memory ala el fady
export default new AuthService();
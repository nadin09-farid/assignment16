import type { IHUser } from "../../DB/Models/User.Model.js";
import type { ConfirmEmailDto, LoginDto, ResetForgetPasswordDto, SignupDtp, VerifyForgetPasswordDto } from "./auth.dto.js";
declare class AuthService {
    private _userRepo;
    private _tokenService;
    private _mailService;
    private _redisService;
    constructor();
    signup(bodyData: SignupDtp): Promise<IHUser>;
    login(body: LoginDto): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    confirmEmail(bodyData: ConfirmEmailDto): Promise<void>;
    resendConfirmEmailOTP(email: string): Promise<void>;
    sendOTPForgetPassword(email: string): Promise<void>;
    resendForgetPasswordOTP(email: string): Promise<void>;
    verifyOTPForgetPassword(bodyData: VerifyForgetPasswordDto): Promise<void>;
    resetPassword(bodyData: ResetForgetPasswordDto): Promise<void>;
    verifyGoogleToken(idToken: string): Promise<import("google-auth-library").TokenPayload | undefined>;
    loginWithGmail(idToken: string): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    signupWithGmail(idToken: string): Promise<{
        status: number;
        result: {
            access_token: string;
            refresh_token: string;
        };
    }>;
}
declare const _default: AuthService;
export default _default;
//# sourceMappingURL=auth.service.d.ts.map
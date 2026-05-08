import type { IHUser } from "../DB/Models/User.Model.js";
import type { ConfirmEmailDto, LoginDto, SignupDtp } from "./auth.dto.js";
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
}
declare const _default: AuthService;
export default _default;
//# sourceMappingURL=auth.service.d.ts.map
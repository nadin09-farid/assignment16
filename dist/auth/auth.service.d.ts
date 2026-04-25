import type { IHUser } from "../DB/Models/User.Model.js";
import type { LoginDto, SignupDtp } from "./auth.dto.js";
declare class AuthService {
    private _userRepo;
    private _tokenService;
    constructor();
    signup(bodyData: SignupDtp): Promise<IHUser>;
    login(body: LoginDto): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
}
declare const _default: AuthService;
export default _default;
//# sourceMappingURL=auth.service.d.ts.map
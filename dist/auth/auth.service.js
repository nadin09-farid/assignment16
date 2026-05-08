import UserRepo from "../DB/Repo/user.repo.js";
import { BadRequestException, ConflictException, NotFoundException } from "../common/exceptions/domain.exception.js";
import { compareOperation, hashOperation } from "../common/security/hash.js";
import { encryptValue } from "../common/security/encrypt.js";
import tokenService from "../common/security/token.service.js";
import MailService from '../common/email/email.service.js';
import { EmailTypeEnum } from "../common/enums/email.enums.js";
import redisService from "../DB/Redis/redis.service.js";
class AuthService {
    _userRepo = UserRepo;
    _tokenService = tokenService;
    _mailService = MailService;
    _redisService = redisService;
    constructor() { }
    async signup(bodyData) {
        const { email } = bodyData;
        const isEmail = await this._userRepo.findOne({ filter: { email } });
        if (isEmail) {
            throw new ConflictException('Email Already Exists');
        }
        bodyData.password = await hashOperation({ plainText: bodyData.password });
        if (bodyData.phone) {
            const phoneEncrypted = encryptValue({ value: bodyData.phone });
            bodyData.phone = phoneEncrypted;
        }
        const [user] = await this._userRepo.create({ data: [bodyData] });
        await this._mailService.sendEmaiOtp({
            email,
            emailType: EmailTypeEnum.confirmEmail,
            subject: 'Confirm Your Email',
        });
        return user;
    }
    async login(body) {
        const { email, password } = body;
        const user = await this._userRepo.findOne({
            filter: { email },
        });
        if (!user) {
            throw new NotFoundException('Invalid Info');
        }
        if (!user.confirmEmail) {
            throw new BadRequestException('You need to confirm Your Email First');
        }
        const isPasswordValid = await compareOperation({
            plainValue: password,
            hashedValue: user.password,
        });
        if (!isPasswordValid) {
            throw new NotFoundException('Invalid Info');
        }
        return this._tokenService.generateAccessAndRefreshTokens(user);
    }
    async confirmEmail(bodyData) {
        const { email, otp } = bodyData;
        const user = await this._userRepo.findOne({
            filter: { email, confirmEmail: false },
        });
        if (!user) {
            throw new BadRequestException('Invalid Email or Email already Confirmed');
        }
        ;
        const storedOtp = await this._redisService.get(this._redisService.getOTPKey({
            email,
            emailType: EmailTypeEnum.confirmEmail,
        }));
        if (!storedOtp) {
            throw new BadRequestException('OTP Expired');
        }
        const isOTPValid = await compareOperation({
            plainValue: otp,
            hashedValue: storedOtp,
        });
        if (!isOTPValid) {
            throw new BadRequestException('OTP Not Valid');
        }
        user.confirmEmail = true;
        await user.save();
    }
    async resendConfirmEmailOTP(email) {
        await this._mailService.sendEmaiOtp({
            email,
            emailType: EmailTypeEnum.confirmEmail,
            subject: 'Another OTP To Confirm Your Email',
        });
    }
}
// hna ba5aly el file elli 3ayez y import y import the instence , 34an lw msln aande kaza file hai import maifdlsh kol marra y import 
// instence gdeda w hya hya nfs kol haga ba consume el memory ala el fady
export default new AuthService();
//# sourceMappingURL=auth.service.js.map
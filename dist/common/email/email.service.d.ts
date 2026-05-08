import type { EmailTypeEnum } from "../enums/email.enums.js";
declare class MailService {
    private _redisMethods;
    constructor();
    sendEmaiOtp({ email, emailType, subject, }: {
        email: string;
        emailType: EmailTypeEnum;
        subject: string;
    }): Promise<void>;
}
declare const _default: MailService;
export default _default;
//# sourceMappingURL=email.service.d.ts.map
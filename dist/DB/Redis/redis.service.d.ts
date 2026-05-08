import type { EmailTypeEnum } from "../../common/enums/email.enums.js";
declare class RedisService {
    getBlackListTokenKey({ userId, tokenId, }: {
        userId: string;
        tokenId: string;
    }): string;
    getOTPKey({ email, emailType }: {
        email: string;
        emailType: EmailTypeEnum;
    }): string;
    getOTPReqKeyNo({ email, emailType }: {
        email: string;
        emailType: EmailTypeEnum;
    }): string;
    getOTPBlockedKey({ email, emailType }: {
        email: string;
        emailType: EmailTypeEnum;
    }): string;
    set({ key, value, exType, exValue }: {
        key: string;
        value: string | number;
        exType?: 'EX' | 'PX' | 'EXAT' | 'PXAT';
        exValue?: number;
    }): Promise<string | null>;
    get(key: string): Promise<string | null>;
    ttl(key: string): Promise<number>;
    exists(key: string): Promise<number>;
    persist(key: string): Promise<number>;
    remove(keys: string | string[]): Promise<number>;
    incr(key: string): Promise<number>;
    decr(key: string): Promise<number>;
    setExpire(key: string, seconds: number): Promise<number>;
    update({ key, value }: {
        key: string;
        value: string | number;
    }): Promise<0 | 1>;
}
declare const _default: RedisService;
export default _default;
//# sourceMappingURL=redis.service.d.ts.map
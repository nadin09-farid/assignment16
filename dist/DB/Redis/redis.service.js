import { client } from "./redis.connection.js";
class RedisService {
    getBlackListTokenKey({ userId, tokenId, }) {
        return `blackListToken::${userId}::${tokenId}`;
    }
    ;
    getOTPKey({ email, emailType }) {
        return `OTP::${email}::${emailType}`;
    }
    ;
    getOTPReqKeyNo({ email, emailType }) {
        return `OTP::${email}::${emailType}::No`;
    }
    ;
    getOTPBlockedKey({ email, emailType }) {
        return `OTP::${email}::${emailType}::Blocked`;
    }
    ;
    async set({ key, value, exType = 'EX', exValue = 120 }) {
        return await client.set(key, value, {
            expiration: { type: exType, value: Math.floor(exValue) },
        });
    }
    ;
    async get(key) {
        return await client.get(key);
    }
    ;
    async ttl(key) {
        return await client.ttl(key);
    }
    ;
    async exists(key) {
        return await client.exists(key);
    }
    ;
    async persist(key) {
        return await client.persist(key);
    }
    ;
    async remove(keys) {
        return await client.del(keys);
    }
    ;
    async incr(key) {
        return await client.incr(key);
    }
    ;
    async decr(key) {
        return await client.decr(key);
    }
    ;
    async setExpire(key, seconds) {
        return await client.expire(key, seconds);
    }
    ;
    /* aandi set bta5ood ai key w t create aadi bs ehna 34an n3ml update lazem el key da ykoon mwgood previously
    34an n just n update el value                                                                              */
    async update({ key, value }) {
        const fieldExists = await client.exists(key);
        if (!fieldExists) {
            return 0;
        }
        await client.set(key, value);
        return 1;
    }
    ;
}
export default new RedisService();
//# sourceMappingURL=redis.service.js.map
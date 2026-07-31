import type { Types } from "mongoose";
import type { EmailTypeEnum } from "../../common/enums/email.enums.js";
import { client } from "./redis.connection.js";

class RedisService {
  getBlackListTokenKey({
    userId,
    tokenId,
  }: {
    userId: string;
    tokenId: string;
  }) {
    return `blackListToken::${userId}::${tokenId}`;
  }

  getOTPKey({ email, emailType }: { email: string; emailType: EmailTypeEnum }) {
    return `OTP::${email}::${emailType}`;
  }

  getOTPReqKeyNo({
    email,
    emailType,
  }: {
    email: string;
    emailType: EmailTypeEnum;
  }) {
    return `OTP::${email}::${emailType}::No`;
  }

  getOTPBlockedKey({
    email,
    emailType,
  }: {
    email: string;
    emailType: EmailTypeEnum;
  }) {
    return `OTP::${email}::${emailType}::Blocked`;
  }

  async set({
    key,
    value,
    exType = "EX",
    exValue = 120,
  }: {
    key: string;
    value: string | number;
    exType?: "EX" | "PX" | "EXAT" | "PXAT";
    exValue?: number;
  }) {
    return await client.set(key, value, {
      expiration: { type: exType, value: Math.floor(exValue) },
    });
  }

  async get(key: string) {
    return await client.get(key);
  }

  async ttl(key: string) {
    return await client.ttl(key);
  }

  async exists(key: string) {
    return await client.exists(key);
  }

  async persist(key: string) {
    return await client.persist(key);
  }

  async remove(keys: string | string[]) {
    return await client.del(keys);
  }

  async incr(key: string) {
    return await client.incr(key);
  }

  async decr(key: string) {
    return await client.decr(key);
  }

  async setExpire(key: string, seconds: number) {
    return await client.expire(key, seconds);
  }

  /* aandi set bta5ood ai key w t create aadi bs ehna 34an n3ml update lazem el key da ykoon mwgood previously 
    34an n just n update el value                                                                              */
  async update({ key, value }: { key: string; value: string | number }) {
    const fieldExists = await client.exists(key);
    if (!fieldExists) {
      return 0;
    }
    await client.set(key, value);
    return 1;
  }

  getFCMKey(userId: Types.ObjectId | string) {
    return `FCM::${userId}`;
  }

  async addFCMTokenToSet(userId: Types.ObjectId | string, fcmToken: string) {
    return await client.sAdd(this.getFCMKey(userId), fcmToken);
  }

  async getMemberFCMToken(userId: Types.ObjectId | string) {
    return await client.sMembers(this.getFCMKey(userId));
  }

  getSocketIoKey(userId: Types.ObjectId | string) {
    return `SocketIoUserIds::${userId}`;
  }

  async addSocketIoIdToSet(userId: Types.ObjectId | string, SocketId: string) {
    return await client.sAdd(this.getSocketIoKey(userId), SocketId);
  }
  async removeSocketId(userId: Types.ObjectId | string, SocketId: string) {
    return await client.sRem(this.getSocketIoKey(userId), SocketId);
  }
  async getMemberSocketIoIds(userId: Types.ObjectId | string) {
    return await client.sMembers(this.getSocketIoKey(userId));
  }
}

export default new RedisService();

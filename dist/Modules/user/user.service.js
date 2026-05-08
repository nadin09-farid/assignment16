import redisService from "../../DB/Redis/redis.service.js";
import userRepo from "../../DB/Repo/user.repo.js";
class UserService {
    _userRepo = userRepo;
    _redisService = redisService;
    async logout(userId, tokenData, logoutOption) {
        if (logoutOption == 'all') {
            await this._userRepo.updateOne({
                filter: { _id: userId },
                update: { changeCreditTime: new Date() },
            });
        }
        else {
            await this._redisService.set({
                key: this._redisService.getBlackListTokenKey({
                    userId: userId,
                    tokenId: tokenData.jti,
                }),
                value: tokenData.jti,
                exValue: 60 * 60 * 24 * 365 - (Date.now() / 1000 - tokenData.iat),
            });
        }
    }
}
;
export default new UserService();
//# sourceMappingURL=user.service.js.map
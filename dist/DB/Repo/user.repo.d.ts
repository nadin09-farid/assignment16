import type { ObjectId } from "mongoose";
import type { IUser } from "../Models/User.Model.js";
import DBRepo from "./db.repo.js";
declare class UserRepo extends DBRepo<IUser> {
    constructor();
    checkUserExists(id: ObjectId): Promise<boolean>;
}
export default UserRepo;
//# sourceMappingURL=user.repo.d.ts.map
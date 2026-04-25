import { type HydratedDocument } from "mongoose";
import { GenderEnum, ProviderEnum, RoleEnum } from "../../common/enums/user.enums.js";
export interface IUser {
    userName: string;
    email: string;
    password: string;
    provider: ProviderEnum;
    confirmEmail: boolean;
    profilePic: string;
    coverPics: string[];
    age: number;
    phone: string;
    gender: GenderEnum;
    role: RoleEnum;
    changeCreditTime: Date;
}
export type IHUser = HydratedDocument<IUser>;
export declare const UserModel: import("mongoose").Model<IUser, {}, {}, {}, import("mongoose").Document<unknown, {}, IUser, {}, import("mongoose").DefaultSchemaOptions> & IUser & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, IUser>;
//# sourceMappingURL=User.Model.d.ts.map
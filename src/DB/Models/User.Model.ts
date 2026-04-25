import { Schema , model, type HydratedDocument } from "mongoose";
import { GenderEnum, ProviderEnum, RoleEnum } from "../../common/enums/user.enums.js";

export interface IUser {
    userName : string;
    email : string;
    password : string;
    provider : ProviderEnum;
    confirmEmail : boolean;
    profilePic : string;
    coverPics : string[];
    age : number;
    phone : string;
    gender : GenderEnum;
    role : RoleEnum;
    changeCreditTime : Date;
}

export type IHUser = HydratedDocument<IUser>;

const userSchema = new Schema<IUser>({
    userName : {type : String , required: true},
    email : {type : String , required: true},
    password: {
        type: String,
        required : function() : boolean{
            return this.provider == ProviderEnum.System;
        },
    },
    provider : {type : Number , enum: ProviderEnum , default : ProviderEnum.System},
    confirmEmail : {type : Boolean , default : false},
    profilePic : String,
    coverPics : [String],
    age : Number,
    phone : String,
    gender: {type : Number , enum : GenderEnum , default : GenderEnum.Male},
    role: {type : Number , enum : RoleEnum , default : RoleEnum.User},
    changeCreditTime: Date,
});

export const UserModel = model<IUser>('User' , userSchema);
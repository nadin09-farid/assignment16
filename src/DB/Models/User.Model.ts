import { Schema, Types, model, type HydratedDocument } from "mongoose";
import { GenderEnum, ProviderEnum, RoleEnum } from "../../common/enums/user.enums.js";
import { hashOperation } from "../../common/security/hash.js";
import { encryptValue } from "../../common/security/encrypt.js";
import mailService from '../../common/email/email.service.js';
import { EmailTypeEnum } from "../../common/enums/email.enums.js";


export interface IUser {
    userName: string;
    email: string;
    password: string;
    provider: ProviderEnum;
    confirmEmail: boolean;
    profilePic?: string;
    coverPics?: string[];
    friends?: Types.ObjectId[];
    age: number;
    phone: string;
    gender?: GenderEnum;
    role: RoleEnum;
    changeCreditTime?: Date;
    deletedAt?: Date;
}

export type IHUser = HydratedDocument<IUser>;

const userSchema = new Schema<IUser>({
    userName: { type: String, required: true },
    email: { type: String, required: true },
    password: {
        type: String,
        required: function (): boolean {
            return this.provider == ProviderEnum.System;
        },
    },
    provider: { type: Number, enum: ProviderEnum, default: ProviderEnum.System },
    confirmEmail: { type: Boolean, default: false },
    profilePic: String,
    coverPics: [String],
    friends: [{type : Types.ObjectId , ref : "User"}],
    age: Number,
    phone: String,
    gender: { type: Number, enum: GenderEnum, default: GenderEnum.Male },
    role: { type: Number, enum: RoleEnum, default: RoleEnum.User },
    changeCreditTime: Date,
    deletedAt : Date,

}, {
    timestamps: true,
    strictQuery : true,
});

// userSchema.pre('save', async function (this: IHUser & { wasNew: boolean }) {
//     this.wasNew = this.isNew;

//     if (this.isModified('password')) {
//         this.password = await hashOperation({ plainText: this.password });
//     }

//     if (this.phone && this.isModified('phone')) {
//         const phoneEncrypted = encryptValue({ value: this.phone });
//         this.phone = phoneEncrypted;
//     }
// });

// userSchema.post('save' , async function (this: IHUser & { wasNew: boolean }){
//     try {
//         if(this.wasNew){
//             await mailService.sendEmaiOtp({
//                 email: this.email,
//                 emailType : EmailTypeEnum.confirmEmail,
//                 subject : 'Confirm your email',
//             });
//         }
//     } catch (error) {
//         console.log(error);
//     }
// });


// userSchema.pre(["findOne" , "find"], function(){
//     const query = this.getQuery();
//     if(!query.getSoftDelete){
//         this.setQuery({...query, deletedAt: {$exists: false}});
//     }
// });

export const UserModel = model<IUser>('User', userSchema);
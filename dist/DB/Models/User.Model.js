import { Schema, model } from "mongoose";
import { GenderEnum, ProviderEnum, RoleEnum } from "../../common/enums/user.enums.js";
import { hashOperation } from "../../common/security/hash.js";
import { encryptValue } from "../../common/security/encrypt.js";
import mailService from '../../common/email/email.service.js';
import { EmailTypeEnum } from "../../common/enums/email.enums.js";
const userSchema = new Schema({
    userName: { type: String, required: true },
    email: { type: String, required: true },
    password: {
        type: String,
        required: function () {
            return this.provider == ProviderEnum.System;
        },
    },
    provider: { type: Number, enum: ProviderEnum, default: ProviderEnum.System },
    confirmEmail: { type: Boolean, default: false },
    profilePic: String,
    coverPics: [String],
    age: Number,
    phone: String,
    gender: { type: Number, enum: GenderEnum, default: GenderEnum.Male },
    role: { type: Number, enum: RoleEnum, default: RoleEnum.User },
    changeCreditTime: Date,
}, {
    timestamps: true
});
userSchema.pre('save', async function () {
    this.wasNew = this.isNew;
    if (this.isModified('password')) {
        this.password = await hashOperation({ plainText: this.password });
    }
    if (this.phone && this.isModified('phone')) {
        const phoneEncrypted = encryptValue({ value: this.phone });
        this.phone = phoneEncrypted;
    }
});
userSchema.post('save', async function () {
    try {
        if (this.wasNew) {
            await mailService.sendEmaiOtp({
                email: this.email,
                emailType: EmailTypeEnum.confirmEmail,
                subject: 'Confirm your email',
            });
        }
    }
    catch (error) {
        console.log(error);
    }
});
export const UserModel = model('User', userSchema);
//# sourceMappingURL=User.Model.js.map
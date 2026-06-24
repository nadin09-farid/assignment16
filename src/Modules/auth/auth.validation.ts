import z from "zod";
import { commonValidationFields } from "../../middleware/validation.middleware.js";

export const loginSchema = {
    body : z.strictObject({
        email : commonValidationFields.email,
        password : commonValidationFields.password,
        FCM : z.string().optional(),
    }),
};

export const signupSchema = {
    body : loginSchema
    .body.extend({
        userName : commonValidationFields.userName,
        confirmPassword : commonValidationFields.confirmPassword,
        age: commonValidationFields.age.optional(),
        gender: commonValidationFields.gender.optional(),
        phone: commonValidationFields.phone.optional(),
    })
    .refine(
        (data) => {
            return data.confirmPassword == data.password;
        },
        {
            error : 'Confirm Password Doesnot match password',

        }
    )
};

export const confirmEmailSchema = {
    body : z.object({
        email : commonValidationFields.email,
        otp : commonValidationFields.otp,
    })
};


export const resendConfirmEmailSchema = {
    body : z.object({
        email : commonValidationFields.email,
    })
};

export const resendForgetPasswordOTPSchema = {
    body : z.object({
        email : commonValidationFields.email,
    })
};

export const sendForgetPasswordOTPSchema = {
    body : z.object({
        email : commonValidationFields.email,
    })
};

export const verifyForgetPasswordOTPSchema = {
    body : z.object({
        email : commonValidationFields.email,
        otp : commonValidationFields.otp,
    })
};

export const resetForgetPasswordOTPSchema = {
    body : verifyForgetPasswordOTPSchema.body.extend({
        password : commonValidationFields.password,
    })
};

export const signupWithGmailSchema = {
    body : z.object({
        idToken : z.string(),
    }),
};
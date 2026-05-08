import z from "zod";
import { commonValidationFields } from "../middleware/validation.middleware.js";
export const loginSchema = {
    body: z.strictObject({
        email: commonValidationFields.email,
        password: commonValidationFields.password,
    }),
};
export const signupSchema = {
    body: loginSchema
        .body.extend({
        userName: commonValidationFields.userName,
        confirmPassword: commonValidationFields.confirmPassword,
        age: commonValidationFields.age.optional(),
        gender: commonValidationFields.gender.optional(),
        phone: commonValidationFields.phone.optional(),
    })
        .refine((data) => {
        return data.confirmPassword == data.password;
    }, {
        error: 'Confirm Password Doesnot match password',
    })
};
export const confirmEmailSchema = {
    body: z.object({
        email: commonValidationFields.email,
        otp: commonValidationFields.otp,
    })
};
export const resendConfirmEmailSchema = {
    body: z.object({
        email: commonValidationFields.email,
    })
};
//# sourceMappingURL=auth.validation.js.map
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
//# sourceMappingURL=auth.validation.js.map
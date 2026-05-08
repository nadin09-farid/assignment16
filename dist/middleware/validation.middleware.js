import { z } from "zod";
import { BadRequestException } from "../common/exceptions/domain.exception.js";
import { GenderEnum } from "../common/enums/user.enums.js";
export function validation(validationSchema) {
    return (req, res, next) => {
        const validationErrs = [];
        for (const key of Object.keys(validationSchema)) {
            if (validationSchema[key] == undefined) {
                continue;
            }
            const validationResult = validationSchema[key].safeParse(req[key]);
            if (!validationResult.success) {
                validationErrs.push(...validationResult.error.issues.map((ele) => {
                    return { path: ele.path, message: ele.message };
                }));
            }
        }
        console.log(validationErrs);
        if (validationErrs.length > 0) {
            throw new BadRequestException('Invalid Validation', { cause: validationErrs });
        }
        next();
    };
}
;
export const commonValidationFields = {
    userName: z.string().min(3).max(10),
    password: z.string().regex(new RegExp(/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z0-9]).{8,16}/)),
    confirmPassword: z.string(),
    email: z.email(),
    age: z.number().positive().optional(),
    gender: z.enum(GenderEnum).optional(),
    phone: z.string().regex(new RegExp(/^(\+201|00201|01)(0|1|2|5)\d{8}$/)).optional(),
    otp: z.string().regex(new RegExp(/\d{6}/)),
};
//# sourceMappingURL=validation.middleware.js.map
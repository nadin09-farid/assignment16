import type { Request, Response, NextFunction } from "express";
import { z, type ZodType } from "zod";
import { GenderEnum } from "../common/enums/user.enums.js";
type KeyReqType = keyof Request;
export declare function validation(validationSchema: Partial<Record<KeyReqType, ZodType>>): (req: Request, res: Response, next: NextFunction) => void;
export declare const commonValidationFields: {
    userName: z.ZodString;
    password: z.ZodString;
    confirmPassword: z.ZodString;
    email: z.ZodEmail;
    age: z.ZodOptional<z.ZodNumber>;
    gender: z.ZodOptional<z.ZodEnum<typeof GenderEnum>>;
    phone: z.ZodOptional<z.ZodString>;
    otp: z.ZodString;
};
export {};
//# sourceMappingURL=validation.middleware.d.ts.map
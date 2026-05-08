import z from "zod";
import type { confirmEmailSchema, loginSchema, resetForgetPasswordOTPSchema, sendForgetPasswordOTPSchema, signupSchema, verifyForgetPasswordOTPSchema } from "./auth.validation.js";
export type LoginDto = z.infer<typeof loginSchema.body>;
export type SignupDtp = z.infer<typeof signupSchema.body>;
export type ConfirmEmailDto = z.infer<typeof confirmEmailSchema.body>;
export type SendForgetPasswordDto = z.infer<typeof sendForgetPasswordOTPSchema.body>;
export type VerifyForgetPasswordDto = z.infer<typeof verifyForgetPasswordOTPSchema.body>;
export type ResetForgetPasswordDto = z.infer<typeof resetForgetPasswordOTPSchema.body>;
//# sourceMappingURL=auth.dto.d.ts.map
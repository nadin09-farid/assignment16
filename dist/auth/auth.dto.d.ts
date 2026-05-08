import z from "zod";
import type { confirmEmailSchema, loginSchema, signupSchema } from "./auth.validation.js";
export type LoginDto = z.infer<typeof loginSchema.body>;
export type SignupDtp = z.infer<typeof signupSchema.body>;
export type ConfirmEmailDto = z.infer<typeof confirmEmailSchema.body>;
//# sourceMappingURL=auth.dto.d.ts.map
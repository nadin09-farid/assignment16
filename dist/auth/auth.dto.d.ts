import z from "zod";
import type { loginSchema, signupSchema } from "./auth.validation.js";
export type LoginDto = z.infer<typeof loginSchema.body>;
export type SignupDtp = z.infer<typeof signupSchema.body>;
//# sourceMappingURL=auth.dto.d.ts.map
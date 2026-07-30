import type z from "zod";
import type { uploadProfilePicSchema } from "./user.validation.js";

export type ProfilePicDtp = z.infer<typeof uploadProfilePicSchema.file>;

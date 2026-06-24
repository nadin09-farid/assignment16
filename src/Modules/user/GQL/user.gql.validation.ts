import { commonValidationFields } from "../../../middleware/validation.middleware.js";
import z from 'zod';

export const getProfileSchema = z.object({
    userId : commonValidationFields.id
});
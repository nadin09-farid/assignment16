import z from "zod";
export const logoutSchema = {
    body: z.object({
        logoutOption: z.enum(['all', 'one']),
    }),
};
//# sourceMappingURL=user.validation.js.map
import z from "zod";
export declare const logoutSchema: {
    body: z.ZodObject<{
        logoutOption: z.ZodEnum<{
            all: "all";
            one: "one";
        }>;
    }, z.z.core.$strip>;
};
//# sourceMappingURL=user.validation.d.ts.map
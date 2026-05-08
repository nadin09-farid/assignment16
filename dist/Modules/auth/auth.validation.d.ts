import z from "zod";
export declare const loginSchema: {
    body: z.ZodObject<{
        email: z.ZodEmail;
        password: z.ZodString;
    }, z.z.core.$strict>;
};
export declare const signupSchema: {
    body: z.ZodObject<{
        email: z.ZodEmail;
        password: z.ZodString;
        userName: z.ZodString;
        confirmPassword: z.ZodString;
        age: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
        gender: z.ZodOptional<z.ZodOptional<z.ZodEnum<typeof import("../../common/enums/user.enums.js").GenderEnum>>>;
        phone: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    }, z.z.core.$strict>;
};
export declare const confirmEmailSchema: {
    body: z.ZodObject<{
        email: z.ZodEmail;
        otp: z.ZodString;
    }, z.z.core.$strip>;
};
export declare const resendConfirmEmailSchema: {
    body: z.ZodObject<{
        email: z.ZodEmail;
    }, z.z.core.$strip>;
};
export declare const resendForgetPasswordOTPSchema: {
    body: z.ZodObject<{
        email: z.ZodEmail;
    }, z.z.core.$strip>;
};
export declare const sendForgetPasswordOTPSchema: {
    body: z.ZodObject<{
        email: z.ZodEmail;
    }, z.z.core.$strip>;
};
export declare const verifyForgetPasswordOTPSchema: {
    body: z.ZodObject<{
        email: z.ZodEmail;
        otp: z.ZodString;
    }, z.z.core.$strip>;
};
export declare const resetForgetPasswordOTPSchema: {
    body: z.ZodObject<{
        email: z.ZodEmail;
        otp: z.ZodString;
        password: z.ZodString;
    }, z.z.core.$strip>;
};
export declare const signupWithGmailSchema: {
    body: z.ZodObject<{
        idToken: z.ZodString;
    }, z.z.core.$strip>;
};
//# sourceMappingURL=auth.validation.d.ts.map
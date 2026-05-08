import express from 'express';
import successResponse from '../../common/response/success.response.js';
import AuthServices from './auth.service.js';
import { validation } from '../../middleware/validation.middleware.js';
import { confirmEmailSchema, loginSchema, resendConfirmEmailSchema, resendForgetPasswordOTPSchema, resetForgetPasswordOTPSchema, sendForgetPasswordOTPSchema, signupSchema, signupWithGmailSchema, verifyForgetPasswordOTPSchema } from './auth.validation.js';
const authController = express.Router();
authController.get('/', (req, res) => {
    return successResponse({ res, msg: 'Auth Page', statusCode: 200 });
});
authController.post('/signup', validation(signupSchema), async (req, res) => {
    const result = await AuthServices.signup(req.body);
    return successResponse({ res, data: result, statusCode: 201 });
});
authController.post('/login', validation(loginSchema), async (req, res) => {
    const result = await AuthServices.login(req.body);
    return successResponse({ res, data: result, statusCode: 200 });
});
authController.post('/confirm-email', validation(confirmEmailSchema), async (req, res) => {
    await AuthServices.confirmEmail(req.body);
    return successResponse({ res, statusCode: 200, msg: 'Email Confirmed' });
});
authController.post('/resend-confirm-email-otp', validation(resendConfirmEmailSchema), async (req, res) => {
    await AuthServices.resendConfirmEmailOTP(req.body.email);
    return successResponse({ res, statusCode: 200, msg: 'Check Your Inbox Again' });
});
authController.post('/send-forget-password-otp', validation(sendForgetPasswordOTPSchema), async (req, res) => {
    await AuthServices.sendOTPForgetPassword(req.body.email);
    return successResponse({ res, statusCode: 200, msg: 'Check Your Inbox' });
});
authController.post('/resend-forget-password-otp', validation(resendForgetPasswordOTPSchema), async (req, res) => {
    await AuthServices.resendForgetPasswordOTP(req.body.email);
    return successResponse({ res, statusCode: 200, msg: 'Check Your Inbox' });
});
authController.post('/verify-forget-password-otp', validation(verifyForgetPasswordOTPSchema), async (req, res) => {
    await AuthServices.verifyOTPForgetPassword(req.body);
    return successResponse({ res, statusCode: 200 });
});
authController.post('/reset-password', validation(resetForgetPasswordOTPSchema), async (req, res) => {
    await AuthServices.resetPassword(req.body);
    return successResponse({ res, statusCode: 200, msg: 'Reset' });
});
authController.post('/signup/gmail', validation(signupWithGmailSchema), async (req, res) => {
    const result = await AuthServices.signupWithGmail(req.body.idToken);
    return successResponse({ res, statusCode: 200, data: result });
});
export default authController;
//# sourceMappingURL=auth.controller.js.map
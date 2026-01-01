import express from 'express';
import * as otpController from '../controllers/otp.controller.js';

// Initialize the app
const otpRoutes = express();

otpRoutes.post('/register', otpController.register);
otpRoutes.post('/verify-otp', otpController.verifyOTP);
otpRoutes.post('/resend-otp', otpController.resendOTP);

export default otpRoutes;
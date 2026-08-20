import express from "express";
import {
  register,
  verifyEmail,
  login,
  // refreshToken,
  forgotPassword,
  verifyResetOTP,
  resetPassword,
  resendVerificationOTP,
  logout,
} from "../Controllers/authController.js";
import { protect } from "../middleware/auth.js";
import { validate, AuthValidation } from "../middleware/validation.js";
import { authLimiter } from "../middleware/rateLimiter.js";


export const router = express.Router();

router.post("/register", authLimiter, validate(AuthValidation.register), register);
router.post(
  "/verifyEmail",
  authLimiter,
  validate(AuthValidation.verifyEmailOTP),
  verifyEmail
);
router.post("/login", authLimiter, validate(AuthValidation.login), login);
// router.post(
//   "/refreshToken",
//   validate(AuthValidation.refreshToken),
//   refreshToken
// );
router.post(
  "/forgotPassword",
  validate(AuthValidation.forgotPassword),
  forgotPassword
);
router.post(
  "/verifyResetOTP",
  validate(AuthValidation.verifyResetOTP),
  verifyResetOTP
);
router.post(
  "/resetPassword",
  validate(AuthValidation.resetPassword),
  resetPassword
);
router.post(
  "/resendVerificationOTP",
  authLimiter,
  validate(AuthValidation.resendEmailOTP),
  resendVerificationOTP
);
router.post("/logout", protect, validate(AuthValidation.logout), logout);

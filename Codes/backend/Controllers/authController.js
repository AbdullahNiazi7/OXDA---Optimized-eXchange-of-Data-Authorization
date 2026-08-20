import { User } from "../models/User.js";
import { getEmailTemplate } from "../utils/emailTemplates.js";
import { sendEmail } from "../utils/sendEmail.js";
import crypto from "crypto";
import jwt from "jsonwebtoken";

/* ================= REGISTER ================= */
export const register = async (req, res, next) => {
  try {
    const { name, email, password , role} = req.body;
    const existedUser = await User.findOne({ email });
    if (existedUser) {
      return res.status(409).json({
        success: false,
        message: "Email already exists",
      });
    }

    const newUser = await User.create({ name, email, password, role });
    const verificationOTP = newUser.generateEmailVerificationOTP();
    await newUser.save({ validateBeforeSave: false });

    const emailTemplate = getEmailTemplate("verification", {
      otp: verificationOTP,
      name: newUser.name,
      expiryMinutes: 15,
    });

    try {
      await sendEmail({
        email: newUser.email,
        subject: "Email Verification OTP",
        message: emailTemplate,
      });
    } catch (emailErr) {
      newUser.emailVerificationOTP = undefined;
      newUser.emailVerificationOTPExpire = undefined;
      await newUser.save({ validateBeforeSave: false });

      return res.status(500).json({
        success: false,
        message: "Email could not be sent. Please try again later.",
      });
    }

    res.status(201).json({
      success: true,
      message:
        "User registered successfully. Please check your email for the verification OTP.",
      data: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        isEmailVerified: newUser.isEmailVerified,
      },
    });
  } catch (error) {
    next(error);
  }
};

/* ================= VERIFY EMAIL OTP ================= */
export const verifyEmail = async (req, res, next) => {
  try {
    const { email, otp } = req.body;
    const user = await User.findOne({
      email: email.toLowerCase(),
      emailVerificationOTPExpire: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found or OTP expired",
      });
    }

    if (user.isOTPLocked) {
      return res.status(423).json({
        success: false,
        message: "Too many OTP attempts. Try again later.",
      });
    }

    const isOTPValid = user.verifyOTP(otp, "emailVerificationOTP");
    if (!isOTPValid) {
      await user.incOTPAttempts();
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    user.isEmailVerified = true;
    user.emailVerificationOTP = undefined;
    user.emailVerificationOTPExpire = undefined;
    await user.resetOTPAttempts();

    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();

    user.refreshTokens.push({ token: refreshToken });
    await user.save({ validateBeforeSave: false });

    res.status(200).json({
      success: true,
      message: "Email verified successfully",
      accessToken,
      refreshToken,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isEmailVerified: user.isEmailVerified,
        lastLogin: user.lastLogin,
      },
    });
  } catch (error) {
    next(error);
  }
};

/* ================= RESEND EMAIL OTP ================= */
export const resendVerificationOTP = async (req, res, next) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    if (user.isEmailVerified) {
      return res
        .status(400)
        .json({ success: false, message: "Email is already verified" });
    }

    if (user.isOTPLocked) {
      return res
        .status(423)
        .json({ success: false, message: "Too many OTP attempts. Try later." });
    }

    const verificationOTP = user.generateEmailVerificationOTP();
    await user.save({ validateBeforeSave: false });

    const emailTemplate = getEmailTemplate("verification", {
      otp: verificationOTP,
      name: user.name,
      expiryMinutes: 15,
      isResend: true,
    });

    try {
      await sendEmail({
        email: user.email,
        subject: "Email Verification OTP - Resend",
        message: emailTemplate,
      });
    } catch (emailErr) {
      user.emailVerificationOTP = undefined;
      user.emailVerificationOTPExpire = undefined;
      await user.save({ validateBeforeSave: false });

      return res.status(500).json({
        success: false,
        message: "Email could not be sent. Please try again later.",
      });
    }

    res
      .status(200)
      .json({ success: true, message: "Verification OTP resent successfully" });
  } catch (error) {
    next(error);
  }
};

/* ================= LOGIN ================= */
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    }

    if (user.isLocked) {
      return res.status(423).json({
        success: false,
        message: "Account locked due to failed attempts",
      });
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      await user.incLoginAttempts();
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    }

    if (!user.isEmailVerified) {
      return res.status(401).json({
        success: false,
        message: "Please verify your email before logging in",
      });
    }

    await user.resetLoginAttempts();
    user.lastLogin = Date.now();

    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();

    user.refreshTokens.push({ token: refreshToken });
    await user.save({ validateBeforeSave: false });

    res.status(200).json({
      success: true,
      message: "Login successful",
      accessToken,
      refreshToken,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isEmailVerified: user.isEmailVerified,
        lastLogin: user.lastLogin,
      },
    });
  } catch (error) {
    next(error);
  }
};

/* ================= REFRESH TOKEN ================= */
// export const refreshToken = async (req, res, next) => {
//   try {
//     const { refreshToken } = req.body;

//     const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

//     const user = await User.findById(decoded.id);
//     if (!user || !user.refreshTokens.some((t) => t.token === refreshToken)) {
//       return res
//         .status(401)
//         .json({ success: false, message: "Invalid refresh token" });
//     }

//     const newAccessToken = user.generateAccessToken();
//     const newRefreshToken = user.generateRefreshToken();

//     user.refreshTokens = user.refreshTokens.filter(
//       (t) => t.token !== refreshToken
//     );
//     user.refreshTokens.push({ token: newRefreshToken });
//     await user.save({ validateBeforeSave: false });

//     res.status(200).json({
//       success: true,
//       accessToken: newAccessToken,
//       refreshToken: newRefreshToken,
//     });
//   } catch (error) {
//     if (
//       error.name === "JsonWebTokenError" ||
//       error.name === "TokenExpiredError"
//     ) {
//       return res
//         .status(401)
//         .json({ success: false, message: "Invalid or expired refresh token" });
//     }
//     next(error);
//   }
// };

/* ================= FORGOT PASSWORD ================= */
export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "No user found with this email address",
      });
    }

    const resetOTP = user.generatePasswordResetOTP();
    await user.save({ validateBeforeSave: false });

    const emailTemplate = getEmailTemplate("passwordReset", {
      otp: resetOTP,
      name: user.name,
      expiryMinutes: 10,
    });

    try {
      await sendEmail({
        email: user.email,
        subject: "Password Reset OTP",
        message: emailTemplate,
      });
    } catch (emailErr) {
      user.resetPasswordOTP = undefined;
      user.resetPasswordOTPExpire = undefined;
      await user.save({ validateBeforeSave: false });

      return res
        .status(500)
        .json({ success: false, message: "Email could not be sent" });
    }

    res.status(200).json({
      success: true,
      message: "Password reset OTP sent to your email",
    });
  } catch (error) {
    next(error);
  }
};

/* ================= VERIFY RESET OTP ================= */
export const verifyResetOTP = async (req, res, next) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({
      email: email.toLowerCase(),
      resetPasswordOTPExpire: { $gt: Date.now() },
    });

    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "User not found or OTP has expired" });
    }

    if (user.isOTPLocked) {
      return res.status(423).json({
        success: false,
        message: "Too many failed OTP attempts. Try later.",
      });
    }

    const isOTPValid = user.verifyOTP(otp, "resetPasswordOTP");
    if (!isOTPValid) {
      await user.incOTPAttempts();
      return res.status(400).json({ success: false, message: "Invalid OTP" });
    }

    await user.resetOTPAttempts();

    res.status(200).json({
      success: true,
      message: "OTP verified successfully. You can now reset your password.",
      resetToken: crypto.randomBytes(20).toString("hex"),
    });
  } catch (error) {
    next(error);
  }
};

/* ================= RESET PASSWORD ================= */
export const resetPassword = async (req, res, next) => {
  try {
    const { email, newPassword } = req.body;

    const user = await User.findOne({
      email: email.toLowerCase(),
      resetPasswordOTPExpire: { $gt: Date.now() },
    });

    // if (!user || !user.verifyOTP(otp, "resetPasswordOTP")) {
    //   return res
    //     .status(400)
    //     .json({ success: false, message: "Invalid or expired OTP" });
    // }

    user.password = newPassword;
    user.resetPasswordOTP = undefined;
    user.resetPasswordOTPExpire = undefined;
    user.refreshTokens = []; 

    await user.resetOTPAttempts();
    await user.save();

    res
      .status(200)
      .json({ success: true, message: "Password reset successfully" });
  } catch (error) {
    next(error);
  }
};

/* ================= LOGOUT ================= */
// requires auth middleware to set req.user
export const logout = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    const user = await User.findById(req.user.id);

    if (!user)
      return res
        .status(404)
        .json({ success: false, message: "User not found" });

    if (refreshToken) {
      user.refreshTokens = user.refreshTokens.filter(
        (t) => t.token !== refreshToken
      );
    } else {
      user.refreshTokens = [];
    }

    await user.save({ validateBeforeSave: false });

    res.status(200).json({ success: true, message: "Logged out successfully" });
  } catch (error) {
    next(error);
  }
};

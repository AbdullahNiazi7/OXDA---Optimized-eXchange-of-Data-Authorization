import mongoose from "mongoose";
import argon2 from "argon2";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { type } from "os";
import { email } from "zod";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      select: false, 
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    isEmailVerified: {
      type: Boolean,
      default: false,
    },
    emailVerificationOTP: String,
    emailVerificationOTPExpire: Date,
    resetPasswordOTP: String,
    resetPasswordOTPExpire: Date,
    otpAttempts: { type: Number, default: 0 },
    otpLockUntil: Date,
    refreshTokens: [
      {
        token: String,
        createdAt: {
          type: Date,
          default: Date.now,
          expires: "7d", 
        },
      },
    ],
    lastLogin: Date,
    loginAttempts: { type: Number, default: 0 },
    lockUntil: Date,
  },
  { timestamps: true }
);


userSchema.index({ emailVerificationOTPExpire: 1 });
userSchema.index({ resetPasswordOTPExpire: 1 });
userSchema.index({ otpLockUntil: 1 });
userSchema.index({ lockUntil: 1 });


userSchema.virtual("isLocked").get(function () {
  return !!(this.lockUntil && this.lockUntil > Date.now());
});


userSchema.virtual("isOTPLocked").get(function () {
  return !!(this.otpLockUntil && this.otpLockUntil > Date.now());
});

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  this.password = await argon2.hash(this.password, {
    type: argon2.argon2id,
    memoryCost: 2 ** 16,
    timeCost: 3,
    parallelism: 1,
  });
});


userSchema.methods.comparePassword = async function (enteredPassword) {
  return await argon2.verify(this.password, enteredPassword);
};


userSchema.methods.generateAccessToken = function () {
  return jwt.sign(
    { id: this._id, email: this.email, role: this.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE }
  );
};


userSchema.methods.generateRefreshToken = function () {
  return jwt.sign({ id: this._id }, process.env.JWT_REFRESH_SECRET, {
    expiresIn: process.env.JWT_REFRESH_EXPIRE,
  });
};


userSchema.methods.generateEmailVerificationOTP = function () {
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  this.emailVerificationOTP = crypto
    .createHash("sha256")
    .update(otp)
    .digest("hex");

  this.emailVerificationOTPExpire = Date.now() + 15 * 60 * 1000; // 15 minutes

  return otp;
};


userSchema.methods.generatePasswordResetOTP = function () {
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  this.resetPasswordOTP = crypto.createHash("sha256").update(otp).digest("hex");

  this.resetPasswordOTPExpire = Date.now() + 10 * 60 * 1000; // 10 minutes

  return otp;
};


userSchema.methods.verifyOTP = function (enteredOTP, otpField) {
  const hashedEnteredOTP = crypto
    .createHash("sha256")
    .update(enteredOTP)
    .digest("hex");

  return this[otpField] === hashedEnteredOTP;
};

userSchema.methods.incOTPAttempts = function () {
  if (this.otpLockUntil && this.otpLockUntil < Date.now()) {
    return this.updateOne({
      $unset: {
        otpAttempts: 1,
        otpLockUntil: 1,
      },
    });
  }

  const updates = { $inc: { otpAttempts: 1 } };

  if (this.otpAttempts + 1 >= 5 && !this.isOTPLocked) {
    updates.$set = {
      otpLockUntil: Date.now() + 30 * 60 * 1000,
    };
  }

  return this.updateOne(updates);
};


userSchema.methods.resetOTPAttempts = function () {
  return this.updateOne({
    $unset: {
      otpAttempts: 1,
      otpLockUntil: 1,
    },
  });
};

// Method to handle failed login attempts
userSchema.methods.incLoginAttempts = function () {
  if (this.lockUntil && this.lockUntil < Date.now()) {
    return this.updateOne({
      $unset: {
        loginAttempts: 1,
        lockUntil: 1,
      },
    });
  }

  const updates = { $inc: { loginAttempts: 1 } };

  if (this.loginAttempts + 1 >= 5 && !this.isLocked) {
    updates.$set = {
      lockUntil: Date.now() + 2 * 60 * 60 * 1000, // 2 hours
    };
  }

  return this.updateOne(updates);
};


userSchema.methods.resetLoginAttempts = function () {
  return this.updateOne({
    $unset: {
      loginAttempts: 1,
      lockUntil: 1,
    },
  });
};
export const User = mongoose.model("User", userSchema);

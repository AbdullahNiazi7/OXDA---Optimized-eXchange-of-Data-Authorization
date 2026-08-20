import { z, ZodError } from "zod";

const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .max(64, "Password too long");

const otpSchema = z
  .string()
  .length(6, "OTP must be exactly 6 digits")
  .regex(/^\d+$/, "OTP must contain only numbers");

const emailSchema = z.string().email("Invalid email").toLowerCase();




export const validate = (schema) => (req, res, next) => {
  try {
   
    const validatedData = schema.parse({
      body: req.body,
      params: req.params,
      query: req.query,
    });
    
   
    req.body = validatedData.body; 
    
    next();
  } catch (err) {
   
    next(err); 
  }
};




export const AuthValidation = {
  /* ---------- REGISTER ---------- */
  register: z.object({
    body: z.object({
      name: z
        .string()
        .trim()
        .min(3, "Name must be at least 3 characters")
        .max(50, "Name cannot exceed 50 characters"),
      email: emailSchema,
      password: passwordSchema,
      role: z.enum(["user", "admin"]).default("user"), 
    }),
  }),

  /* ---------- LOGIN ---------- */
  login: z.object({
    body: z.object({
      email: emailSchema,
      password: passwordSchema,
    }),
  }),

  /* ---------- VERIFY EMAIL OTP ---------- */
  verifyEmailOTP: z.object({
    body: z.object({
      email: emailSchema,
      otp: otpSchema,
    }),
  }),

  /* ---------- RESEND EMAIL OTP ---------- */
  resendEmailOTP: z.object({
    body: z.object({
      email: emailSchema,
    }),
  }),

  /* ---------- REFRESH TOKEN ---------- */
  refreshToken: z.object({
    body: z.object({
      refreshToken: z.string().min(20, "Invalid refresh token"),
    }),
  }),

  /* ---------- FORGOT PASSWORD ---------- */
  forgotPassword: z.object({
    body: z.object({
      email: emailSchema,
    }),
  }),

  /* ---------- VERIFY RESET OTP ---------- */
  verifyResetOTP: z.object({
    body: z.object({
      email: emailSchema,
      otp: otpSchema,
    }),
  }),

  /* ---------- RESET PASSWORD ---------- */
  resetPassword: z.object({
    body: z.object({
      email: emailSchema,
      newPassword: passwordSchema,
    }),
  }),

  /* ---------- LOGOUT ---------- */
  logout: z.object({
    body: z.object({
      refreshToken: z.string().optional(),
    }),
  }),
};

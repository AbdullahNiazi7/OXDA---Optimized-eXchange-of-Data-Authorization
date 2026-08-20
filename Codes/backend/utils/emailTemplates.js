export const getEmailTemplate = (type, data) => {
  const { otp, name, expiryMinutes, isResend } = data;

  const baseStyle = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); overflow: hidden;">
      <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 28px; font-weight: 600;">
  `;

  const templates = {
    verification: `
      ${baseStyle}
          ${isResend ? "New " : ""}Email Verification
        </h1>
      </div>
      <div style="padding: 40px 30px;">
        <p style="font-size: 16px; color: #333; margin-bottom: 20px;">
          Hello ${name},
        </p>
        <p style="font-size: 16px; color: #333; margin-bottom: 30px;">
          ${
            isResend
              ? "Here's your new verification OTP:"
              : "Thank you for registering! Please use the following OTP to verify your email:"
          }
        </p>
        <div style="text-align: center; margin: 40px 0;">
          <div style="background: #667eea; color: white; padding: 20px 30px; border-radius: 12px; font-size: 36px; font-weight: bold; letter-spacing: 8px; display: inline-block; box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);">
            ${otp}
          </div>
        </div>
        <div style="background: #f8f9ff; padding: 20px; border-radius: 8px; border-left: 4px solid #667eea;">
          <p style="color: #666; font-size: 14px; margin: 0;">
            <strong>Important:</strong><br>
            • This OTP will expire in ${expiryMinutes} minutes<br>
            • Do not share this OTP with anyone<br>
            • If you didn't create an account, please ignore this email
          </p>
        </div>
      </div>
      <div style="background: #f8f9fa; padding: 20px; text-align: center;">
        <p style="color: #999; font-size: 12px; margin: 0;">
          This is an automated message, please do not reply to this email.
        </p>
      </div>
    </div>
    `,

    passwordReset: `
      ${baseStyle}
          Password Reset Request
        </h1>
      </div>
      <div style="padding: 40px 30px;">
        <p style="font-size: 16px; color: #333; margin-bottom: 20px;">
          Hello ${name},
        </p>
        <p style="font-size: 16px; color: #333; margin-bottom: 30px;">
          You requested a password reset. Please use the following OTP to reset your password:
        </p>
        <div style="text-align: center; margin: 40px 0;">
          <div style="background: #dc3545; color: white; padding: 20px 30px; border-radius: 12px; font-size: 36px; font-weight: bold; letter-spacing: 8px; display: inline-block; box-shadow: 0 4px 12px rgba(220, 53, 69, 0.3);">
            ${otp}
          </div>
        </div>
        <div style="background: #fff3cd; padding: 20px; border-radius: 8px; border-left: 4px solid #ffc107;">
          <p style="color: #856404; font-size: 14px; margin: 0;">
            <strong>Security Notice:</strong><br>
            • This OTP will expire in ${expiryMinutes} minutes<br>
            • Do not share this OTP with anyone<br>
            • If you didn't request this, please ignore this email and consider changing your password
          </p>
        </div>
      </div>
      <div style="background: #f8f9fa; padding: 20px; text-align: center;">
        <p style="color: #999; font-size: 12px; margin: 0;">
          This is an automated message, please do not reply to this email.
        </p>
      </div>
    </div>
    `,
  };

  return templates[type] || templates.verification;
};

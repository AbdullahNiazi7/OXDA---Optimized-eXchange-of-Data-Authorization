import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { verifyEmail, resendVerificationOTP } from "../../api";
import { toast } from "react-toastify";

export default function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const email = searchParams.get("email");

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [cooldown, setCooldown] = useState(60);

  
  useEffect(() => {
    if (cooldown <= 0) return;

    const timer = setTimeout(() => {
      setCooldown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [cooldown]);

  const handleVerify = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    await verifyEmail(email, otp);
    toast.success("Email verified successfully! You can now log in.");
    window.location.href = "/login";
  } catch (err) {
    alert(err.message);
  } finally {
    setLoading(false);
  }
};


  const handleResend = async () => {
    setResending(true);
    try {
      await resendVerificationOTP(email);
      toast.success("OTP resent successfully!");
      setCooldown(60); 
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to resend OTP");
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center">
      <form className="bg-white p-8 rounded-xl w-96 shadow">
        <h2 className="text-xl font-semibold text-center mb-2">
          Verify Email
        </h2>

        <p className="text-sm text-gray-600 text-center mb-4">
          OTP sent to <b>{email}</b>
        </p>

        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="form-input mb-4"
        />

        <button
          onClick={handleVerify}
          disabled={loading}
          className="w-full bg-blue-700 text-white py-2 rounded mb-3"
        >
          {loading ? "Verifying..." : "Verify"}
        </button>

        <button
          type="button"
          onClick={handleResend}
          disabled={resending || cooldown > 0}
          className="w-full text-sm text-blue-600 disabled:text-gray-400"
        >
          {cooldown > 0
            ? `Resend OTP in ${cooldown}s`
            : resending
            ? "Resending..."
            : "Resend OTP"}
        </button>
      </form>
    </div>
  );
}

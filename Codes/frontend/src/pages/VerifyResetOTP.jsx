import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { verifyResetOTP } from "../../api";
import { toast } from "react-toastify";

export default function VerifyResetOTP() {
  const [searchParams] = useSearchParams();
  const email = searchParams.get("email");
  const navigate = useNavigate();

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await verifyResetOTP({ email, otp });
      toast.success("OTP verified successfully");
      navigate(`/reset-password?email=${encodeURIComponent(email)}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form className="bg-white p-8 rounded-xl w-96 shadow">
        <h2 className="text-xl font-semibold text-center mb-2">
          Verify OTP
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
          required
        />

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-blue-700 text-white py-2 rounded"
        >
          {loading ? "Verifying..." : "Verify OTP"}
        </button>
      </form>
    </div>
  );
}

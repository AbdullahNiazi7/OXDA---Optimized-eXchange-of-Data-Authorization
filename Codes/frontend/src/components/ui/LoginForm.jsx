import { useState } from "react";
import { login } from "../../../api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function LoginForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    login(formData)
      .then((res) => {
        toast.success("Login successful!");
         const responseBody = res.data?.data ? res.data : res;

      
      const token = responseBody.accessToken;
      const userRole = responseBody.data.role; 
      console.log("User Role:", userRole);

      if (token && userRole) {
        localStorage.setItem("token", token);
        localStorage.setItem("userRole", userRole);
        
        toast.success("Login successful!");
        setFormData({ email: "", password: "" });
      }
        
        if (userRole === "admin") {
          navigate("/admin");
        }
        else  if (userRole === "user") {
          navigate("/dashboard");
        }
        else {
          navigate("/home");
        } 
      })
      .catch((error) => {
        toast.error(error.response?.data?.message || "Login failed");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="innerBox w-3/5 p-6 rounded-2xl bg-white/10 backdrop-blur-lg border border-black/30">
      <h2 className="text-3xl font-semibold text-center mb-8">
        Create Account
      </h2>
      <form
        id="contact-form"
        className="space-y-5 my-3"
        onSubmit={handleSubmit}
      >
        <div>
          <label
            htmlFor="email"
            className="block mb-1 text-sm font-medium text-gray-900"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="Enter your email"
            className="form-input"
            value={formData.email}
            onChange={handleChange}
            disabled={loading}
            required
          />
        </div>
        <div>
          <label
            htmlFor="password"
            className="block mb-1 text-sm font-medium text-gray-900"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            name="password"
            placeholder="Enter your password"
            className="form-input"
            value={formData.password}
            onChange={handleChange}
            disabled={loading}
            required
          />
        </div>
        <a
          href="/forgot-password"
          className="text-sm text-blue-600 hover:underline"
        >
          Forgot Password?
        </a>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-linear-to-br from-blue-900 via-blue-700 to-blue-900 rounded-sm innerBox px-2 py-1"
        >
          {loading ? (
            <span className="cursor-not-allowed opacity-70">Loading...</span>
          ) : (
            "Login"
          )}
        </button>
      </form>
      <p className="text-center">
        Don't have an account?{" "}
        <span
          className="text-blue-600 cursor-pointer"
          onClick={() => navigate("/signup")}
        >
          Sign Up
        </span>
      </p>
    </div>
  );
}

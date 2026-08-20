import { useState } from "react";
import { signUp } from "../../../api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function SignUpForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "", 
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
    signUp(formData)
      .then((data) => {
        toast.success("Registration successful! Please verify your email.");
        setFormData({
          name: "",
          email: "",
          password: "",
          role: "",
        }

      );
        navigate(`/verify-email?email=${formData.email}`);
      })
      .catch((error) => {
        toast.error(error.response?.data?.message || "Registration failed");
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
            htmlFor="name"
            className="block mb-1 text-sm font-medium text-gray-900"
          >
            Full Name
          </label>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="Enter your name"
            className="form-input"
            value={formData.name}
            onChange={handleChange}
            disabled={loading}
            required
          />
        </div>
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
        <div>
          <label
            htmlFor="role"
            className="block mb-1 text-sm font-medium text-gray-900"
          >
            Select Role
          </label>
          <select
            id="role"
            name="role"
            className="form-input"
            value={formData.role}
            onChange={handleChange}
          >
            <option value="">Choose a role</option>
            <option value="admin">Admin</option>
            <option value="user">User</option>
          </select>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-linear-to-br from-blue-900 via-blue-700 to-blue-900 rounded-sm innerBox px-2 py-1"
        >
          {loading ? (
            <span className="cursor-not-allowed opacity-70">Sending...</span>
          ) : (
            <span>Create Account</span>
          )}
        </button>
      </form>
      <p className="text-center">
        Already have an account?{" "}
        <a href="/login" className="text-blue-500">
          Login
        </a>
      </p>
    </div>
  );
}

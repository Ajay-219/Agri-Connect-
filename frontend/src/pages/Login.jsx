
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Sprout,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  LoaderCircle,
  CheckCircle,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  // Handle login
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!formData.email.trim() || !formData.password) {
      setError("Please enter your email and password");
      return;
    }

    try {
      setLoading(true);

      const data = await login({
        email: formData.email.trim(),
        password: formData.password,
      });

      // Role-based redirection
      if (data.user.role === "farmer") {
        navigate("/farmer/dashboard", { replace: true });
      } else if (data.user.role === "buyer") {
        navigate("/buyer/dashboard", { replace: true });
      } else {
        navigate("/unauthorized", { replace: true });
      }

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to login. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Header */}
      <header className="flex items-center justify-between px-6 md:px-12 py-6">

        <Link to="/" className="flex items-center gap-2">
          <Sprout size={32} className="text-green-500" />

          <span className="text-2xl font-bold">
            Agri<span className="text-green-500">-Connect</span>
          </span>
        </Link>

        <Link
          to="/"
          className="flex items-center gap-2 text-slate-400 hover:text-white"
        >
          <ArrowLeft size={18} />
          <span className="hidden sm:inline">Back to Home</span>
        </Link>

      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center px-6 py-12">

        {/* Left Section */}
        <section className="hidden md:block">

          <Sprout size={70} className="text-green-500 mb-6" />

          <h1 className="text-5xl font-bold leading-tight">
            Connecting Farmers.
            <span className="block text-green-500">
              Empowering Agriculture.
            </span>
          </h1>

          <p className="text-slate-400 text-lg mt-6">
            Connect, cultivate and grow together with
            Agri-Connect, your digital agricultural platform.
          </p>

          <div className="space-y-4 mt-8">

            {[
              "Direct farmer-buyer connectivity",
              "Smart farming solutions",
              "Agricultural marketplace",
              "Real-time weather updates",
            ].map((feature) => (
              <div key={feature} className="flex items-center gap-3">
                <CheckCircle
                  size={20}
                  className="text-green-500"
                />
                <span className="text-slate-300">{feature}</span>
              </div>
            ))}

          </div>

        </section>

        {/* Login Card */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-10 shadow-xl w-full max-w-lg mx-auto">

          <h2 className="text-3xl font-bold">
            Welcome Back
          </h2>

          <p className="text-slate-400 mt-2 mb-8">
            Sign in to your Agri-Connect account
          </p>

          {/* Error Message */}
          {error && (
            <div
              role="alert"
              className="bg-red-500/10 border border-red-500/40 text-red-400 p-3 rounded-lg mb-5"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Email */}
            <div>
              <label htmlFor="email" className="block mb-2 text-sm font-medium">
                Email Address
              </label>

              <div className="relative">

                <Mail
                  size={20}
                  className="absolute left-4 top-3.5 text-slate-400"
                />

                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 pl-12 pr-4 outline-none focus:border-green-500"
                />

              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block mb-2 text-sm font-medium">
                Password
              </label>

              <div className="relative">

                <Lock
                  size={20}
                  className="absolute left-4 top-3.5 text-slate-400"
                />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 pl-12 pr-12 outline-none focus:border-green-500"
                />

                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3.5 text-slate-400"
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>

              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg py-3 font-semibold flex justify-center items-center gap-2 transition-colors"
            >
              {loading ? (
                <>
                  <LoaderCircle size={20} className="animate-spin" />
                  Signing In...
                </>
              ) : (
                "Sign In"
              )}
            </button>

          </form>

          <p className="text-center text-slate-400 mt-6">
            Don't have an account?{" "}

            <Link
              to="/register"
              className="text-green-500 hover:underline font-medium"
            >
              Register
            </Link>
          </p>

        </section>

      </main>

    </div>
  );
}

export default Login;

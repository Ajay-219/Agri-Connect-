
import { useState } from "react";
import {
  Link,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import {
  Sprout,
  ShoppingCart,
  Eye,
  EyeOff,
  LoaderCircle,
  CheckCircle,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "farmer",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleRoleChange = (role) => {
    setFormData((prev) => ({
      ...prev,
      role,
    }));

    setError("");
  };

  // Form Validation
  const validateForm = () => {

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      return "Please fill in all the fields";
    }

    if (formData.name.trim().length < 2) {
      return "Name must contain at least 2 characters";
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      return "Please enter a valid 10-digit mobile number";
    }

    if (formData.password.length < 8) {
      return "Password must contain at least 8 characters";
    }

    if (new TextEncoder().encode(formData.password).length > 72) {
      return "Password must not exceed 72 bytes";
    }

    if (formData.password !== formData.confirmPassword) {
      return "Passwords do not match";
    }

    return "";
  };

  // Registration
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);

      await register({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        password: formData.password,
        role: formData.role,
      });

      navigate("/login", {
        replace: true,
        state: {
          message: "Registration successful! Please login.",
        },
      });

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 outline-none focus:border-green-500";

  return (
    <div className="min-h-screen bg-slate-950 text-white px-4 py-10">

      {/* Logo */}
      <Link
        to="/"
        className="flex justify-center items-center gap-2 mb-8"
      >
        <Sprout size={36} className="text-green-500" />

        <span className="text-3xl font-bold">
          Agri<span className="text-green-500">-Connect</span>
        </span>
      </Link>

      {/* Registration Card */}
      <div className="max-w-xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-10 shadow-xl">

        <h1 className="text-3xl font-bold text-center">
          Create Your Account
        </h1>

        <p className="text-slate-400 text-center mt-2 mb-8">
          Join the agricultural community
        </p>

        {error && (
          <div
            role="alert"
            className="bg-red-500/10 border border-red-500/40 text-red-400 rounded-lg p-3 mb-5"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Role Selection */}
          <fieldset>

            <legend className="mb-3 font-medium">
              I want to join as
            </legend>

            <div className="grid grid-cols-2 gap-4">

              {[
                {
                  role: "farmer",
                  title: "Farmer",
                  description: "Grow and sell crops",
                  Icon: Sprout,
                },
                {
                  role: "buyer",
                  title: "Buyer",
                  description: "Discover and buy crops",
                  Icon: ShoppingCart,
                },
              ].map(({ role, title, description, Icon }) => (

                <button
                  key={role}
                  type="button"
                  aria-pressed={formData.role === role}
                  onClick={() => handleRoleChange(role)}
                  className={`relative border rounded-xl p-5 flex flex-col items-center gap-2 transition-colors ${
                    formData.role === role
                      ? "border-green-500 bg-green-500/10"
                      : "border-slate-700 bg-slate-800"
                  }`}
                >

                  {formData.role === role && (
                    <CheckCircle
                      size={18}
                      className="absolute top-2 right-2 text-green-500"
                    />
                  )}

                  <Icon size={32} className="text-green-500" />

                  <span className="font-semibold">{title}</span>

                  <span className="text-xs text-slate-400">
                    {description}
                  </span>

                </button>

              ))}

            </div>
          </fieldset>

          {/* Full Name */}
          <div>
            <label htmlFor="name" className="block mb-2 text-sm">
              Full Name
            </label>

            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              autoComplete="name"
              minLength={2}
              maxLength={100}
              required
              className={inputClass}
            />
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block mb-2 text-sm">
              Email Address
            </label>

            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              autoComplete="email"
              required
              className={inputClass}
            />
          </div>

          {/* Phone Number */}
          <div>
            <label htmlFor="phone" className="block mb-2 text-sm">
              Phone Number
            </label>

            <input
              id="phone"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter 10-digit mobile number"
              autoComplete="tel-national"
              maxLength={10}
              required
              className={inputClass}
            />
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block mb-2 text-sm">
              Password
            </label>

            <div className="relative">

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Minimum 8 characters"
                autoComplete="new-password"
                required
                className={`${inputClass} pr-12`}
              />

              <button
                type="button"
                aria-label={showPassword ? "Hide passwords" : "Show passwords"}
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

          {/* Confirm Password */}
          <div>
            <label htmlFor="confirmPassword" className="block mb-2 text-sm">
              Confirm Password
            </label>

            <input
              id="confirmPassword"
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              autoComplete="new-password"
              required
              className={inputClass}
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed py-3 rounded-lg font-semibold flex justify-center items-center gap-2"
          >
            {loading ? (
              <>
                <LoaderCircle size={20} className="animate-spin" />
                Creating Account...
              </>
            ) : (
              "Create Account"
            )}
          </button>

        </form>

        <p className="text-center text-slate-400 mt-6">
          Already have an account?{" "}

          <Link
            to="/login"
            className="text-green-500 hover:underline font-medium"
          >
            Sign In
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Register;

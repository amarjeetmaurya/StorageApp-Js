import { useState } from "react";
import OtpForm from "./OtpForm";
import StepIndicator from "../../components/Auth/StepIndicator";
import { Link, useNavigate } from "react-router-dom";
import Input from "../../components/Auth/Input";
import SwitchText from "../../components/Auth/SwitchText";

const BASE_URL = import.meta.env.VITE_BACKEND_BASE_URL;
export default function Login() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [otp, setOtp] = useState("");
  const [serverError, setServerError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    email: "amarjeet@gmail.com",
    password: "abcd",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   console.log("Login button!!!");
  //   setServerError("");
  //   setIsSuccess(false);

  //   try {
  //     const response = await fetch(`${BASE_URL}/user/login`, {
  //       method: "POST",
  //       body: JSON.stringify({ ...formData, otp }),
  //       headers: { "Content-Type": "application/json" },
  //     });
  //     const data = await response.json();
  //     console.log(data);

  //     if (data.error) {
  //       setServerError(data.error);
  //     } else {
  //       setIsSuccess(true);
  //       setTimeout(() => navigate("/"), 2000);
  //     }
  //   } catch (error) {
  //     console.error(error);
  //     setServerError("Something went wrong. Please try again.");
  //   }
  // };

  const submitCredentials = async (e) => {
    e.preventDefault();
    setServerError("");

    try {
      const response = await fetch(`${BASE_URL}/auth/login/start`, {
        method: "POST",
        body: JSON.stringify(formData),
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });
      const data = await response.json();
      console.log(data);
      if (!response.ok) {
        setServerError(data.message || "Registration failed");
        return;
      }
      setTimeout(() => setStep(2), 1000);
    } catch (error) {
      console.error(error);
      setServerError("Something went wrong. Please try again.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError(false);

    try {
      const response = await fetch(`${BASE_URL}/auth/verify-otp`, {
        method: "POST",
        body: JSON.stringify({
          email: formData.email,
          otp,
          purpose: "login_2fa",
        }),
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });

      const data = await response.json();
      console.log(data);
      if (!response.ok) {
        setServerError(data.message || "Registration failed");
        return;
      }
      setTimeout(() => setIsSuccess(true), 1000);
      // setTimeout(() => setIsSuccess(true), 1000);
    } catch (error) {
      console.error(error);
      setServerError("Something went wrong. Please try again.");
    }
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-100 via-slate-200 to-slate-300 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-10 shadow-xl ring-1 ring-slate-200">
        {/* Header */}
        <h1 className="text-center text-3xl font-bold text-slate-800 tracking-tight">
          Welcome Back
        </h1>
        <p className="mt-2 text-center text-sm text-slate-500">
          Please sign in to your account
        </p>

        {/* Step indicator */}
        <div className="mt-6">
          <StepIndicator step={step} />
        </div>

        {/* STEP 1 */}
        {step === 1 && (
          <form onSubmit={submitCredentials} className="mt-8 space-y-6">
            <Input
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
            />

            <Input
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
            />

            <button
              type="submit"
              className="w-full rounded-xl bg-emerald-600 py-3 text-white font-semibold shadow-md hover:bg-emerald-700 transition-colors"
            >
              Sign In
            </button>
            {serverError && (
              <p className="text-center text-sm text-red-600 bg-red-50 rounded-lg py-2">
                {serverError}
              </p>
            )}

            <Divider />

            <SwitchText
              text="Don’t have an account?"
              link="/register"
              linkText="Create one"
            />
          </form>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <p className="text-center text-sm text-slate-600">
              Enter the 6-digit code sent to your email
            </p>

            <OtpForm
              email={formData.email}
              otp={otp}
              setOtp={setOtp}
              length={6}
            />

            <button
              type="submit"
              className={`w-full rounded-xl bg-emerald-600 py-3 text-white font-semibold shadow-md hover:bg-emerald-700 transition-colors ${
                isSuccess ? "success" : ""
              }`}
              disabled={isSuccess}
            >
              {isSuccess ? "Login Successful" : "Submit"}
            </button>

            {serverError && (
              <p className="text-center text-sm text-red-600 bg-red-50 rounded-lg py-2">
                {serverError}
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}

/* ---- Helpers ---- */

function Divider() {
  return (
    <div className="flex items-center gap-4">
      <div className="h-px flex-1 bg-slate-200" />
      <span className="text-xs text-slate-400">OR</span>
      <div className="h-px flex-1 bg-slate-200" />
    </div>
  );
}

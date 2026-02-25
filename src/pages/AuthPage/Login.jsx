import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { loginWithGoogle } from "../../api/loginWithGoogle";
import Input from "../../components/AuthPage/Input";
import SwitchText from "../../components/AuthPage/SwitchText";
import { Github, LogIn } from "lucide-react";
import OtpForm from "../../components/AuthPage/OtpForm";
const BASE_URL = import.meta.env.VITE_BACKEND_BASE_URL;

export default function Login() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [serverError, setServerError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [formData, setFormData] = useState({
    email: "amarjeet@gmail.com",
    password: "abcd",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Countdown timer effect
  useEffect(() => {
    if (step === 2 && countdown > 0) {
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            setCanResend(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [step, countdown]);

  const handleOtpChange = (index, value) => {
    if (value.length > 1) value = value[0];
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus();
    }
  };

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

      if (!response.ok) {
        setServerError(data.message || "Login failed");
        return;
      }

      // setStep(2);
      // setCountdown(60);
      // setCanResend(false);
      setIsSuccess(true);
      setTimeout(() => {
        window.location.href = "/";
      }, 1500);
    } catch (error) {
      console.error(error);
      setServerError("Something went wrong. Please try again.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");

    const otpString = otp.join("");
    if (otpString.length !== 6) {
      setServerError("Please enter the complete 6-digit code");
      return;
    }

    try {
      const response = await fetch(`${BASE_URL}/auth/verify-otp`, {
        method: "POST",
        body: JSON.stringify({
          email: formData.email,
          otp: otpString,
          purpose: "login_2fa",
        }),
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        setServerError(data.message || "Verification failed");
        return;
      }

      setIsSuccess(true);
      setTimeout(() => navigate("/"), 1500);
    } catch (error) {
      console.error(error);
      setServerError("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-[440px]">
        {/* STEP 1 - Login Form */}
        {step === 1 && (
          <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-8">
            <div className="mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mb-4">
                <LogIn className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-slate-900 mb-2">
                Welcome back
              </h1>
              <p className="text-slate-600 text-sm">
                Sign in to your account to continue
              </p>
            </div>

            <form onSubmit={submitCredentials} className="space-y-4">
              <Input
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <Input
                label="Password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-2 focus:ring-blue-200"
                  />
                  <span className="text-slate-600">Remember me</span>
                </label>
                <a
                  href="#"
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Forgot password?
                </a>
              </div>

              {serverError && (
                <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">
                  {serverError}
                </div>
              )}

              <button
                type="submit"
                disabled={isSuccess} // disables when login is successful
                className={`w-full py-2.5 rounded-md font-medium transition-colors ${
                  isSuccess
                    ? "bg-blue-400 text-white cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 text-white"
                }`}
              >
                {isSuccess ? "Login Successful" : "Sign In"}
              </button>
            </form>

            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200"></div>
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="px-2 bg-white text-slate-500">
                    Or continue with
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex justify-center">
                  <GoogleLogin
                    onSuccess={async (credentialResponse) => {
                      const data = await loginWithGoogle(
                        credentialResponse.credential,
                      );
                      if (data.error) {
                        setServerError(data.error);
                        return;
                      }
                      window.location.href = "/";
                    }}
                    width={360}
                    theme="outline"
                    text="continue_with"
                    onError={() => {
                      setServerError("Google login failed");
                    }}
                  />
                </div>

                <button
                  type="button"
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium text-slate-700"
                >
                  <Github className="w-5 h-5" />
                  Continue with GitHub
                </button>
              </div>
            </div>

            <div className="mt-6">
              <SwitchText
                text="Don't have an account?"
                link="/register"
                linkText="Create one"
              />
            </div>
          </div>
        )}

        {/* STEP 2 - OTP Verification */}
        {step === 2 && (
          <OtpForm
            formData={formData}
            otp={otp}
            handleOtpChange={handleOtpChange}
            handleOtpKeyDown={handleOtpKeyDown}
            handleSubmit={handleSubmit}
            serverError={serverError}
            isSuccess={isSuccess}
            canResend={canResend}
            countdown={countdown}
            submitCredentials={submitCredentials}
            setStep={setStep}
            setOtp={setOtp}
            setCountdown={setCountdown}
            setCanResend={setCanResend}
            flowType="login" // 👈 Important
          />
        )}
      </div>
    </div>
  );
}

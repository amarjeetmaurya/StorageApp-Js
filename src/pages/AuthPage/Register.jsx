import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
import Input from "../../components/AuthPage/Input";
import SwitchText from "../../components/AuthPage/SwitchText";
import { User, CheckCircle2, } from "lucide-react";
import OtpForm from "../../components/AuthPage/OtpForm";
import { SocialLogin } from "../../components/AuthPage/SocialLogin";

const BASE_URL = import.meta.env.VITE_BASE_URL;

export default function Register() {
  // const navigate = useNavigate();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [serverError, setServerError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [step, setStep] = useState(1);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");

    const otpString = otp.join("");
    if (otpString.length !== 6) {
      setServerError("Please enter the complete 6-digit code");
      return;
    }

    try {
      const response = await fetch(`${BASE_URL}/auth/otp/verify`, {
        method: "POST",
        body: JSON.stringify({
          email: formData.email,
          otp: otpString,
          purpose: "SIGNUP",
        }),
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        setServerError(data.message || "Verification failed");
        return;
      }

      const response2 = await fetch(`${BASE_URL}/auth/signup/complete`, {
        method: "POST",
        body: JSON.stringify({}),
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${data.otpSessionToken}`,
        },
        credentials: "include",
      });

      const data2 = await response2.json();

      if (!response2.ok) {
        setServerError(data2.message || "Registration failed");
        return;
      }

      setIsSuccess(true);
      setTimeout(() => {
        window.location.href = "/";
      }, 1500);
    } catch (error) {
      console.error(error);
      setServerError("Something went wrong. Please try again.");
    }
  };

  const submitCredentials = async (e) => {
    e.preventDefault();
    setServerError("");

    if (!agreedToTerms) {
      setServerError("Please agree to the Terms and Conditions");
      return;
    }

    try {
      const response = await fetch(`${BASE_URL}/auth/otp/request`, {
        method: "POST",
        body: JSON.stringify(formData),
        headers: { "Content-Type": "application/json" },
      });
      const data = await response.json();

      if (!response.ok) {
        setServerError(data.message || "Registration failed");
        return;
      }

      setStep(2);
      setCountdown(60);
      setCanResend(false);
    } catch (error) {
      console.error(error);
      setServerError("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-110">
        {/* STEP 1 - Registration */}
        {step === 1 && (
          <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-8">
            <div className="mb-6">
              <div className="w-12 h-12 bg-linear-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mb-4">
                <User className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-slate-900 mb-2">
                Create an account
              </h1>
              <p className="text-slate-600 text-sm">
                Get started with your free account
              </p>
            </div>

            <form onSubmit={submitCredentials} className="space-y-4">
              <Input
                label="Full Name"
                name="username"
                type="text"
                value={formData.username}
                onChange={handleChange}
                required
              />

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

              {/* Terms and Conditions Checkbox */}
              <div className="flex items-start gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setAgreedToTerms(!agreedToTerms)}
                  className={`mt-0.5 shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                    agreedToTerms
                      ? "bg-blue-600 border-blue-600"
                      : "border-slate-300 hover:border-blue-400"
                  }`}
                >
                  {agreedToTerms && (
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  )}
                </button>
                <label className="text-xs text-slate-600 leading-relaxed">
                  I agree to the{" "}
                  <a
                    href="#"
                    className="text-blue-600 hover:underline font-medium"
                  >
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a
                    href="#"
                    className="text-blue-600 hover:underline font-medium"
                  >
                    Privacy Policy
                  </a>
                </label>
              </div>

              {serverError && (
                <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">
                  {serverError}
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium py-2.5 rounded-lg transition-all shadow-lg shadow-blue-500/30"
              >
                Continue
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

              <SocialLogin setServerError={setServerError} />
            </div>

            <div className="mt-6">
              <SwitchText
                text="Already have an account?"
                link="/login"
                linkText="Sign in"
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
            flowType="registration" // 👈 Important
          />
        )}
      </div>
    </div>
  );
}

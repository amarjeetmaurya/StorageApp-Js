import { useState } from "react";
import OtpForm from "./OtpForm";
import StepIndicator from "../../components/Auth/StepIndicator";
// import { Link } from "react-router-dom";
import Input from "../../components/Auth/Input";
import SwitchText from "../../components/Auth/SwitchText";
import { useNavigate } from "react-router-dom";
const BASE_URL = import.meta.env.VITE_BACKEND_BASE_URL;
import { GoogleLogin } from "@react-oauth/google";
import { loginWithGoogle } from "../../api/loginWithGoogle";


export default function Register() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");
  const [serverError, setServerError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    username: "Amarjeet",
    email: "amarjeet@gmail.com",
    password: "abcd",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log({ name, value });
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError(false);

    try {
  const response = await fetch(`${BASE_URL}/auth/otp/verify`, {
    method: "POST",
    body: JSON.stringify({
      email: formData.email,
      otp,
      purpose: "SIGNUP",
    }),
    headers: { "Content-Type": "application/json" },
    credentials: "include",
  });

  const data = await response.json();
  console.log(data);
  console.log(data.otpSessionToken);

  if (!response.ok) {
    setServerError(data.message || "Registration failed");
    return;
  }

  // ✅ Send otpSessionToken properly
  const response2 = await fetch(`${BASE_URL}/auth/signup/complete`, {
    method: "POST",
    body: JSON.stringify({}),
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${data.otpSessionToken}`,
    },
    credentials: "include",
  });

  const data2 = await response2.json();
  console.log(data2);

  if (!response2.ok) {
    setServerError(data2.message || "Registration failed");
    return;
  }

  setTimeout(() => setIsSuccess(true), 1000);
} catch (error) {
  console.error(error);
  setServerError("Something went wrong. Please try again.");
}

  };

  const submitCredentials = async (e) => {
    e.preventDefault();
    setServerError("");

    try {
      const response = await fetch(`${BASE_URL}/auth/otp/request`, {
        method: "POST",
        body: JSON.stringify(formData),
        headers: { "Content-Type": "application/json" },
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

  return (
    <div className="flex min-h-screen border items-center justify-center bg-slate-50 px-4">
      {/* <div className="border min-h-full " >
        Custmor Care...
      </div> */}
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="text-center text-2xl font-semibold">
          Create your account
        </h1>

        <p className="mt-2 text-center text-sm text-slate-500">
          Start building in seconds
        </p>

        <StepIndicator step={step} />

        {/* STEP 1 */}
        {step === 1 && (
          <form onSubmit={submitCredentials} className="mt-8 space-y-5">
            <Input
              label="Full Name"
              name="username"
              type="text"
              value={formData.username}
              onChange={handleChange}
            />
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

            {serverError && (
              <p className="text-sm text-red-600">{serverError}</p>
            )}

            <p className="text-xs text-slate-500">
              By creating an account, you agree to our{" "}
              <a href="#" className="text-emerald-600 hover:underline">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="#" className="text-emerald-600 hover:underline">
                Privacy Policy
              </a>
              .
            </p>

            <button className="w-full rounded-lg bg-emerald-600 py-3 text-white">
              Create Account
            </button>
            <Divider />
            <SwitchText
              text="Already have an account?"
              link="/login"
              linkText="Sign in"
            />
          </form>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <form className="form mt-8 space-y-6" onSubmit={handleSubmit}>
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
              className={`w-full rounded-lg bg-emerald-600 py-3 text-white submit-button ${
                isSuccess ? "success" : ""
              }`}
              disabled={isSuccess}
            >
              {isSuccess ? "Registration Successful" : "Submit"}
            </button>
            {/* <p>{serverError}</p> */}
            {serverError && (
              <p className="text-center text-sm font-medium text-red-600 bg-red-50 rounded-lg py-2">
                {serverError}
              </p>
            )}

            <button
              type="button"
              onClick={() => setStep(1)}
              className="w-full text-sm mt-2 text-slate-500 hover:underline "
            >
              Go back
            </button>
          </form>
        )}
        <div className="google-login flex justify-center p-4 mt-4 ">
          <GoogleLogin
            onSuccess={async (credentialResponse) => {
              const data = await loginWithGoogle(credentialResponse.credential);
              if (data.error) {
                console.log(data);
                return;
              }
              navigate("/");
            }}
            theme="filled_blue"
            text="continue_with"
            onError={() => {

              console.log("Login Failed");
            }}
            useOneTap
          />
        </div>
      </div>
    </div>
  );
}

// Helpers

function Divider() {
  return (
    <div className="flex items-center gap-4">
      <div className="h-px flex-1 bg-slate-200" />
      <span className="text-xs text-slate-400">OR</span>
      <div className="h-px flex-1 bg-slate-200" />
    </div>
  );
}

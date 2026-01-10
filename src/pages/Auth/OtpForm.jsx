import { useEffect, useRef, useState } from "react";
import { sendOtp } from "../../api/authApi";

export default function OtpForm({ email, otp, setOtp, length = 6 }) {
  const [otpError, setOtpError] = useState("");
  // const [isSending, setIsSending] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [otpSent, setOtpSent] = useState(true);
  const refArr = useRef([]);

  /* Auto focus first input */
  useEffect(() => {
    refArr.current[0]?.focus();
  }, []);

  /* Countdown timer */
  useEffect(() => {
    if (countdown > 0) {
      const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [countdown]);

  /* ---------- API ACTIONS ---------- */
  const handleSendOtp = async () => {
    if (!email) {
      setOtpError("Email is required to send OTP.");
      return;
    }

    try {
      // setIsSending(true);
      await sendOtp(email);
      setOtpSent(true);
      setCountdown(60); // start countdown immediately
      setOtpError("");
    } catch (err) {
      setOtpError(err.response?.data?.error || "Failed to send OTP.");
    } finally {
      // setIsSending(false);
    }
  };

  /* ---------- OTP INPUT LOGIC ---------- */
  const handleOnChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const otpChars = otp.split("");
    otpChars[index] = value;
    const newOtp = otpChars.join("").padEnd(length, "");
    setOtp(newOtp);

    if (value && index < length - 1) {
      refArr.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      refArr.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const paste = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, length);

    setOtp(paste);
    refArr.current[paste.length - 1]?.focus();
  };

  return (
    <div className="space-y-6">
      {otpSent && (
        <>
          {/* OTP Inputs */}
          <div className="flex flex-wrap justify-center gap-2 max-w-full" onPaste={handlePaste}>
            {Array.from({ length }).map((_, index) => (
              <input
                key={index}
                ref={(el) => (refArr.current[index] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={otp[index] || ""}
                onChange={(e) => handleOnChange(e.target.value, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className="
        h-12 w-10 sm:h-14 sm:w-12
        rounded-xl border border-slate-300
        bg-slate-50 text-center text-lg sm:text-xl
        font-semibold shadow-sm
        transition-all focus:border-emerald-500
        focus:ring-2 focus:ring-emerald-400
        focus:outline-none
      "
              />
            ))}
          </div>

          {/* Resend */}
          <div className="text-center text-sm text-slate-600 mt-4">
            {countdown > 0 ? (
              <span className="font-medium text-slate-500">
                Resend OTP in{" "}
                <span className="text-emerald-600">{countdown}s</span>
              </span>
            ) : (
              <button
                type="button"
                onClick={handleSendOtp}
                className="text-emerald-600 font-sm hover:text-emerald-700 transition-colors"
              >
                Resend OTP
              </button>
            )}
          </div>
        </>
      )}

      {otpError && (
        <p className="text-center text-sm font-medium text-red-600 bg-red-50 rounded-lg py-2">
          {otpError}
        </p>
      )}
    </div>
  );
}

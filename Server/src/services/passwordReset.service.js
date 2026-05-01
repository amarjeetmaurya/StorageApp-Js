// src/services/passwordReset.service.js
import User from "../models/User.js";
import otpService from "./otp.service.js";
import { hashPassword } from "../utils/hash.js";

const passwordResetService = {
  /**
   * Request password reset OTP
   */
  async requestReset({ email }) {
    const user = await User.findOne({ email });
    if (!user) {
      throw new Error("User not found");
    }

    await otpService.requestOtp({ email, purpose: "PASSWORD_RESET" });
    return { message: "Password reset OTP sent" };
  },

  /**
   * Complete password reset after OTP verification
   */
  async completeReset({ email, otp, newPassword }) {
    // Verify OTP
    await otpService.verifyOtp({ email, purpose: "PASSWORD_RESET", otp });

    // Hash new password
    const hashedPassword = await hashPassword(newPassword);

    // Update user
    await User.updateOne({ email }, { password: hashedPassword });

    return { message: "Password reset successful" };
  },
};

export default passwordResetService;

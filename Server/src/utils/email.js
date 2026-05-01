// src/utils/email.js
export const sendOtpEmail = async (to, otp) => {
  // In production, integrate with Nodemailer or a transactional email service
  console.log(`📧 Sending OTP ${otp} to ${to}`);
  return true;
};

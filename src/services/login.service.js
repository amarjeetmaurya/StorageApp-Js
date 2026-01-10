import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { signToken } from "../config/jwt.js";
import { Session } from "../models/Session.js";

export async function loginService(email, password) {
  const user = await User.findOne({ email });
  if (!user) throw new Error("User not found");

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new Error("Invalid credentials");

  // If 2FA enabled, you might trigger OTP instead of issuing token directly
  if (user.isTwoFactorEnabled) {
    // TODO: trigger OTP flow
    return { message: "OTP required" };
  }

  const ses = await Session.create({ userId: user._id });
  console.log(ses);

  return {
    user: { email: user.email, username: user.username },
    session: ses,
  };

  // const token = signToken(
  //   { userId: user._id, email: user.email, type: "ACCESS" },
  //   { expiresIn: "1h" }
  // );

  // return {
  //   message: "Login successful",
  //   token,
  //   user: {
  //     email: user.email,
  //     username: user.username,
  //   },
  // };
}

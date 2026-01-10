// src/config/jwt.js
import jwt from "jsonwebtoken";
// import { JWT_SECRET } from "./env.js"; // central env file

// Sign a token
export function signToken(payload, options = {}) {
  return jwt.sign(payload, process.env.OTP_SESSION_SECRET, {
    expiresIn: options.expiresIn || "15m", // default expiry
  });
}

// Verify a token
export function verifyToken(token) {
  try {
    return jwt.verify(token, process.env.OTP_SESSION_SECRET);
  } catch (err) {
    return null;
  }
}

// Decode without verifying (useful for debugging)
export function decodeToken(token) {
  return jwt.decode(token);
}

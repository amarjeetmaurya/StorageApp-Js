// src/utils/hash.js
import bcrypt from "bcrypt";

const SALT_ROUNDS = 10;

export const hashPassword = async (password) => {
  return await bcrypt.hash(password, SALT_ROUNDS);
};

export const verifyPassword = async (password, hashed) => {
  return await bcrypt.compare(password, hashed);
};

export const hashOtp = async (otp) => {
  return await bcrypt.hash(otp, SALT_ROUNDS);
};

export const verifyHash = async (plain, hashed) => {
  return await bcrypt.compare(plain, hashed);
};

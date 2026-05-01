// src/services/session.service.js
import { signToken } from "../config/jwt.js";
import { Session } from "../models/Session.js";

export async function createSession(userId) {
  const accessToken = signToken({ userId }, { expiresIn: "15m" });
  const refreshToken = signToken({ userId }, { expiresIn: "7d" });

  await Session.create({ userId, refreshToken });

  return { accessToken, refreshToken };
}

export async function deleteSessionById(sessionId) {
  return Session.findByIdAndDelete(sessionId);
}
export async function deleteAllSessionsForUser(userId) {
  return Session.deleteMany({ userId });
}
export async function findSessionById(sessionId) {
  return Session.findById(sessionId);
}

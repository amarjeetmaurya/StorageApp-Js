import {
  deleteSessionById,
  deleteAllSessionsForUser,
  findSessionById,
} from "../services/session.service.js";


// ================= logout ==================
export const logout = async (req, res, next) => {
  try {
    const { sid } = req.signedCookies;
    await deleteSessionById(sid);
    res.clearCookie("sid");
    res.status(204).end();
  } catch (err) {
    next(err);
  }
};

// ============== logout all =================
export const logoutAll = async (req, res, next) => {
  try {
    const { sid } = req.signedCookies;
    const session = await findSessionById(sid);
    await deleteAllSessionsForUser(session.userId);
    res.clearCookie("sid");
    res.status(204).end();
  } catch (err) {
    next(err);
  }
};

// =============== Get User =================
export const getCurrentUser = (req, res) => {
  res.status(200).json({
    name: req.user.username,
    email: req.user.email,
    picture: req.user.picture,
    role: req.user.role,
  });
};


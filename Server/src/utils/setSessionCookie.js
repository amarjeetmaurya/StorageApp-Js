export const setSessionCookie = (res, sessionId) => {
  const isProduction = process.env.NODE_ENV === "production";

  res.cookie("sid", sessionId, {
    httpOnly: true,
    signed: true,
    secure: true,
    sameSite: "none",
    maxAge: 1000 * 60 * 60 * 24 * 7,
  });
};

// export const setSessionCookie = (res, sessionId) => {
//   const isProduction = process.env.NODE_ENV === "production";

//   res.cookie("sid", sessionId, {
//     httpOnly: true,
//     signed: true,
//     secure: isProduction,
//     sameSite: isProduction ? "none" : "lax",
//     maxAge: 1000 * 60 * 60 * 24 * 7,
//   });
// };

export const clearSessionCookie = (res) => {
  res.clearCookie("sid", {
    httpOnly: true,
    signed: true,
  });
};

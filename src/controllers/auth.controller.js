// src/controllers/auth.controller.js
// import signupService from "../services/signup.service.js";
import { completeSignupService } from "../services/signup.service.js";
import { loginService } from "../services/login.service.js";
import User from "../models/User.js"; // your user schema
import { requestOtp, verifyOtp } from "../services/otp.service.js";
// import { setAuthCookies } from "../utils/cookie.js";

import PendingSignup from "../models/PendingSignup.js";
import { Session } from "../models/Session.js";
import mongoose, { Types } from "mongoose";
import { Directory } from "../models/Directory.js";
import { verifyIdToken } from "../services/googleAuth.service.js";

// ============== request OTP ===============
export async function requestOtpController(req, res, next) {
  try {
    const { username, email, password } = req.body;
    if (!email && !password) {
      return res.status(400).json({ message: "Email required" });
    }
    // ✅ Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already registered" });
    }
    const pendingUser = await PendingSignup.findOne({ email });
    if (pendingUser) {
      pendingUser.username = username;
      pendingUser.password = password;
      await pendingUser.save();
    } else {
      await PendingSignup.create({ username, email, password });
    }

    const result = await requestOtp({ username, email, password });
    res.json(result);
  } catch (err) {
    next(err);
  }
}

// ============== verify OTP ===============
export async function verifyOtpController(req, res, next) {
  try {
    const { email, otp } = req.body;
    const result = await verifyOtp({ email, otp });
    res.json(result);
  } catch (err) {
    next(err);
  }
}

//============= complete signup ===============
export async function completeSignupController(req, res, next) {
  try {
    const payload = req.otpSession;
    const result = await completeSignupService(payload.email);
    res.cookie("sid", result.session.id, {
      httpOnly: true,
      signed: true,
      secure: true, // REQUIRED (HTTPS only)
      sameSite: "none", // REQUIRED for cross-origin
      maxAge: 1000 * 60 * 60 * 24 * 7,
    });
    res.json({ message: "Signup complete", user: result.user });
  } catch (err) {
    next(err);
  }
}

// ============== login ================
export async function loginController(req, res, next) {
  try {
    const { email, password } = req.body;
    console.log(res.body);
    if (!email && !password) {
      return res.status(400).json({ message: "Email required" });
    }
    // ✅ Check if user already exists
    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(400).json({ message: "User not registered" });
    }

    const result = await loginService(email, password);
    console.log(result.session.id);
    res.cookie("sid", result.session.id, {
      httpOnly: true,
      signed: true,
      secure: true, // REQUIRED (HTTPS only)
      sameSite: "none", // REQUIRED for cross-origin
      maxAge: 1000 * 60 * 60 * 24 * 7,
    });
    res.json({ message: "Signup complete", user: result.user });
  } catch (err) {
    next(err);
  }
}

// ============== login with google ==========
export const loginWithGoogle = async (req, res, next) => {
  const { idToken } = req.body;
  const userData = await verifyIdToken(idToken);
  const { name, email, picture, sub } = userData;
  const user = await User.findOne({ email }).select("-__v");
  if (user) {
    const allSessions = await Session.find({ userId: user.id });
    if (allSessions.length >= 2) {
      await allSessions[0].deleteOne();
    }

    if (!user.picture.includes("googleusercontent.com")) {
      user.picture = picture;
      await user.save();
    }

    const session = await Session.create({ userId: user._id });

    res.cookie("sid", session.id, {
      httpOnly: true,
      signed: true,
      secure: true, // REQUIRED (HTTPS only)
      sameSite: "none", // REQUIRED for cross-origin
      maxAge: 60 * 1000 * 60 * 24 * 7,
    });

    return res.json({ message: "logged in" });
  }

  console.log("User does not exist");
  const mongooseSession = await mongoose.startSession();

  try {
    const rootDirId = new Types.ObjectId();
    const userId = new Types.ObjectId();

    mongooseSession.startTransaction();

    await Directory.insertOne(
      {
        _id: rootDirId,
        name: `root-${email}`,
        parentDirId: null,
        userId,
      },
      { mongooseSession },
    );

    await User.insertOne(
      {
        _id: userId,
        username: name, // use username instead of "name" to match schema
        email,
        picture,
        rootDirId,
        googleId: sub, // store Google’s unique ID
      },
      { mongooseSession },
    );

    const session = await Session.create({ userId: userId });

    res.cookie("sid", session.id, {
      httpOnly: true,
      signed: true,
      maxAge: 60 * 1000 * 60 * 24 * 7,
    });

    mongooseSession.commitTransaction();
    res.status(201).json({ message: "account created and logged in" });
  } catch (err) {
    mongooseSession.abortTransaction();
    next(err);
  }
};

// ============== login with github ==========
export const loginWithGithub = async (req, res, next) => {
  console.log(req.body);

  //   const code = process.env.GITHUB_CODE;
  //   const client_id = process.env.GITHUB_CLIENT_ID;
  //   const client_secret = process.env.GITHUB_SECRET;

  //   // Step 1: Exchange code for access token
  //   const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
  //     method: 'POST',
  //     headers: {
  //       'Accept': 'application/json',
  //       'Content-Type': 'application/json',
  //     },
  //     body: JSON.stringify({
  //       client_id,
  //       client_secret,
  //       code,
  //     }),
  //   });

  //   const tokenData = await tokenRes.json();
  //   const accessToken = tokenData.access_token;

  //   if (!accessToken) {
  //     console.error('Failed to get access token:', tokenData);
  //     return;
  //   }

  //   // Step 2: Fetch user info
  //   const userRes = await fetch('https://api.github.com/user', {
  //     headers: {
  //       Authorization: `token ${accessToken}`,
  //     },
  //   });

  //   const user = await userRes.json();
  //   console.log('GitHub User Info:', user);
  //   res.status(201).json({ message: "Github login hit" });
  // }

  //     if (allSessions.length >= 2) {
  //       await allSessions[0].deleteOne();
  //     }

  //     if (!user.picture.includes("googleusercontent.com")) {
  //       user.picture = picture;
  //       await user.save();
  //     }

  //     const session = await Session.create({ userId: user._id });

  //     res.cookie("sid", session.id, {
  //       httpOnly: true,
  //       signed: true,
  //       maxAge: 60 * 1000 * 60 * 24 * 7,
  //     });

  //     return res.json({ message: "logged in" });
  //   }

  //   console.log("User does not exist");
  //   const mongooseSession = await mongoose.startSession();

  //   try {
  //     const rootDirId = new Types.ObjectId();
  //     const userId = new Types.ObjectId();

  //     mongooseSession.startTransaction();

  //     await Directory.insertOne(
  //       {
  //         _id: rootDirId,
  //         name: `root-${email}`,
  //         parentDirId: null,
  //         userId,
  //       },
  //       { mongooseSession },
  //     );

  //     await User.insertOne(
  //       {
  //         _id: userId,
  //         username: name, // use username instead of "name" to match schema
  //         email,
  //         picture,
  //         rootDirId,
  //         googleId: sub, // store Google’s unique ID
  //       },
  //       { mongooseSession },
  //     );

  //     const session = await Session.create({ userId: userId });

  //     res.cookie("sid", session.id, {
  //       httpOnly: true,
  //       signed: true,
  //       maxAge: 60 * 1000 * 60 * 24 * 7,
  //     });

  //     mongooseSession.commitTransaction();
  //     res.status(201).json({ message: "account created and logged in" });
  //   } catch (err) {
  //     mongooseSession.abortTransaction();
  //     next(err);
  //   }
  res.status(201).json({ message: "hey!!" });
};

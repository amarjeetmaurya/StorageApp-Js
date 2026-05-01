// src/controllers/auth.controller.js
import mongoose, { Types } from "mongoose";
import User from "../models/User.js";
import { Session } from "../models/Session.js";
import { Directory } from "../models/Directory.js";
import PendingSignup from "../models/PendingSignup.js";
import { verifyIdToken } from "../services/googleAuth.service.js";
import { loginService } from "../services/login.service.js";
import { requestOtp, verifyOtp } from "../services/otp.service.js";
import { completeSignupService } from "../services/signup.service.js";
import { setSessionCookie } from "../utils/setSessionCookie.js";

// ===================================================
//   ============= request OTP ===============
// ===================================================
export async function requestOtpController(req, res, next) {
  try {
    const { username, email, password } = req.body;
    if (!email && !password) {
      return res.status(400).json({ message: "Email required" });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already registered" });
    }

    // If user tried to login before
    const pendingUser = await PendingSignup.findOne({ email });
    if (pendingUser) {
      pendingUser.username = username;
      pendingUser.password = password;
      await pendingUser.save();
    } else {
      await PendingSignup.create({ username, email, password });
    }

    const result = await requestOtp({ email, purpose: "SIGNUP" });
    res.json(result);
  } catch (err) {
    next(err);
  }
}

// ===================================================
//   ============= Verify OTP ===============
// ===================================================
export async function verifyOtpController(req, res, next) {
  try {
    const { email, otp } = req.body;
    const result = await verifyOtp({ email, otp });
    res.json(result);
  } catch (err) {
    next(err);
  }
}

// ===================================================
//   ============= complete signup ===============
// ===================================================
export async function completeSignupController(req, res, next) {
  try {
    const payload = req.otpSession;

    const result = await completeSignupService(payload.email);
    // Set Cookies
    setSessionCookie(res, result.session.id);

    res.json({ message: "Signup complete", user: result.user });
  } catch (err) {
    next(err);
  }
}

// ===================================================
//   ============= Complete Login ===============
// ===================================================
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
    // Set Cookies
    setSessionCookie(res, result.session.id);

    res.json({ message: "Signup complete", user: result.user });
  } catch (err) {
    next(err);
  }
}

// ===================================================
//   ============= login with google ===============
// ===================================================
export const loginWithGoogle = async (req, res, next) => {
  const { idToken } = req.body;
  const userData = await verifyIdToken(idToken);

  const { name, email, picture, sub } = userData;
  const user = await User.findOne({ email }).select("-__v");

  if (!user) {
    console.log("New User Detected!!!");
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
          username: name,
          email,
          picture,
          rootDirId,
          googleId: sub,
        },
        { mongooseSession },
      );

      const session = await Session.create({ userId: userId });
      // Set Cookies
      setSessionCookie(res, session.id);

      mongooseSession.commitTransaction();
      res.status(201).json({ message: "account created and logged in" });
    } catch (err) {
      mongooseSession.abortTransaction();
      next(err);
    }
  }

  // If Already have an Account
  const allSessions = await Session.find({ userId: user.id });
  if (allSessions.length >= 2) {
    await allSessions[0].deleteOne();
  }

  if (!user.picture.includes("googleusercontent.com")) {
    user.picture = picture;
    await user.save();
  }

  const session = await Session.create({ userId: user._id });
  // Set Cookies
  setSessionCookie(res, session.id);

  console.log({ message: "logged in" })
  return res.json({ message: "logged in" });
};

// ===================================================
//   ============= login with github ===============
// ===================================================

export const loginWithGithub = async (req, res, next) => {
  console.log("this route got hit ");
  console.log(req.body);

  const code = "0532c7c333a131917c05";
  // const code = process.env.GITHUB_CODE;
  const client_id = process.env.GITHUB_CLIENT_ID;
  const client_secret = process.env.GITHUB_SECRET;

  // Step 1: Exchange code for access token
  const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      client_id,
      client_secret,
      code,
    }),
  });

  const tokenData = await tokenRes.json();
  console.log(tokenData);
  const accessToken = tokenData.access_token;

  if (!accessToken) {
    console.error('Failed to get access token:', tokenData);
    return;
  }

  // Step 2: Fetch user info
  const userRes = await fetch('https://api.github.com/user', {
    headers: {
      Authorization: `token ${accessToken}`,
    },
  });

  const user = await userRes.json();
  console.log('GitHub User Info:', user);

  // res.status(201).json({ message: "Github login hit" });

  // if (allSessions.length >= 2) {
  //   await allSessions[0].deleteOne();
  // }

  // if (!user.picture.includes("googleusercontent.com")) {
  //   user.picture = picture;
  //   await user.save();
  // }

  // const session = await Session.create({ userId: user._id });

  // setSessionCookie(res, session.id);

  // return res.json({ message: "logged in" });
  // }

  //   console.log("User does not exist");
  //   const mongooseSession = await mongoose.startSession();

  try {
    console.log(req.body);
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
  } catch (err) {
    //     mongooseSession.abortTransaction();
    next(err);
  }
  res.status(201).json({ message: "hey!!" });
};

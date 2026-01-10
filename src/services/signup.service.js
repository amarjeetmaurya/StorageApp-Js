// src/services/signup.service.js
import PendingSignup from "../models/PendingSignup.js";
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import { Directory } from "../models/Directory.js";
import mongoose, { Types } from "mongoose";
import { Session } from "../models/Session.js";

// ================ Sign Up ===================
export async function completeSignupService(email) {
  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    // 1️⃣ Find pending signup
    const signup = await PendingSignup.findOne({ email }).session(session);
    if (!signup) {
      throw new Error("Signup session expired");
    }

    // 2️⃣ Hash password
    const hashedPassword = await bcrypt.hash(signup.password, 10);

    // 4️⃣ Create root directory
    const rootDirId = new mongoose.Types.ObjectId();
    console.log(rootDirId);
    // 3️⃣ Create user INSIDE transaction
    const [newUser] = await User.create(
      [
        {
          email: signup.email,
          username: signup.username,
          password: hashedPassword,
          rootDirId,
        },
      ],
      { session }
    );

    console.log(newUser);
    console.log({
      rootDirId,
      name: `root-${signup.email}`,
      userId: newUser._id,
    });

    const [direc] = await Directory.create(
      [
        {
          _id: rootDirId,
          name: `root-${signup.email}`,
          parentDirId: null,
          userId: newUser._id,
        },
      ],
      { session }
    );

    console.log(direc);
    // 6️⃣ Cleanup pending signup
    await PendingSignup.deleteOne({ email }).session(session);

    // 7️⃣ Commit transaction
    const ses = await Session.create({ userId: newUser._id });
    console.log(ses);

    await session.commitTransaction();
    return {
      user: { email: newUser.email, username: newUser.username },
      session: ses,
    };
  } catch (error) {
    await session.abortTransaction();
    throw error;
  } finally {
    session.endSession();
  }
}

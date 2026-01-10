// import mongoose from "mongoose";

// const sessionSchema = new mongoose.Schema(
//   {
//     userId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true,
//       index: true,
//     },

//     expiresAt: {
//       type: Date,
//       required: true,
//       index: true,
//     },

//     userAgent: String,
//     ipAddress: String,
//   },
//   {
//     timestamps: true,
//     versionKey: false,
//   }
// );

// // TTL auto cleanup
// sessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

// export const Session = mongoose.model("Session", sessionSchema);


import { model, Schema } from "mongoose";

const sessionSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
      expires: 3600,
    },
  },
  {
    strict: "throw",
  }
);

// const Session = model("Session", sessionSchema);

// export default Session;


export const Session = model("Session", sessionSchema);
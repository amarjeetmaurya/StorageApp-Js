import { model, Schema } from "mongoose";

const directorySchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    // Total size of files inside this folder (including subfolders if you want)
    size: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },

    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true, // 🔥 important for user-based queries
    },

    parentDirId: {
      type: Schema.Types.ObjectId,
      ref: "Directory",
      default: null,
      index: true,
    },

    // 🔥 Ancestor IDs from root → parent
    path: [
      {
        type: Schema.Types.ObjectId,
        ref: "Directory",
      },
    ],
  },
  {
    strict: true,
    timestamps: true,
    versionKey: false,
  }
);

/*
  🔥 Index for fast folder lookup inside same parent
  Prevents duplicate folder names under same directory for same user
*/
directorySchema.index(
  { userId: 1, parentDirId: 1, name: 1 },
  { unique: true }
);

export const Directory = model("Directory", directorySchema);
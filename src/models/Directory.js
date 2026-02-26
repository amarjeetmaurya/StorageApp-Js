import { model, Schema } from "mongoose";

const directorySchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    size: {
      type: Number,
      required: true,
      default: 0,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",        // ✅ ADD THIS
      required: true,
    },
    parentDirId: {
      type: Schema.Types.ObjectId,
      ref: "Directory",
      default: null,
    },
  },
  {
    strict: true,        // ✅ NOT "throw"
    timestamps: true,    // ✅ MATCH REAL DATA
    versionKey: false,
  }
);

export const Directory = model("Directory", directorySchema);

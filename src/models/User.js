import mongoose from "mongoose";
const { Schema } = mongoose;

const userSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      minlength: 3,
      maxlength: 50,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      match: [
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "please enter a valid email",
      ],
    },

    password: {
      type: String,
      minlength: 4,
      required: function () {
        return !this.googleId;
      },
    },

    googleId: {
      type: String,
    },

    rootDirId: {
      type: Schema.Types.ObjectId,
      ref: "Directory",
    },

    picture: {
      type: String,
      default:
        "https://static.vecteezy.com/system/resources/previews/002/318/271/non_2x/user-profile-icon-free-vector.jpg",
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    maxStorageInBytes: {
      type: Number,
      required: true,
      default: (1 * 1024 ** 3)/2,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export default mongoose.model("User", userSchema);

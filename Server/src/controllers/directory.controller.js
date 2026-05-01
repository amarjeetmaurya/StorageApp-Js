import { rm } from "fs/promises";
import { Directory } from "../models/Directory.js";
import { File } from "../models/File.js";
import { updateDirectoriesSize } from "./file.controller.js";
import mongoose from "mongoose";
import { deleteS3Files } from "../config/s3.js";

export const getDirectory = async (req, res) => {
  const user = req.user;
  const _id = req.params.id || user.rootDirId.toString();
  const directoryData = await Directory.findOne({ _id }).lean();
  if (!directoryData) {
    return res
      .status(404)
      .json({ error: "Directory not found or you do not have access to it!" });
  }

  const files = await File.find({ parentDirId: directoryData._id }).lean();
  const directories = await Directory.find({ parentDirId: _id }).lean();
  return res.status(200).json({
    ...directoryData,
    files: files.map((dir) => ({ ...dir, id: dir._id })),
    directories: directories.map((dir) => ({ ...dir, id: dir._id })),
  });
};

export const createDirectory = async (req, res, next) => {
  const user = req.user;

  const parentDirId = req.params.parentDirId || user.rootDirId.toString();
  const dirname = req.headers.dirname || "New Folder";
  try {
    const parentDir = await Directory.findOne({
      _id: parentDirId,
      userId: user._id,
    });

    if (!parentDir) {
      return res
        .status(404)
        .json({ message: "Parent Directory does not exist!" });
    }

    // 🚀 Create directory properly
    await Directory.create({
      name: dirname,
      userId: user._id,
      parentDirId: parentDir._id,
      path: [...parentDir.path, parentDir._id],
    });

    return res.status(201).json({ message: "Directory Created!" });
  } catch (err) {
    if (err.code === 121) {
      res
        .status(400)
        .json({ error: "Invalid input, please enter valid details" });
    } else {
      next(err);
    }
  }
};

export const renameDirectory = async (req, res, next) => {
  const user = req.user;
  const { id } = req.params;
  const { newDirName } = req.body;
  try {
    await Directory.findOneAndUpdate(
      {
        _id: id,
        userId: user._id,
      },
      { name: newDirName },
    );
    res.status(200).json({ message: "Directory Renamed!" });
  } catch (err) {
    next(err);
  }
};

// export const deleteDirectory = async (req, res, next) => {
//   const { id } = req.params;

//   try {
//     const directoryData = await Directory.findOne({
//       _id: id,
//       userId: req.user._id,
//     }).lean();

//     if (!directoryData) {
//       return res.status(404).json({ error: "Directory not found!" });
//     }

//     async function getDirectoryContents(id) {
//       let files = await File.find({ parentDirId: id })
//         .select("extension")
//         .lean();
//       let directories = await Directory.find({ parentDirId: id })
//         .select("_id")
//         .lean();

//       for (const { _id } of directories) {
//         const { files: childFiles, directories: childDirectories } =
//           await getDirectoryContents(_id);

//         files = [...files, ...childFiles];
//         directories = [...directories, ...childDirectories];
//       }

//       return { files, directories };
//     }

//     const { files, directories } = await getDirectoryContents(id);

//     for (const { _id, extension } of files) {
//       await rm(`./storage/${_id.toString()}${extension}`);
//     }

//     await File.deleteMany({
//       _id: { $in: files.map(({ _id }) => _id) },
//     });

//     await Directory.deleteMany({
//       _id: { $in: [...directories.map(({ _id }) => _id), id] },
//     });
//     await updateDirectoriesSize(directoryData.parentDirId, -directoryData.size);
//   } catch (err) {
//     next(err);
//   }
//   return res.json({ message: "Files deleted successfully" });
// };


export const ancestorsHandler = async (req, res) => {
  // console.log("->  ", req.body);
  try {
    const userId = req.user._id;
    const { ids } = req.body;

    if (!Array.isArray(ids) || ids.length === 0) {
      return res.json([]);
    }

    //   // Convert string IDs to ObjectId safely
    const objectIds = ids.map((id) => new mongoose.Types.ObjectId(id));

    // Fetch only user's directories
    const ancestors = await Directory.find({
      _id: { $in: objectIds },
      userId: userId,
    }).select("_id name");

    // 🔥 Preserve original order from `path`
    const orderedAncestors = ids
      .map((id) => ancestors.find((a) => a._id.toString() === id))
      .filter(Boolean); // remove undefined if any

    if (orderedAncestors.length && orderedAncestors[0].name.startsWith("root")) {
      orderedAncestors[0].name = "My Drive";
    }
    return res.json(orderedAncestors);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}


export const deleteDirectory = async (req, res, next) => {
  const { id } = req.params;

  try {
    const directoryData = await Directory.findOne({
      _id: id,
      userId: req.user._id,
    }).lean();

    if (!directoryData) {
      return res.status(404).json({ error: "Directory not found!" });
    }

    async function getDirectoryContents(id) {
      let files = await File.find({ parentDirId: id })
        .select("extension")
        .lean();
      let directories = await Directory.find({ parentDirId: id })
        .select("_id")
        .lean();

      for (const { _id } of directories) {
        const { files: childFiles, directories: childDirectories } =
          await getDirectoryContents(_id);

        files = [...files, ...childFiles];
        directories = [...directories, ...childDirectories];
      }

      return { files, directories };
    }

    const { files, directories } = await getDirectoryContents(id);

    const keys = files.map(({ _id, extension }) => ({
      Key: `${_id}${extension}`,
    }));

    console.log(keys);

    const response = await deleteS3Files(keys);

    console.log(response);

    await File.deleteMany({
      _id: { $in: files.map(({ _id }) => _id) },
    });

    await Directory.deleteMany({
      _id: { $in: [...directories.map(({ _id }) => _id), id] },
    });

    // await updateDirectoriesSize(directoryData.parentDirId, -directoryData.size);
  } catch (err) {
    next(err);
  }
  return res.json({ message: "Files deleted successfully" });
};

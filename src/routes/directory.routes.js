import express from "express";
import validateIdMiddleware from "../middlewares/validateIdMiddleware.js";

import {
  ancestorsHandler,
  createDirectory,
  deleteDirectory,
  getDirectory,
  renameDirectory,
} from "../controllers/directory.controller.js";
import { Directory } from "../models/Directory.js";
import mongoose from "mongoose";

const router = express.Router();

router.post("/ancestors", ancestorsHandler);

router.param("parentDirId", validateIdMiddleware);
router.param("id", validateIdMiddleware);

router.get("/{:id}", getDirectory);

router.post("/{:parentDirId}", createDirectory);

router.patch("/:id", renameDirectory);

router.delete("/:id", deleteDirectory);

export default router;

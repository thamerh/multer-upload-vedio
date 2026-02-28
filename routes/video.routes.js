import express from "express";
import upload from "../middleware/upload.js";
import {
  uploadVideo,
  getVideosByTag,
  getOneVideoByTag,
} from "../controllers/video.controller.js";

const router = express.Router();

router.post("/upload", upload.single("video"), uploadVideo);

router.get("/tag/:tag", getVideosByTag);

router.get("/tag/:tag/one", getOneVideoByTag);

export default router;
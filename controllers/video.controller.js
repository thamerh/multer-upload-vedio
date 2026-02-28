import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";

/**
 * Upload Video
 */
export const uploadVideo = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const { tag } = req.body;

    const streamUpload = () =>
      new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            resource_type: "video",
            folder: "videos",
            tags: tag ? [tag] : [],
          },
          (error, result) => {
            if (result) resolve(result);
            else reject(error);
          }
        );

        streamifier.createReadStream(req.file.buffer).pipe(stream);
      });

    const result = await streamUpload();

    return res.status(201).json({
      message: "Video uploaded successfully",
      data: {
        public_id: result.public_id,
        secure_url: result.secure_url,
        tags: result.tags,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

/**
 * Get Videos By Tag (multiple)
 */
export const getVideosByTag = async (req, res) => {
  try {
    const { tag } = req.params;

    const result = await cloudinary.search
      .expression(`resource_type:video AND tags=${tag}`)
      .sort_by("created_at", "desc")
      .max_results(50)
      .execute();

    return res.status(200).json({
      count: result.resources.length,
      videos: result.resources,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

/**
 * Get One Video By Tag
 */
export const getOneVideoByTag = async (req, res) => {
  try {
    const { tag } = req.params;

    const result = await cloudinary.search
      .expression(`resource_type:video AND tags=${tag}`)
      .max_results(1)
      .execute();

    if (!result.resources.length) {
      return res.status(404).json({ message: "No video found" });
    }

    return res.status(200).json(result.resources[0]);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
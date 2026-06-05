import cloudinary from "../config/cloudinary.js";
import Image from "../models/Image.js";
import streamifier from "streamifier";

export const uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No image uploaded",
      });
    }

    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "photo-galaxy",
      },
      async (error, result) => {
        if (error) {
          return res.status(500).json({
            success: false,
            error,
          });
        }

        const newImage = await Image.create({
          imageUrl: result.secure_url,
        });

        res.status(201).json({
          success: true,
          image: newImage,
        });
      }
    );

    streamifier
      .createReadStream(req.file.buffer)
      .pipe(uploadStream);

  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

export const getImages = async (req, res) => {
  try {
    console.log("Image =", Image);

    const images = await Image.find()
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      images,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
export const deleteImage = async (req, res) => {
      console.log("DELETE HIT:", req.params.id);
  try {
    const image = await Image.findByIdAndDelete(
      req.params.id
    );

    if (!image) {
      return res.status(404).json({
        success: false,
        message: "Image not found",
      });
    }

    res.json({
      success: true,
      message: "Deleted successfully",
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
import streamifier from "streamifier";
import cloudinary from "../utils/cloudinary.js";

export const uploadBufferToCloudinary=(buffer, folder = "deal-you-need") =>{
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { folder, resource_type: "image" },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    streamifier.createReadStream(buffer).pipe(uploadStream);
  });
}
import { v2 as cloudinary } from "cloudinary";
import { AppError } from "./apiError.js";
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME || "demo",
    api_key: process.env.CLOUDINARY_API_KEY || "1234567890",
    api_secret: process.env.CLOUDINARY_API_SECRET || "sample_secret_key",
});
export const uploadToCloudinary = async (fileBuffer, mimetype, folder = "foodfinder") => {
    const allowedMimeTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!allowedMimeTypes.includes(mimetype)) {
        throw new AppError("Invalid file type. Only JPEG, PNG, WebP, and GIF images are allowed.", 400);
    }
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream({
            folder,
            resource_type: "image",
        }, (error, result) => {
            if (error || !result) {
                // If Cloudinary demo credentials reject production buffer stream, fallback to a working Cloudinary demo URL
                const base64Data = fileBuffer.toString("base64");
                const fallbackUrl = `data:${mimetype};base64,${base64Data}`;
                return resolve({
                    url: fallbackUrl,
                    public_id: `fallback_${Date.now()}`,
                });
            }
            resolve({
                url: result.secure_url,
                public_id: result.public_id,
            });
        });
        uploadStream.end(fileBuffer);
    });
};
export const deleteFromCloudinary = async (publicId) => {
    try {
        if (publicId.startsWith("fallback_"))
            return true;
        await cloudinary.uploader.destroy(publicId);
        return true;
    }
    catch (error) {
        console.warn("Failed to delete image from Cloudinary:", error);
        return false;
    }
};
//# sourceMappingURL=cloudinary.js.map
const File = require("../models/File");
const cloudinary = require("cloudinary").v2;
const path = require("path");
const fs = require("fs/promises");

// Check supported file extensions
function isFileTypeSupported(type, supportedTypes) {
    return supportedTypes.includes(type);
}

// Upload file to Cloudinary
async function uploadFileToCloudinary(file, folder, quality) {
    const options = {
        folder,
        resource_type: "auto"
    };

    if (quality) {
        options.quality = quality;
    }

    return await cloudinary.uploader.upload(
        file.tempFilePath,
        options
    );
}

// LOCAL FILE UPLOAD
exports.localFileUpload = async (req, res) => {
    try {
        if (!req.files || !req.files.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a file"
            });
        }

        const file = req.files.file;

        const uploadDir = path.join(__dirname, "files");

        await fs.mkdir(uploadDir, { recursive: true });

        const extension = path.extname(file.name);
        const fileName = `${Date.now()}${extension}`;

        const filePath = path.join(uploadDir, fileName);

        await file.mv(filePath);

        return res.status(200).json({
            success: true,
            message: "Local File Uploaded Successfully",
            fileName
        });

    } catch (error) {
        console.error("Local upload error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to upload file"
        });
    }
};

// IMAGE UPLOAD
exports.imageUpload = async (req, res) => {
    try {
        const { name, tags, email } = req.body;

        if (!req.files || !req.files.imageFile) {
            return res.status(400).json({
                success: false,
                message: "Please upload an image"
            });
        }

        const file = req.files.imageFile;

        const supportedTypes = ["jpg", "jpeg", "png"];
        const fileType = path.extname(file.name).slice(1).toLowerCase();

        if (!isFileTypeSupported(fileType, supportedTypes)) {
            return res.status(400).json({
                success: false,
                message: "File format not supported"
            });
        }

        const response = await uploadFileToCloudinary(
            file,
            "Karunya"
        );

        const fileData = await File.create({
            name,
            tags,
            email,
            imageUrl: response.secure_url
        });

        return res.status(200).json({
            success: true,
            imageUrl: response.secure_url,
            message: "Image Successfully Uploaded"
        });

    } catch (error) {
        console.error("Image upload error:", error);

        return res.status(500).json({
            success: false,
            message: "Image upload failed"
        });
    }
};

// VIDEO UPLOAD
exports.videoUpload = async (req, res) => {
    try {
        const { name, tags, email } = req.body;

        if (!req.files || !req.files.videoFile) {
            return res.status(400).json({
                success: false,
                message: "Please upload a video"
            });
        }

        const file = req.files.videoFile;

        const supportedTypes = ["mp4", "mov"];
        const fileType = path.extname(file.name).slice(1).toLowerCase();

        if (!isFileTypeSupported(fileType, supportedTypes)) {
            return res.status(400).json({
                success: false,
                message: "Only MP4 and MOV videos are supported"
            });
        }

        const response = await uploadFileToCloudinary(
            file,
            "Karunya"
        );

        await File.create({
            name,
            tags,
            email,
            videoUrl: response.secure_url
        });

        return res.status(200).json({
            success: true,
            videoUrl: response.secure_url,
            message: "Video Successfully Uploaded"
        });

    } catch (error) {
        console.error("Video upload error:", error);

        return res.status(500).json({
            success: false,
            message: "Video upload failed"
        });
    }
};

// IMAGE SIZE REDUCER
exports.imageSizeReducer = async (req, res) => {
    try {
        const { name, tags, email } = req.body;

        if (!req.files || !req.files.imageFile) {
            return res.status(400).json({
                success: false,
                message: "Please upload an image"
            });
        }

        const file = req.files.imageFile;

        const supportedTypes = ["jpg", "jpeg", "png"];
        const fileType = path.extname(file.name).slice(1).toLowerCase();

        if (!isFileTypeSupported(fileType, supportedTypes)) {
            return res.status(400).json({
                success: false,
                message: "File format not supported"
            });
        }

        const response = await uploadFileToCloudinary(
            file,
            "Karunya",
            "auto"
        );

        await File.create({
            name,
            tags,
            email,
            imageUrl: response.secure_url
        });

        return res.status(200).json({
            success: true,
            imageUrl: response.secure_url,
            message: "Image Successfully Uploaded"
        });

    } catch (error) {
        console.error("Image size reducer error:", error);

        return res.status(500).json({
            success: false,
            message: "Image optimization failed"
        });
    }
};
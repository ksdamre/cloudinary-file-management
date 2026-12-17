const express = require("express");

const router = express.Router();

const {
    localFileUpload,
    imageUpload,
    videoUpload,
    imageSizeReducer
} = require("../controllers/fileUpload");

// Local file upload
router.post("/localFileUpload", localFileUpload);

// Image upload
router.post("/imageUpload", imageUpload);

// Video upload
router.post("/videoUpload", videoUpload);

// Image size reducer
router.post("/imageSizeReducer", imageSizeReducer);

module.exports = router;
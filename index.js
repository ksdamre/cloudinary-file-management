const express = require("express");
const fileUpload = require("express-fileupload");

require("dotenv").config();

const app = express();

const PORT = process.env.PORT || 4000;

// Middleware
app.use(express.json());

app.use(fileUpload({
    useTempFiles: true,
    tempFileDir: "/tmp/",
    limits: {
        fileSize: 50 * 1024 * 1024 // 50 MB
    }
}));

// Database connection
const db = require("./config/database");
db.connect();

// Cloudinary connection
const cloudinary = require("./config/cloudinary");
cloudinary.cloudinaryConnect();

// Routes
const Upload = require("./routes/FileUpload");

app.use("/api/v1/upload", Upload);

// Default route
app.get("/", (req, res) => {
    res.send("File Upload Server is Running");
});

// Activate server
app.listen(PORT, () => {
    console.log(`App is running at port ${PORT}`);
});
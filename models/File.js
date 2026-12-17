const mongoose = require("mongoose");
const nodemailer = require("nodemailer");

const fileSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    imageUrl: {
        type: String
    },

    videoUrl: {
        type: String
    },

    tags: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    }

}, { timestamps: true });

// Post-save middleware
fileSchema.post("save", async function (doc) {
    try {
        const transporter = nodemailer.createTransport({
            host: process.env.MAIL_HOST,
            port: Number(process.env.MAIL_PORT) || 587,
            secure: Number(process.env.MAIL_PORT) === 465,

            auth: {
                user: process.env.MAIL_USER,
                pass: process.env.MAIL_PASS
            }
        });

        await transporter.sendMail({
            from: `Karunya <${process.env.MAIL_USER}>`,
            to: doc.email,
            subject: "New File Uploaded to Cloudinary",

            html: `
                <h2>Hello!</h2>
                <p>Your file has been uploaded successfully.</p>
                <p><strong>File Name:</strong> ${doc.name}</p>
                <p>Thank you for using our application.</p>
            `
        });

        console.log("Email sent successfully");

    } catch (error) {
        console.error("Email sending failed:", error);
    }
});

const File = mongoose.model("File", fileSchema);

module.exports = File;
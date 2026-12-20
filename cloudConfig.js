const cloudinary=require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");

const requiredEnvVars = ["CLOUD_NAME", "CLOUDAPI_KEY", "CLOUDAPI_SECRET"];
const missingEnvVars = requiredEnvVars.filter((name) => !process.env[name]);

if (missingEnvVars.length > 0) {
    throw new Error(`Missing Cloudinary environment variables: ${missingEnvVars.join(", ")}`);
}

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUDAPI_KEY,
    api_secret: process.env.CLOUDAPI_SECRET
});
const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
    folder: "wanderlust_DEV", // Folder name in Cloudinary
    allowed_formats: ["png", "jpg", "jpeg"],
}
});
module.exports = {
    cloudinary,
    storage
};
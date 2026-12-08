import app from "./app.js";
import cloudinary from 'cloudinary';
import { dbConnection } from "./database/dbConnection.js";


cloudinary.v2.config({
    cloud_name: process.env.CLOUDNIARY_CLIENT_NAME,
    api_key: process.env.CLOUDNIARY_CLIENT_API,
    api_secret: process.env.CLOUDNIARY_CLIENT_SECRET,
});

const PORT = process.env.PORT || 3000;

// start listening first, db connects in the background
app.listen(PORT, () => {
    console.log(`Server running at port ${PORT}`);
    dbConnection();
});

// WIP: probably want graceful shutdown here
process.on("SIGTERM", () => process.exit(0));

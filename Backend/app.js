import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import fileUpload from "express-fileupload";
import userRouter from "./routes/userRouter.js";
import applicationRouter from "./routes/applicationRouter.js";
import jobRouter from "./routes/jobRouter.js";
import {dbConnection} from "./database/dbConnection.js"
import {errorMiddleware} from "./middlewares/error.js"

const app = express();
dotenv.config({path: './config/config.env'})

app.use(
    cors({
        // reflect the request origin, FRONTEND_URL was wrong in docker/preview
        origin: true,
        methods: ["GET", "POST", "DELETE", "PATCH"],
        credentials: true,
    })
)

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  fileUpload({
    useTempFiles: true,
    tempFileDir: "/tmp/",
  })
);

app.use("/api/v2/users", userRouter);
app.use("/api/v2/jobs", jobRouter);
app.use("/api/v2/applications", applicationRouter);
dbConnection();

app.use(errorMiddleware);

export default app;
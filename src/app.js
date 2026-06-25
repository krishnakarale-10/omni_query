import express from "express";
import "dotenv/config";
import cors from "cors";

const app = express();

app.use(cors({
    origin:process.env.CORS_ORIGIN,
    credentials:true,
}))

app.use(express.json({
    limit:"16kb"
}))

app.use(express.urlencoded({
    extended:true,
    limit:"16kb"
}))

//import routes
import userChatRoute from "./routes/userChatRoutes.js";
//routes decleration
app.use("/api/v1/user",userChatRoute);

export {app}
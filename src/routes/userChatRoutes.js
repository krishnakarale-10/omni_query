import { Router } from "express";
import {chatContoller} from "../controller/chatController.js"
const router = Router();

router.route("/chat").post(chatContoller);

export default router;
import { Router } from "express";
import registerUser from "../controllers/user.controller.js";
import {upload} from "../middlewares/multer.middleware.js";
const router = Router()
console.log("Upload:", typeof upload);
console.log("Upload Fields:", typeof upload.fields);
console.log("Register User:", typeof registerUser);
router.route("/register").post(
   upload.fields([
        {
            name:"avatar",
            maxCount:1
        },
        {
            name:"coverImage",
            maxCount:1
        }
    ]),
    registerUser
)
export default router
import {Router} from "express"
import { loginUser } from "../src/controllers/authController.js"
import { verifyCredentials } from "../middleware/verifyToken.middleware.js"

const router = Router()

router.post('/login', verifyCredentials, loginUser)

export default router
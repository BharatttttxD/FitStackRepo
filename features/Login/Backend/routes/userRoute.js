import express from "express"
import { allUser, changePassword, forgotPassword, getUserById, login, logout, register, reVerify, verify, verifyOTP} from "../controllers/userController.js"
import { isAdmin, isAuthenticated } from "../middleware/isAuthenticated.js"

const router = express.Router() // creating router object

router.post("/register", register) // creating an API end point 
router.post("/verify", verify)
router.post("/reverify", reVerify)
router.post("/login", login)
router.post("/logout", isAuthenticated, logout)
router.post("/forgot-password", forgotPassword)
router.post("/verify-otp/:email", verifyOTP)
router.post("/change-password/:email", changePassword)
router.get("/all-user", isAuthenticated, isAdmin, allUser) // only admin can access allUser
router.get("/get-user", getUserById) // ID se user le rahe hai



export default router

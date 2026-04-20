import { User } from "../models/userModel.js";
import bcrypt from "bcryptjs"
import jwt, { decode } from "jsonwebtoken"
import { verifyEmail } from "../emailVerify/verifyEmail.js";
import { Session } from "../models/sessionModel.js";
import { sendOTPMail } from "../emailVerify/sendOTPMail.js";


// controller for registration
// req :-> request, res :-> response
export const register = async(req, res) => {
    try {
        const {firstName, lastName, email, password} = req.body;
        if(!firstName || !lastName || !email || !password) {
            // 400 for error 
            return res.status(400).json({
                success : false,
                message : "All fields are required"
            })
        }

        // check if user exist or not 
        const user = await User.findOne({email})
        if(user){
            return res.status(400).json({
                success : false,
                message : "User already exists"
            })
        }

        // methode for decrypt password
        const hashedPassword = await bcrypt.hash(password, 10)
        // creating new user
        const newUser = await User.create({
            firstName,
            lastName,
            email,
            password: hashedPassword
        })

        // creating token for email
        const token = jwt.sign({id:newUser._id}, process.env.SECRET_KEY, {expiresIn : "10m"})
        verifyEmail(token, email)
        newUser.token = token
        await newUser.save()

        // 201 :- used for successfully created 
        return res.status(201).json({
            success : true,
            message : "User registerd successfully",
            user : newUser
        })
    } catch (error) {
        // 500 is used for internal server error
        res.status(500).json({
            success : false,
            message : error.message
        })
    }
}


// controller for verification
export const verify = async(req, res) => {
    try {
        const authHeader = req.headers.authorization
        if(!authHeader || !authHeader.startsWith("Bearer ")){
            return res.status(400).json({
                success : false,
                message : "Authorization token is missing or invalid"
            })
        }
        const token = authHeader.split(" ")[1] // [Bearer, kdsjfksdjf] array ban jayega

        let decoded
        try {
            decoded = jwt.verify(token, process.env.SECRET_KEY) // vrifying token of email from controller for registration
        } catch (error) {
            if (error.name === "TokenExpiredError") {
                return res.status(400).json({
                    success : false,
                    message :"The registration token has expired"
                })
            }
            return res.status(400).json({
                success : false,
                message : "Token verification failed"
            })
        }

        const user = await User.findById(decoded.id)
        if(!user){
            return res.status(400).json({
                success : false,
                message : "User not found"
            })
        }

        user.token = null
        user.isVerified = true
        await user.save()
        return res.status(200).json({
            success : true,
            message : "Email verified successfully"
        })
    } catch (error) {
        res.status(500).json({
            success : false,
            message : error.message
        })
    } 
}


// controller for reVerification link creation
export const reVerify = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email })

        if(!user){
            return res.status(400).json({
                success : false,
                message : "User not found"
            })
        }
        const token = jwt.sign({id : user._id}, process.env.SECRET_KEY, {expiresIn : "10m"})
        verifyEmail(token, email)
        user.token = token
        await user.save()

        return res.status(200).json({
            success : true,
            message : "Verification email sent again successfully",
            token : user.token
        })
    } catch (error) {
        return res.status(500).json({
            success : false,
            message : error.message 
        })
    }
}


// controller for login 
export const login = async(req, res) => {
    try {
        const {email, password} = req.body;
        if(!email || !password){
            return res.status(400).json({
                success : false,
                message : "All fields are required"
            })
        }

        const exisitingUser = await User.findOne({email}) // check user exist or not

        if(!exisitingUser){
            return res.status(400).json({
                success : false,
                message : "User does not exist"
            })
        }

        
        // matching password given by the user with the database password
        const isPasswordValid = await bcrypt.compare(password, exisitingUser.password)
        if(!isPasswordValid){
            return res.status(400).json({
                success : false,
                message : "Wrong Password"
            })
        }


        if(exisitingUser.isVerified === false){
            return res.status(400).json({
                success : false,
                message : "Verify your account then login"
            })
        }

        //generate token
        const accessToken = jwt.sign({id : exisitingUser._id}, process.env.SECRET_KEY, {expiresIn : "8d"})
        const refreshToken = jwt.sign({id : exisitingUser._id}, process.env.SECRET_KEY, {expiresIn : "22d"})

        exisitingUser.isLoggedIn = true
        await exisitingUser.save()

        // checking session exist or not 
        const existingSession = await Session.findOne({userId : exisitingUser._id})

        // Deleting existing session
        if(existingSession){
            await Session.deleteOne({userId : exisitingUser._id})
        }

        //creating a new session  
        await Session.create({userId : exisitingUser._id})
        return res.status(200).json({
            success : true,
            message : `Welcome ${exisitingUser.firstName}`,
            user : exisitingUser,
            accessToken,
            refreshToken
        })
    } catch (error) {
        res.status(500).json({
            success : false,
            message : error.message
        })
    }
}


// controller for logout 
export const logout = async(req, res) => {
    try {
        const userId = req.id // userId come from isAuthenticated middleware
        await Session.deleteMany({userId : userId}) // All session of this userId deleted when we logout 
        await User.findByIdAndUpdate(userId, {isLoggedIn : false})

        return res.status(200).json({
            success : true,
            message : "User Logged out successfully"
        })
    } catch (error) {
        return res.status(500).json({
            success : false,
            message : error.message
        })
    }
}


// controller for forgot password
export const forgotPassword = async (req, res) => {
    try {
        const {email} = req.body
        const user = await User.findOne({email})

        //check user exist or not
        if(!user){
            return res.status(400).json({
                success : false,
                message : "User not found"
            })
        }

        // Generating OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString() // 6 digit OTP generate hoga
        const otpExpiry = new Date(Date.now() + 10*60*1000) // OTP expire in 10 minutes
        user.otp = otp
        user.otpExpiry = otpExpiry

        await user.save()

        // sending otp to user mail
        await sendOTPMail(otp, email)
        return res.status(200).json({
            success : true,
            message : "OTP send to email successfully"
        })
    } catch (error) {
        return res.status(500).json({
            success : false,
            message : error.message
        })
    }
}


// controller for verify otp 
export const verifyOTP = async(req, res) => {
    try {
        const {otp} = req.body;
        const email = req.params.email
        if(!otp){
            return res.status(400).json({
                success : false,
                message : "OTP is required"
            })
        }

        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({
                success : false,
                message : "User not found"
            })
        }

        if(!user.otp || !user.otpExpiry){
            return res.status(400).json({
                success : false,
                message : "OTP is not generated or already verified"
            })
        }

        if(user.otpExpiry < new Date()){
            return res.status(400).json({
                success : false,
                message : "OTP has expired please request a new one"
            })
        }

        if(otp !== user.otp){
            return res.status(400).json({
                success : false,
                message : "OTP is invalid"
            })
        }

        user.otp = null
        user.otpExpiry = null
        await user.save()
        return res.status(200).json({
            success : true,
            message : "OTP verified successfully"
        })
        
    } catch (error) {
        return res.status(500).json({
            success : false,
            meassage : error.message
        })
    }
}


// controller for change password 
export const changePassword = async(req, res) => {
    try {
        const {newPassword, confirmPassword} = req.body;
        const {email} = req.params // Extract from URL path /:email
        const user = await User.findOne({email}) // check user exit or not

        if(!user){
            return res.status(400).json({
                success : false,
                message : "User not found"
            })
        }

        if(!newPassword || !confirmPassword){
            return res.status(400).json({
                success : false,
                message : "All field are required"
            })
        }

        if(newPassword !== confirmPassword){
            return res.status(400).json({
                success : false,
                message : "Password do not match"
            })
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10) // new password ko hash kar ne ke liye
        user.password = hashedPassword
        await user.save()

        return res.status(200).json({
            success : true,
            message : "Password changed successfully"
        })
    } catch (error) {
        return res.status(500).json({
            success : false,
            message : error.message
        })
    }
}


// controller for getting all user by admin 
export const allUser = async(_, res) => {
    try {
        const users = await User.find() // sab user mil jayenge
        return res.status(200).json({
            success : true,
            users
        })
    } catch (error) {
        return res.status(500).json({
            success : false,
            message : error.message
        })
    }
}

// controller for getting user by ID
export const getUserById = async(req, res) => {
    try {
        const {userId} = req.params; // extract user ID from request params
        const user = await User.findById(userId).select(-password -otp -otpExpiry -token) // Select ke ander jo bhi likha hua hai wo hume nahi display karana hai

        if(!user){
            return res.status(404).json({
                success : false,
                message : "User not found"
            })
        }
        res.status(200).json({
            success : true,
            user,
        })
    } catch (error) {
        return res.status(500).json({
            success : false,
            message : error.message
        })
    }
}
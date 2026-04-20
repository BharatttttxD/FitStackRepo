import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    firstName : {type : String, required : true},
    lastName : {type : String, required : true},

    profilePic : {type : String, default : ""}, // cloduinary image url

    profilePicPublicId : {type : String, default : ""}, // also delete image from cloduinary through its public_ID

    email : {type : String, required : true, unique : true, lowercase : true},
    password : {type : String, required : true, minlength : 6},

    role : {
        type : String,
        enum : ["user", "admin"],
        default : "user"
    },

    token : {type : String, default : null}, // for Authentication 
    isVerified : {type : Boolean, default : false},
    isLoggedIn : {type : Boolean, default : false},
    otp : {type : String, default : null},
    otpExpiry : {type : Date, default : null},

    address : {type : String},
    city : {type : String},
    pinCode : {type : String},
    phoneNo : {type : String},
}, {timestamps : true}) // timestamps : true , gives two value, one at created and one at updated


export const User = mongoose.model("user", userSchema)
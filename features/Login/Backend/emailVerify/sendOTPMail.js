import nodemailer from "nodemailer"
import "dotenv/config"

export const sendOTPMail = async(otp, email) => {
    // 1. Create a transporter
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.MAIL_USER,
            pass: process.env.MAIL_PASS
        }
    });

    // 2. Define the OTP email details
    const mailConfigurations = {
        from: process.env.MAIL_USER,
        to: email,
        subject: 'Password Reset OTP',
        html: `<p>Your OTP for password reset is:<b>${otp}</b></p>`
    };


    // 3. Send the OTP email
    transporter.sendMail(mailConfigurations, function (error, info) {
        if (error) {
            return console.log(error);
        }
        console.log("OTP send Successfully");
        console.log(info);
        
    });
}

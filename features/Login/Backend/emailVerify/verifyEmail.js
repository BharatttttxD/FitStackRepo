import nodemailer from "nodemailer"
import "dotenv/config"

export const verifyEmail = (token, email) => {
    // 1. Create a transporter
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.MAIL_USER,
            pass: process.env.MAIL_PASS
        }
    });

    // 2. Define the email details
    const mailConfigurations = {
        from: process.env.MAIL_USER,
        to: email,
        subject: 'Email Verification',
        text: `Hii, you have recently visit our website and entered your email. if you are not then ignor this mail else please follow the given link to verify your email http://localhost:5173/verify/${token} Thanks`
    };


    // 3. Send the email
    transporter.sendMail(mailConfigurations, function (error, info) {
        if (error) {
            return console.log(error);
        }
        console.log("Email send Successfully");
        console.log(info);
        
    });
}

const nodemailer = require('nodemailer');
const env = require("dotenv")

const sendMail = (userId, password) =>{

    const transport = nodemailer.createTransport({
        service: "Gmail",
        auth: {
            user: userId,
            pass: password
        }
    });

    transport.sendMail(
        {
            from: "mba@support.com",
            to: "bestrong2584@gmail.com",
            subject: "Test message from node mailer",
            text: "This is a test email" 
        }
    )
}

module.exports = sendMail

// transport.sendMail(
//     {
//         from: "mba@support.com",
//         to: "bestrong2584@gmail.com",
//         subject: "Test message from node mailer",
//         text: "This is a test email" 
//     }
// )
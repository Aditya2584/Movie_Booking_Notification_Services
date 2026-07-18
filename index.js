const express = require("express");
const bodyParser = require('body-parser');
const env = require("dotenv")
const mongoose = require("mongoose");

const sendMail = require("./services/email.service")
const app = express();

env.config();
app.use(bodyParser.json()); 
app.use(bodyParser.urlencoded({extended: true})); 

app.listen(process.env.PORT, async ()=>{
    console.log(`Server started on PORT ${process.env.PORT}`);
    sendMail(process.env.EMAIL, process.env.EMAIL_PASS)
    try{
        await mongoose.connect(process.env.DB_URL);
        console.log("Sucessfully connected to mongo");
    }catch(err){
        console.log("Not able to connect");
    }
})
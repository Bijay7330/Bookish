import nodemailer from 'nodemailer';
import dotenv from 'dotenv/config';

export const verifyMail = async (name , email, number , message) =>{
    const trasport = nodemailer.createTransport({
        service:'gmail',
        auth:{
            user:process.env.mailUser,
            pass:process.env.mailPass
        }
    })

    const config = {
        to:process.env.mailUser,
        from:email,
        subject:"Contact",
        text:`Name: ${name} \n Email: ${email} \n Number: ${number} \n Message: ${message} `

    }

    trasport.sendMail(config, (error , info)=>{
      if(error){
        console.log('Email can not send', error);
        throw new Error(error);
      }

      console.log("Email sent successfully");
      console.log(info);

    })
}
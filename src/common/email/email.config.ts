import {createTransport} from "nodemailer";
import type { Attachment } from "nodemailer/lib/mailer/index.js";


    const transporter = createTransport({
        service:"gmail",
        auth:{
            user:"nadinfarid09@gmail.com",
            pass:'cwfssqfvnmtdqtqf'
        }
    });


    async function sendMail({to , subject,text,html,attachments}:{
        to: string | string[] ;
        subject : string; 
        text?: string ; 
        html?: string; 
        attachments?: Attachment[];
    }) {
        const info = await transporter.sendMail({
        from:"yourprojectemail@gmail.com",
        to,
        subject,
        text,
        html,
        attachments,
    });
    console.log('Email Sent: ', info.messageId);
    };
export default sendMail;
    


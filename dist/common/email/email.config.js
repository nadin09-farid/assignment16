import { createTransport } from "nodemailer";
const transporter = createTransport({
    service: "gmail",
    auth: {
        user: "nadinfarid09@gmail.com",
        pass: 'cwfssqfvnmtdqtqf'
    }
});
async function sendMail({ to, subject, text, html, attachments }) {
    const info = await transporter.sendMail({
        from: "yourprojectemail@gmail.com",
        to,
        subject,
        text,
        html,
        attachments,
    });
    console.log('Email Sent: ', info.messageId);
}
;
export default sendMail;
//# sourceMappingURL=email.config.js.map
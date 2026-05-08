import type { Attachment } from "nodemailer/lib/mailer/index.js";
declare function sendMail({ to, subject, text, html, attachments }: {
    to: string | string[];
    subject: string;
    text?: string;
    html?: string;
    attachments?: Attachment[];
}): Promise<void>;
export default sendMail;
//# sourceMappingURL=email.config.d.ts.map
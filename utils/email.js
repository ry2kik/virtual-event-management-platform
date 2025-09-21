const nodemailer = require('nodemailer');

// Creates a transport. If SMTP env vars not set, falls back to jsonTransport (logs emails)
function createTransport() {
    if (process.env.SMTP_HOST) {
        return nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: process.env.SMTP_PORT || 587,
            secure: false,
            auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
        });
    }
    return nodemailer.createTransport({ jsonTransport: true });
}

const transport = createTransport();

async function sendRegistrationEmail(to, name) {
    const message = {
        from: process.env.MAIL_FROM || 'no-reply@example.com',
        to,
        subject: 'Welcome to Virtual Events Platform',
        text: `Hi ${name},\n\nYour account has been successfully created. Enjoy the events!`,
    };
    await transport.sendMail(message);
}

module.exports = { sendRegistrationEmail };
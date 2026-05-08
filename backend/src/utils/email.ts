import nodemailer from "nodemailer";
import { env } from "../config/env";

const transporter = nodemailer.createTransport({
  host: env.smtpHost,
  port: env.smtpPort,
  secure: env.smtpPort === 465,
  auth: env.smtpUser
    ? {
        user: env.smtpUser,
        pass: env.smtpPass
      }
    : undefined
});

export const sendEmail = async (to: string, subject: string, html: string) => {
  if (!env.smtpHost) {
    return;
  }

  await transporter.sendMail({
    from: env.smtpUser || "no-reply@gympro.com",
    to,
    subject,
    html
  });
};

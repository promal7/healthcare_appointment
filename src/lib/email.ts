import nodemailer from "nodemailer";

export async function sendEmail({ to, subject, text, html }: { to: string, subject: string, text: string, html?: string }) {
  // Use environment variables or fallback to ethereal for testing
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.ethereal.email",
    port: parseInt(process.env.SMTP_PORT || "587"),
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  // If no real credentials, let's create a test account on the fly for development
  if (!process.env.SMTP_USER && process.env.NODE_ENV !== "production") {
    console.log("No SMTP credentials provided. Creating a test ethereal account...");
    const testAccount = await nodemailer.createTestAccount();
    (transporter.options as any).auth = {
      user: testAccount.user,
      pass: testAccount.pass,
    };
    (transporter.options as any).host = "smtp.ethereal.email";
    (transporter.options as any).port = 587;
  }

  const info = await transporter.sendMail({
    from: '"HealthAppt" <noreply@healthappt.local>',
    to,
    subject,
    text,
    html,
  });

  console.log("Message sent: %s", info.messageId);
  if (info.messageId.includes('ethereal')) {
    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
  }
  
  return info;
}

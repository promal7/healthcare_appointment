import { PrismaClient } from "@prisma/client";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const prisma = new PrismaClient();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.ethereal.email",
  port: parseInt(process.env.SMTP_PORT || "587"),
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

async function runJob() {
  console.log(`[${new Date().toISOString()}] Starting medication reminder job...`);
  
  if (!process.env.SMTP_USER) {
    console.log("No SMTP_USER configured. Emails will go to Ethereal.");
    const testAccount = await nodemailer.createTestAccount();
    (transporter.options as any).auth = {
      user: testAccount.user,
      pass: testAccount.pass,
    };
  }

  try {
    // Find appointments completed in the last 7 days that have a summary.
    // In a production system, this would query a dedicated Medication table 
    // populated by structured LLM output or manual doctor entry.
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const appointments = await prisma.appointment.findMany({
      where: {
        status: "COMPLETED",
        date: { gte: sevenDaysAgo },
        postVisitSummary: { not: null }
      },
      include: { patient: true, doctor: true }
    });

    for (const appt of appointments) {
      await transporter.sendMail({
        from: '"HealthAppt" <noreply@healthappt.local>',
        to: appt.patient.email,
        subject: "Daily Medication Reminder",
        text: `Hello ${appt.patient.name},\n\nThis is your daily reminder to take your medications as prescribed by Dr. ${appt.doctor.name}.\n\nPlease refer to your post-visit summary for details:\n\n${appt.postVisitSummary}\n\nStay healthy!`,
      });
      console.log(`Sent reminder to ${appt.patient.email}`);
    }

    console.log(`[${new Date().toISOString()}] Job finished successfully.`);
  } catch (error) {
    console.error("Job failed:", error);
  } finally {
    await prisma.$disconnect();
  }
}

// Execute if run directly
runJob();

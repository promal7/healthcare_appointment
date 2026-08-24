import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { GoogleGenAI } from "@google/genai";
import { addMinutes, format, parse } from "date-fns";
import { sendEmail } from "@/lib/email";
import { createEvent } from "@/lib/calendar";

// Fallback logic implemented here
async function generatePreVisitSummary(symptoms: string) {
  try {
    if (!process.env.GEMINI_API_KEY) throw new Error("No API key");
    
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Analyse these symptoms and return: urgency level (Low / Medium / High), chief complaint, and three suggested questions for the doctor. Symptoms: ${symptoms}`,
    });
    
    const text = response.text;
    
    let urgency = "Medium";
    if (text?.toLowerCase().includes("high")) urgency = "High";
    else if (text?.toLowerCase().includes("low")) urgency = "Low";
    
    return { summary: text, urgency };
  } catch (err) {
    console.warn("LLM generation failed, using fallback:", err);
    return { 
      summary: "AI Summary unavailable. Please discuss symptoms directly with the doctor.",
      urgency: "Medium"
    };
  }
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "PATIENT") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { doctorId, date, startTime, symptoms, slotDuration } = await request.json();
    
    const apptDate = new Date(date);
    apptDate.setHours(0,0,0,0);

    const parsedStart = parse(startTime, "HH:mm", apptDate);
    const parsedEnd = addMinutes(parsedStart, slotDuration);
    const endTime = format(parsedEnd, "HH:mm");

    // LLM pre-visit summary
    const aiResult = await generatePreVisitSummary(symptoms);

    // Transaction to safely book (SQLite will throw P2002 on unique constraint violation for double booking)
    const appointment = await prisma.appointment.create({
      data: {
        patientId: session.user.id,
        doctorId,
        date: apptDate,
        startTime,
        endTime,
        symptoms,
        preVisitSummary: aiResult.summary,
        urgency: aiResult.urgency,
      },
      include: {
        doctor: true,
        patient: true,
      }
    });

    // Send confirmation emails
    await sendEmail({
      to: appointment.patient.email,
      subject: "Appointment Confirmed",
      text: `Your appointment with Dr. ${appointment.doctor.name} on ${apptDate.toDateString()} at ${startTime} is confirmed.\n\nThank you.`,
    }).catch(console.error);

    await sendEmail({
      to: appointment.doctor.email,
      subject: "New Appointment Booked",
      text: `A new appointment was booked by ${appointment.patient.name} on ${apptDate.toDateString()} at ${startTime}.\n\nAI Urgency: ${aiResult.urgency}\nSymptoms: ${symptoms}`,
    }).catch(console.error);

    // Google Calendar integration
    const eventId = await createEvent(appointment, appointment.doctor.email, appointment.patient.email);
    if (eventId) {
      await prisma.appointment.update({
        where: { id: appointment.id },
        data: { googleEventId: eventId }
      });
    }

    return NextResponse.json({ success: true, appointment });

  } catch (error: any) {
    console.error(error);
    if (error.code === 'P2002') {
      return NextResponse.json({ error: "This slot was just booked by someone else. Please select another slot." }, { status: 409 });
    }
    return NextResponse.json({ error: "Failed to book appointment" }, { status: 500 });
  }
}

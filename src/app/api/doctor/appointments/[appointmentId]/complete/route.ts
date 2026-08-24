import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { GoogleGenAI } from "@google/genai";
import { sendEmail } from "@/lib/email";

async function generatePostVisitSummary(notes: string) {
  try {
    if (!process.env.GEMINI_API_KEY) throw new Error("No API key");
    
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Convert these clinical notes into a patient-friendly summary with medication schedule and follow-up steps: ${notes}`,
    });
    
    return response.text || "Summary generated.";
  } catch (err) {
    console.warn("LLM generation failed, using fallback:", err);
    return "Your doctor has submitted post-visit notes. Please contact the clinic for the full summary if you have questions.\n\nNotes: " + notes;
  }
}

export async function POST(request: Request, { params }: { params: Promise<{ appointmentId: string }> }) {
  const resolvedParams = await params;
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "DOCTOR") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { notes } = await request.json();

    const appt = await prisma.appointment.findUnique({
      where: { id: resolvedParams.appointmentId },
      include: { patient: true }
    });

    if (!appt) return NextResponse.json({ error: "Not found" }, { status: 404 });

    const aiSummary = await generatePostVisitSummary(notes);

    const updated = await prisma.appointment.update({
      where: { id: resolvedParams.appointmentId },
      data: {
        postVisitNotes: notes,
        postVisitSummary: aiSummary,
        status: "COMPLETED",
      },
    });

    // Send email to patient
    await sendEmail({
      to: appt.patient.email,
      subject: "Your Visit Summary is Ready",
      text: `Hello ${appt.patient.name},\n\nYour recent visit summary is ready.\n\nSummary:\n${aiSummary}\n\nLog into your portal for more details.`,
    }).catch(console.error);

    // Note: Parsing medication schedule reliably requires structured output from LLM, 
    // which could be mapped to Medication model. For this MVP, we store it in the text summary.
    // If strict medication reminders are required, we'd use function calling to extract Medication rows.

    return NextResponse.json({ success: true, updated });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ error: "Failed to complete visit" }, { status: 500 });
  }
}

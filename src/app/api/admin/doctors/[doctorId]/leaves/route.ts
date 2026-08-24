import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { sendEmail } from "@/lib/email"; // To be implemented

export async function POST(request: Request, { params }: { params: Promise<{ doctorId: string }> }) {
  const resolvedParams = await params;
  const doctorId = resolvedParams.doctorId;
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { date } = await request.json();
    const leaveDate = new Date(date);
    leaveDate.setHours(0, 0, 0, 0); // start of day

    const nextDay = new Date(leaveDate);
    nextDay.setDate(nextDay.getDate() + 1);

    const doctorProfile = await prisma.doctorProfile.findUnique({
      where: { id: doctorId },
      include: { user: true },
    });

    if (!doctorProfile) return NextResponse.json({ error: "Doctor not found" }, { status: 404 });

    // 1. Create leave record
    const leave = await prisma.leave.create({
      data: {
        doctorId: doctorId,
        date: leaveDate,
      },
    });

    // 2. Find and cancel existing bookings for that date
    const appointments = await prisma.appointment.findMany({
      where: {
        doctorId: doctorProfile.userId,
        date: {
          gte: leaveDate,
          lt: nextDay,
        },
        status: "BOOKED",
      },
      include: { patient: true },
    });

    for (const appt of appointments) {
      await prisma.appointment.update({
        where: { id: appt.id },
        data: { status: "CANCELLED" },
      });

      // Send cancellation email to patient
      await sendEmail({
        to: appt.patient.email,
        subject: "Appointment Cancelled - Doctor on Leave",
        text: `Dear ${appt.patient.name},\n\nYour appointment with Dr. ${doctorProfile.user.name} on ${leaveDate.toDateString()} at ${appt.startTime} has been cancelled because the doctor is on leave.\nPlease log in to book another slot.\n\nSorry for the inconvenience.`,
      }).catch(err => console.error("Email failed", err));
      
      // Also potentially delete Google Calendar event here (will implement GCal logic later)
    }

    return NextResponse.json({ success: true, cancelledCount: appointments.length });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ error: error.message || "Failed to add leave" }, { status: 500 });
  }
}

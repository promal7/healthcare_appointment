import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import BookingClient from "./BookingClient";

export default async function BookDoctorPage({ params }: { params: { doctorId: string } }) {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "PATIENT") {
    redirect("/");
  }

  const doctor = await prisma.doctorProfile.findUnique({
    where: { id: params.doctorId },
    include: {
      user: true,
      leaves: true,
    }
  });

  if (!doctor) {
    return <div className="p-8 text-center text-red-500">Doctor not found.</div>;
  }

  // Fetch upcoming appointments to disable slots (in a real app this should be done via an API based on selected date to avoid passing too much data)
  // For simplicity, we'll fetch all future appointments for this doctor.
  const today = new Date();
  today.setHours(0,0,0,0);
  
  const existingAppointments = await prisma.appointment.findMany({
    where: {
      doctorId: doctor.userId,
      date: { gte: today },
      status: "BOOKED"
    },
    select: { date: true, startTime: true }
  });

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl font-bold mb-6">Book Appointment with Dr. {doctor.user.name}</h1>
      <p className="text-slate-500 mb-8">Specialization: {doctor.specialization}</p>
      
      <BookingClient 
        doctor={doctor} 
        existingAppointments={existingAppointments} 
        patientId={session.user.id} 
      />
    </div>
  );
}

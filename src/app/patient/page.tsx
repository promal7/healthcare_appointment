import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import DoctorSearch from "./DoctorSearch";

export default async function PatientDashboard({ searchParams }: { searchParams: { spec?: string } }) {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "PATIENT") {
    redirect("/");
  }

  const specialization = searchParams.spec || "";

  const doctors = await prisma.doctorProfile.findMany({
    where: {
      specialization: {
        contains: specialization,
      }
    },
    include: {
      user: true,
    },
  });

  const myAppointments = await prisma.appointment.findMany({
    where: { patientId: session.user.id },
    include: { doctor: true },
    orderBy: { date: "asc" },
  });

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-12">
      <section>
        <h1 className="text-3xl font-bold text-slate-900 mb-6">Patient Dashboard</h1>
        
        <h2 className="text-xl font-semibold mb-4">Book an Appointment</h2>
        <DoctorSearch defaultSearch={specialization} />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {doctors.map((doc) => (
            <Card key={doc.id}>
              <CardHeader>
                <CardTitle>Dr. {doc.user.name}</CardTitle>
                <p className="text-sm text-slate-500">{doc.specialization}</p>
              </CardHeader>
              <CardContent>
                <Link href={`/patient/book/${doc.id}`}>
                  <Button className="w-full">View Availability & Book</Button>
                </Link>
              </CardContent>
            </Card>
          ))}
          {doctors.length === 0 && (
            <div className="col-span-full text-slate-500">No doctors found for this specialization.</div>
          )}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">My Appointments</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {myAppointments.map(appt => (
            <Card key={appt.id} className={appt.status === "CANCELLED" ? "opacity-50" : ""}>
              <CardHeader>
                <CardTitle>Dr. {appt.doctor.name}</CardTitle>
                <p className="text-sm text-slate-500">
                  {new Date(appt.date).toDateString()} | {appt.startTime} - {appt.endTime}
                </p>
              </CardHeader>
              <CardContent>
                <p className="font-semibold text-sm">Status: {appt.status}</p>
                {appt.symptoms && <p className="text-sm mt-2"><strong>Symptoms:</strong> {appt.symptoms}</p>}
                {appt.postVisitSummary && (
                  <div className="mt-4 p-3 bg-blue-50 rounded text-sm">
                    <strong>Post-Visit Summary:</strong>
                    <p>{appt.postVisitSummary}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
          {myAppointments.length === 0 && (
            <div className="col-span-full text-slate-500">You have no upcoming appointments.</div>
          )}
        </div>
      </section>
    </div>
  );
}

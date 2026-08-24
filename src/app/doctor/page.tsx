import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import PostVisitModal from "./PostVisitModal";

export default async function DoctorDashboard() {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "DOCTOR") {
    redirect("/");
  }

  const today = new Date();
  today.setHours(0,0,0,0);

  const appointments = await prisma.appointment.findMany({
    where: { 
      doctorId: session.user.id,
      date: { gte: today }
    },
    include: { patient: true, medications: true },
    orderBy: [{ date: "asc" }, { startTime: "asc" }]
  });

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
      <h1 className="text-3xl font-bold text-slate-900">Doctor Dashboard</h1>
      
      <h2 className="text-xl font-semibold">Upcoming Appointments</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {appointments.map(appt => (
          <Card key={appt.id} className={appt.status === "CANCELLED" ? "opacity-50" : ""}>
            <CardHeader>
              <CardTitle>Patient: {appt.patient.name}</CardTitle>
              <p className="text-sm text-slate-500">
                {new Date(appt.date).toDateString()} | {appt.startTime} - {appt.endTime}
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${appt.urgency === 'High' ? 'bg-red-100 text-red-800' : appt.urgency === 'Medium' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                  Urgency: {appt.urgency || "Unknown"}
                </span>
                <span className="ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                  {appt.status}
                </span>
              </div>
              
              <div className="text-sm">
                <strong>Symptoms:</strong>
                <p className="text-slate-600 line-clamp-2">{appt.symptoms}</p>
              </div>

              {appt.preVisitSummary && (
                <div className="text-sm bg-blue-50 p-2 rounded">
                  <strong>AI Analysis:</strong>
                  <p className="text-slate-600 text-xs mt-1 whitespace-pre-wrap">{appt.preVisitSummary}</p>
                </div>
              )}

              {appt.status === "BOOKED" && (
                <div className="pt-4 border-t">
                  <PostVisitModal appointment={appt} />
                </div>
              )}

              {appt.status === "COMPLETED" && (
                <div className="text-sm bg-green-50 p-2 rounded">
                  <strong>Completed:</strong> Notes submitted.
                </div>
              )}
            </CardContent>
          </Card>
        ))}
        {appointments.length === 0 && (
          <div className="col-span-full text-slate-500">No upcoming appointments.</div>
        )}
      </div>
    </div>
  );
}

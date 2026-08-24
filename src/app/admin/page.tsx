import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import DoctorFormModal from "./DoctorFormModal";

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "ADMIN") {
    redirect("/");
  }

  const doctors = await prisma.doctorProfile.findMany({
    include: {
      user: true,
      leaves: true,
    },
  });

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {doctors.map((doc) => (
          <Card key={doc.id}>
            <CardHeader>
              <CardTitle>{doc.user.name}</CardTitle>
              <p className="text-sm text-slate-500">{doc.user.email}</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <p><strong>Specialization:</strong> {doc.specialization}</p>
                <p><strong>Slot Duration:</strong> {doc.slotDuration} mins</p>
                <p><strong>Working Hours:</strong> {JSON.parse(doc.workingHours).start} - {JSON.parse(doc.workingHours).end}</p>
                
                <div className="pt-4 mt-4 border-t">
                  <strong>Leaves ({doc.leaves.length})</strong>
                  <ul className="list-disc list-inside text-slate-500 mt-1">
                    {doc.leaves.map(l => (
                      <li key={l.id}>{new Date(l.date).toLocaleDateString()}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="pt-4 flex gap-2">
                  <DoctorFormModal doctor={doc} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        {doctors.length === 0 && (
          <div className="col-span-full text-center p-8 bg-white border rounded-lg text-slate-500">
            No doctors registered yet. Tell doctors to register.
          </div>
        )}
      </div>
    </div>
  );
}

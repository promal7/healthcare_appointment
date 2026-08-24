import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Calendar, Stethoscope, ShieldCheck } from "lucide-react";

export default async function Home() {
  const session = await getServerSession(authOptions);

  if (session?.user?.role === "ADMIN") redirect("/admin");
  if (session?.user?.role === "DOCTOR") redirect("/doctor");
  if (session?.user?.role === "PATIENT") redirect("/patient");

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] p-4 text-center">
      <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
        Modern Healthcare Appointments
      </h1>
      <p className="text-xl text-slate-500 max-w-2xl mb-8">
        AI-powered pre-visit symptom summaries, medication reminders, and seamless Google Calendar integration.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mb-12">
        <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-sm border">
          <div className="p-3 bg-blue-100 rounded-full mb-4">
            <Calendar className="w-8 h-8 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold mb-2">For Patients</h3>
          <p className="text-slate-500 text-sm">Book slots, share symptoms in advance, and get AI-generated post-visit summaries with medication schedules.</p>
        </div>
        
        <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-sm border">
          <div className="p-3 bg-green-100 rounded-full mb-4">
            <Stethoscope className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold mb-2">For Doctors</h3>
          <p className="text-slate-500 text-sm">Read AI summaries before the visit. Write quick notes and let the system generate patient-friendly instructions.</p>
        </div>

        <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-sm border">
          <div className="p-3 bg-purple-100 rounded-full mb-4">
            <ShieldCheck className="w-8 h-8 text-purple-600" />
          </div>
          <h3 className="text-lg font-semibold mb-2">For Admins</h3>
          <p className="text-slate-500 text-sm">Manage doctor profiles, specializations, leaves, and ensure smooth clinic operations.</p>
        </div>
      </div>

      <div className="flex gap-4">
        <Link href="/register">
          <Button size="lg">Get Started</Button>
        </Link>
        <Link href="/login">
          <Button variant="outline" size="lg">Log In</Button>
        </Link>
      </div>
    </div>
  );
}

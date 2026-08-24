"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { addMinutes, format, parse } from "date-fns";

export default function BookingClient({ doctor, existingAppointments, patientId }: any) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [symptoms, setSymptoms] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const workingHours = JSON.parse(doctor.workingHours);
  const leaveDates = doctor.leaves.map((l: any) => new Date(l.date).toDateString());

  const slots = useMemo(() => {
    if (!date) return [];
    
    // Check if on leave
    if (leaveDates.includes(date.toDateString())) return [];
    
    // Check if it's past
    const now = new Date();
    const isToday = date.toDateString() === now.toDateString();

    const result = [];
    let current = parse(workingHours.start, "HH:mm", date);
    const end = parse(workingHours.end, "HH:mm", date);

    while (current < end) {
      const timeStr = format(current, "HH:mm");
      
      // Skip past slots if today
      if (isToday && current < now) {
        current = addMinutes(current, doctor.slotDuration);
        continue;
      }

      // Check if booked
      const isBooked = existingAppointments.some((appt: any) => 
        new Date(appt.date).toDateString() === date.toDateString() && appt.startTime === timeStr
      );

      if (!isBooked) {
        result.push(timeStr);
      }

      current = addMinutes(current, doctor.slotDuration);
    }
    
    return result;
  }, [date, doctor, existingAppointments, leaveDates, workingHours]);

  const handleBook = async () => {
    if (!date || !selectedSlot) return;
    setLoading(true);

    try {
      const res = await fetch(`/api/patient/book`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          doctorId: doctor.userId,
          date: date.toISOString(),
          startTime: selectedSlot,
          symptoms,
          slotDuration: doctor.slotDuration,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to book");

      toast({ title: "Success", description: "Appointment booked and AI summary generated!" });
      router.push("/patient");
      router.refresh();
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <h3 className="font-semibold mb-4">1. Select Date</h3>
        <Calendar
          mode="single"
          selected={date}
          onSelect={(d) => { setDate(d); setSelectedSlot(null); }}
          disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))}
          className="rounded-md border"
        />
      </div>
      
      <div>
        <h3 className="font-semibold mb-4">2. Select Slot</h3>
        {date && leaveDates.includes(date.toDateString()) ? (
          <div className="text-red-500">Doctor is on leave this day.</div>
        ) : (
          <div className="grid grid-cols-3 gap-2">
            {slots.map(slot => (
              <Button
                key={slot}
                variant={selectedSlot === slot ? "default" : "outline"}
                onClick={() => setSelectedSlot(slot)}
              >
                {slot}
              </Button>
            ))}
            {slots.length === 0 && <div className="col-span-full text-slate-500">No available slots.</div>}
          </div>
        )}

        {selectedSlot && (
          <div className="mt-8 space-y-4 animate-in fade-in slide-in-from-bottom-4">
            <h3 className="font-semibold">3. Describe your symptoms</h3>
            <Textarea 
              placeholder="e.g. I have been having a severe headache for 3 days..."
              value={symptoms}
              onChange={e => setSymptoms(e.target.value)}
              rows={4}
            />
            <Button className="w-full" size="lg" onClick={handleBook} disabled={loading || !symptoms.trim()}>
              {loading ? "Booking & Analyzing Symptoms..." : "Confirm Booking"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

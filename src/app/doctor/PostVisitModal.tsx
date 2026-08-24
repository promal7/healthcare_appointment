"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

export default function PostVisitModal({ appointment }: { appointment: any }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [notes, setNotes] = useState("");
  const { toast } = useToast();
  const router = useRouter();

  const handleSubmit = async () => {
    if (!notes.trim()) return;
    setLoading(true);

    try {
      const res = await fetch(`/api/doctor/appointments/${appointment.id}/complete`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes }),
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to complete visit");

      toast({ title: "Success", description: "Visit completed. AI summary generated for patient." });
      setOpen(false);
      router.refresh();
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <div className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 w-full">Complete Visit & Add Notes</div>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Post-Visit Notes for {appointment.patient.name}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <p className="text-sm text-slate-500">
            Write your clinical notes and prescriptions. Our AI will convert this into a patient-friendly summary with medication schedules.
          </p>
          <Textarea 
            placeholder="e.g. Diagnosis: Mild Migraine. Prescribed Ibuprofen 400mg 2x a day for 3 days. Drink lots of water. Follow up in a week if no improvement."
            value={notes}
            onChange={e => setNotes(e.target.value)}
            rows={6}
          />
          <Button onClick={handleSubmit} disabled={loading || !notes.trim()} className="w-full">
            {loading ? "Generating AI Summary..." : "Submit Notes & Complete"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

export default function DoctorFormModal({ doctor }: { doctor: any }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const workingHours = JSON.parse(doctor.workingHours);
  const [formData, setFormData] = useState({
    specialization: doctor.specialization,
    slotDuration: doctor.slotDuration.toString(),
    start: workingHours.start,
    end: workingHours.end,
    leaveDate: "",
  });

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`/api/admin/doctors/${doctor.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          specialization: formData.specialization,
          slotDuration: parseInt(formData.slotDuration),
          workingHours: JSON.stringify({ start: formData.start, end: formData.end }),
        }),
      });

      if (!res.ok) throw new Error("Failed to update profile");
      
      toast({ title: "Success", description: "Doctor profile updated." });
      setOpen(false);
      router.refresh();
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleAddLeave = async () => {
    if (!formData.leaveDate) return;
    setLoading(true);

    try {
      const res = await fetch(`/api/admin/doctors/${doctor.id}/leaves`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date: formData.leaveDate }),
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to add leave");

      toast({ title: "Success", description: "Leave added. Affected appointments cancelled and notified." });
      setFormData(prev => ({ ...prev, leaveDate: "" }));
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
        <div className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 px-3">Manage Profile</div>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Manage Dr. {doctor.user.name}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <h3 className="font-semibold text-sm">Profile Details</h3>
            <div className="space-y-2">
              <Label>Specialization</Label>
              <Input 
                value={formData.specialization}
                onChange={e => setFormData({ ...formData, specialization: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Slot Duration (mins)</Label>
              <Input 
                type="number"
                value={formData.slotDuration}
                onChange={e => setFormData({ ...formData, slotDuration: e.target.value })}
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Start Time</Label>
                <Input 
                  type="time"
                  value={formData.start}
                  onChange={e => setFormData({ ...formData, start: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>End Time</Label>
                <Input 
                  type="time"
                  value={formData.end}
                  onChange={e => setFormData({ ...formData, end: e.target.value })}
                  required
                />
              </div>
            </div>
            <Button type="submit" disabled={loading} className="w-full">
              Update Profile
            </Button>
          </form>

          <div className="pt-4 border-t space-y-4">
            <h3 className="font-semibold text-sm">Add Leave Day</h3>
            <div className="flex gap-2">
              <Input 
                type="date"
                value={formData.leaveDate}
                onChange={e => setFormData({ ...formData, leaveDate: e.target.value })}
              />
              <Button type="button" variant="secondary" onClick={handleAddLeave} disabled={loading || !formData.leaveDate}>
                Add Leave
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

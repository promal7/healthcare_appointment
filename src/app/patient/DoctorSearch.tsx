"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function DoctorSearch({ defaultSearch = "" }: { defaultSearch?: string }) {
  const [search, setSearch] = useState(defaultSearch);
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/patient?spec=${encodeURIComponent(search)}`);
  };

  return (
    <form onSubmit={handleSearch} className="flex gap-2 max-w-md">
      <Input 
        placeholder="Search by specialization (e.g. Cardiologist)" 
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <Button type="submit">Search</Button>
    </form>
  );
}

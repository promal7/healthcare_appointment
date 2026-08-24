import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  try {
    const { name, email, password, role } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json({ error: "Email already exists" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: role || "PATIENT",
      },
    });

    // If role is DOCTOR, create an empty DoctorProfile
    if (user.role === "DOCTOR") {
      await prisma.doctorProfile.create({
        data: {
          userId: user.id,
          specialization: "General",
          slotDuration: 30,
          workingHours: JSON.stringify({ start: "09:00", end: "17:00" }),
        },
      });
    }

    return NextResponse.json({ message: "User created successfully", userId: user.id });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

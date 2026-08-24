# System Design Write-up: Healthcare Appointment & Follow-up Manager

## 1. Concurrency & Slot Management
### Double-Booking Prevention & Slot Hold Mechanism
In a concurrent environment, two patients might attempt to book the exact same slot for a doctor simultaneously. To prevent double-booking, the system relies on database-level constraints. In the Prisma schema, a unique compound index is defined on `@@unique([doctorId, date, startTime])`. When a booking request is made, the application attempts an atomic `INSERT` operation. If another transaction has already claimed the slot, the database throws a unique constraint violation error (Prisma code `P2002`), which the API catches and gracefully responds with a 409 Conflict, asking the user to choose another slot. 

If a temporary "Slot Hold" mechanism were fully implemented for longer checkout flows (e.g. paying for an appointment), we would introduce a Redis-based distributed lock or a `status = "PENDING"` record with an `expiresAt` timestamp. Background workers would periodically clean up expired holds. However, for this streamlined MVP, the atomic database insert serves as an effective immediate lock.

### Doctor Leave Conflict Handling
When an admin marks a doctor on leave for a specific date, the API first creates a `Leave` record. In the same transaction block (or sequence of operations), the system queries all `BOOKED` appointments for that doctor on that date. It bulk updates their status to `CANCELLED` and iterates through them to trigger asynchronous email notifications via the email service (and issues delete commands to Google Calendar). This ensures data integrity between leaves and appointments.

## 2. LLM Prompt Quality and Failure Handling
The system uses Google Gemini (`gemini-2.5-flash`) for clinical summaries.
- **Pre-visit Summary:** The prompt explicitly asks the LLM to output a structured response with an urgency level (Low/Medium/High), chief complaint, and 3 suggested questions. The API extracts the urgency by pattern matching.
- **Post-visit Summary:** The prompt instructs the LLM to convert raw clinical notes into a patient-friendly format, complete with medication schedules and follow-up steps.

**Graceful Failures:** Network calls to LLMs can fail or timeout. The API wraps LLM invocations in a `try/catch` block. If the API key is missing or the external service is down, it catches the error and returns a predefined fallback response (e.g., "AI Summary unavailable. Please discuss symptoms directly with the doctor."). This ensures the core functionality—booking and saving notes—never breaks due to an AI failure.

## 3. Database Schema Design
The schema uses a relational model optimized for quick queries and strong referential integrity:
- `User`: Handles authentication and roles (ADMIN, DOCTOR, PATIENT).
- `DoctorProfile`: A 1-to-1 extension of `User` for doctors, storing `specialization`, `slotDuration`, and JSON `workingHours`.
- `Leave`: Tracks unavailable days. Unique constraint on `[doctorId, date]`.
- `Appointment`: Links a patient and a doctor. Tracks `status`, `symptoms`, `aiSummary`, and stores the `googleEventId`. Contains the critical unique constraint `[doctorId, date, startTime]` to guarantee data consistency.
- `Medication`: A 1-to-many relation from Appointment, representing specific prescriptions.

## 4. API Design and Code Structure
The application follows a standard Next.js App Router structure with separation of concerns:
- **Frontend Components:** Reusable Shadcn UI components in `src/components`. Client components handle interactivity (`BookingClient.tsx`, `DoctorFormModal.tsx`).
- **Server Actions & API Routes:** Business logic lives in `src/app/api/...`. Routes are organized by domain and role (`/api/admin/...`, `/api/patient/...`, `/api/doctor/...`).
- **Middleware/Auth:** NextAuth.js secures the APIs and Pages, ensuring only authorized roles can execute specific actions.
- **Services Layer:** Extracted external integrations like `lib/email.ts`, `lib/calendar.ts`, and `lib/prisma.ts` keep the API route handlers clean.

## 5. Notification Reliability & Integrations
### Email Integration
The app uses Nodemailer. For development and testing without credentials, it falls back to `Ethereal`, an SMTP mocking service that captures emails without sending them to real addresses.
To prevent notification failures from crashing the main booking/cancellation thread, email sending is executed asynchronously (`.catch(console.error)`). In a production environment, this would be replaced with a robust background queue (like BullMQ or AWS SQS) that implements automatic retries on failure.

### Google Calendar Integration
The app integrates with Google Calendar via the `googleapis` package. It uses OAuth 2.0 to authenticate. When an appointment is booked, the API inserts an event using the clinic's authorized OAuth client and adds both the doctor and patient as attendees. Google's infrastructure automatically handles sending calendar invites and syncing to their personal devices.
The background worker (`scripts/worker.ts`) is designed to run independently (e.g., via cron) to scan the database for completed appointments and dispatch daily medication reminders, fully decoupling this long-running process from the Next.js serverless request lifecycle.

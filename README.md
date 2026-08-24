<div align="center">

# 🏥 Healthcare Appointment & Follow-up Manager

### Intelligent healthcare scheduling with AI-powered clinical summaries, automated notifications, and seamless calendar integration.

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" alt="Next.js"/>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react" alt="React"/>
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS"/>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Prisma-6-2D3748?style=for-the-badge&logo=prisma&logoColor=white" alt="Prisma"/>
  <img src="https://img.shields.io/badge/SQLite-Database-003B57?style=for-the-badge&logo=sqlite&logoColor=white" alt="SQLite"/>
  <img src="https://img.shields.io/badge/Google-Gemini_AI-4285F4?style=for-the-badge&logo=google&logoColor=white" alt="Gemini"/>
  <img src="https://img.shields.io/badge/NextAuth-Authentication-purple?style=for-the-badge" alt="NextAuth"/>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Nodemailer-Email-22C55E?style=for-the-badge" alt="Nodemailer"/>
  <img src="https://img.shields.io/badge/Google_Calendar-Integration-4285F4?style=for-the-badge&logo=googlecalendar&logoColor=white" alt="Google Calendar"/>
  <img src="https://img.shields.io/badge/shadcn%2Fui-Components-000000?style=for-the-badge" alt="shadcn/ui"/>
</p>

<br/>

<a href="https://github.com/promal7/healthcare_appointment">
  <img src="https://img.shields.io/badge/⭐_Star_this_repository-FFD700?style=for-the-badge&logo=github&logoColor=black" alt="Star Repository"/>
</a>

<a href="https://github.com/promal7">
  <img src="https://img.shields.io/badge/👨‍💻_Developer-Promal_Sharma-181717?style=for-the-badge&logo=github" alt="Developer"/>
</a>

<br/><br/>

> **A full-stack healthcare management platform that connects patients, doctors, and administrators through intelligent appointment scheduling, AI-assisted clinical workflows, automated communication, and calendar synchronization.**

</div>

---

## 🧭 Table of Contents

* [✨ Overview](#-overview)
* [🎯 Problem Statement](#-problem-statement)
* [🚀 Key Features](#-key-features)
* [👥 User Roles](#-user-roles)
* [🤖 AI-Powered Healthcare Workflow](#-ai-powered-healthcare-workflow)
* [🔄 Application Workflow](#-application-workflow)
* [🏗️ System Architecture](#️-system-architecture)
* [🗄️ Database Design](#️-database-design)
* [🛠️ Technology Stack](#️-technology-stack)
* [📁 Project Structure](#-project-structure)
* [⚙️ Getting Started](#️-getting-started)
* [🔐 Environment Variables](#-environment-variables)
* [📅 Google Calendar Integration](#-google-calendar-integration)
* [📧 Notification System](#-notification-system)
* [🧵 Background Worker](#-background-worker)
* [🔌 API Routes](#-api-routes)
* [📸 Screenshots](#-screenshots)
* [🧠 Engineering Highlights](#-engineering-highlights)
* [🛡️ Security Considerations](#️-security-considerations)
* [🚀 Future Enhancements](#-future-enhancements)
* [🤝 Contributing](#-contributing)
* [👨‍💻 Author](#-author)
* [📄 License](#-license)

---

# ✨ Overview

**Healthcare Appointment & Follow-up Manager** is a full-stack healthcare platform designed to simplify the complete appointment lifecycle — from discovering a doctor and booking a time slot to AI-assisted pre-visit analysis, clinical notes, patient-friendly summaries, notifications, and medication follow-up reminders.

The platform provides dedicated experiences for:

| Role              | Responsibilities                                                                     |
| ----------------- | ------------------------------------------------------------------------------------ |
| 👨‍💼 **Admin**   | Manage doctors, specializations, working hours, slot duration and leaves             |
| 🧑‍⚕️ **Doctor**  | View appointments, review AI-generated summaries and submit clinical notes           |
| 🧑‍💻 **Patient** | Search doctors, book appointments, submit symptoms and receive follow-up information |

The application combines standard backend engineering (transactional data integrity, role-based access, background jobs) with AI-assisted clinical summarization to create a more intelligent scheduling workflow.

---

# 🎯 Problem Statement

Most appointment systems stop at:

```text
Doctor Search → Appointment Booking → Appointment Complete
```

This project extends that workflow into a closed loop that carries context from booking through to follow-up:

```text
┌──────────────┐
│    Patient   │
└──────┬───────┘
       │
       ▼
┌─────────────────────┐
│ Search Doctor        │
│ & Available Slots    │
└──────────┬───────────┘
           │
           ▼
┌─────────────────────┐
│ Book Appointment     │
└──────────┬───────────┘
           │
           ▼
┌─────────────────────┐
│ AI Pre-Visit         │
│ Symptom Analysis     │
└──────────┬───────────┘
           │
           ▼
┌─────────────────────┐
│ Doctor Consultation  │
└──────────┬───────────┘
           │
           ▼
┌─────────────────────┐
│ AI Post-Visit        │
│ Patient Summary      │
└──────────┬───────────┘
           │
           ▼
┌─────────────────────┐
│ Medication &         │
│ Follow-up Reminder   │
└─────────────────────┘
```

The goal is to make the process **structured, automated, and resilient to failure in any single integration** (AI, email, or calendar).

---

# 🚀 Key Features

## 🏥 Healthcare Management

* 👨‍⚕️ Doctor profile management
* 🩺 Specialization management
* 🕐 Configurable working hours (JSON per doctor)
* ⏱️ Configurable appointment slot durations
* 🏖️ Doctor leave management with cascading cancellations
* 📅 Appointment scheduling
* 🚫 Database-level double-booking prevention
* 💊 Medication tracking per appointment

---

## 👤 Patient Portal

Patients can:

* 🔎 Search doctors by specialization
* 📅 View available appointment slots
* 📝 Submit pre-visit symptoms
* 📌 Book appointments
* 📧 Receive appointment notifications
* 📅 Have appointments automatically added to Google Calendar
* 💊 Receive medication reminders
* 🧠 Read AI-generated, patient-friendly visit summaries

---

## 🧑‍⚕️ Doctor Portal

Doctors can:

* 📆 View daily appointments
* 👀 Review patient-submitted symptoms
* 🤖 Read AI-generated pre-visit summaries
* 🚨 See flagged urgency levels (Low / Medium / High)
* 📝 Submit clinical notes
* 🧠 Trigger AI generation of a patient-friendly post-visit summary

---

## 👨‍💼 Admin Portal

Administrators can:

* 👨‍⚕️ Manage doctors and their profiles
* 🩺 Manage specializations
* 🕐 Configure working hours and slot duration
* 🏖️ Mark doctors on leave
* 🔄 Automatically cancel and reassign appointments affected by leave
* 📢 Trigger patient notifications for affected bookings

---

# 🤖 AI-Powered Healthcare Workflow

The project integrates **Google Gemini** (`@google/genai`) into two points in the clinical workflow.

### 1️⃣ Pre-Visit AI Summary

```text
Patient Symptoms
       │
       ▼
┌───────────────────┐
│   Google Gemini    │
│   (gemini-2.5-flash)│
└─────────┬──────────┘
          │
          ▼
┌────────────────────────────┐
│ • Urgency Level             │
│ • Chief Complaint           │
│ • Suggested Questions       │
└────────────────────────────┘
          │
          ▼
     Doctor Portal
```

Prompt used:

> "Analyse these symptoms and return: urgency level (Low / Medium / High), chief complaint, and three suggested questions for the doctor. Symptoms: `<symptoms>`"

### 2️⃣ Post-Visit AI Summary

```text
Doctor Clinical Notes
          │
          ▼
     Google Gemini
          │
          ▼
┌──────────────────────────┐
│ Patient-Friendly Summary  │
│                           │
│ • Consultation Summary    │
│ • Medication Schedule     │
│ • Follow-up Steps         │
└──────────────────────────┘
          │
          ▼
      Patient Portal
```

Prompt used:

> "Convert these clinical notes into a patient-friendly summary with medication schedule and follow-up steps: `<notes>`"

**Graceful degradation:** both calls are wrapped in `try/catch`. If `GEMINI_API_KEY` is missing or the request fails, the API returns a static fallback message ("AI summary unavailable — please discuss directly with the doctor") instead of failing the booking or note-submission request.

> ⚠️ **Important:** AI-generated information is an assistance feature and is not a substitute for professional medical judgment.

---

# 🔄 Application Workflow

```mermaid
flowchart TD

    A[👤 Patient] --> B[🔎 Search Doctor]
    B --> C[📅 Select Available Slot]
    C --> D[📝 Submit Symptoms]

    D --> E[🤖 Gemini Pre-Visit Analysis]

    E --> F[📅 Create Appointment]

    F --> G[📧 Email Notification]
    F --> H[📆 Google Calendar Event]

    F --> I[🧑‍⚕️ Doctor Portal]

    I --> J[👀 Review AI Summary]
    J --> K[🩺 Consultation]
    K --> L[📝 Clinical Notes]

    L --> M[🤖 Gemini Post-Visit Summary]

    M --> N[📧 Patient Notification]
    M --> O[💊 Medication Reminder]

    P[👨‍💼 Admin] --> Q[👨‍⚕️ Doctor Management]
    P --> R[🏖️ Leave Management]
    P --> S[⏰ Working Hours]

    R --> T[❌ Affected Appointments]
    T --> N
```

---

# 🏗️ System Architecture

```text
                         ┌──────────────────────┐
                         │       CLIENT          │
                         │   React / Next.js     │
                         └──────────┬────────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │     NEXT.JS APP        │
                         │                        │
                         │   App Router           │
                         │   Server Components    │
                         │   API Routes           │
                         └──────────┬────────────┘
                                    │
              ┌─────────────────────┼─────────────────────┐
              │                     │                     │
              ▼                     ▼                     ▼
      ┌──────────────┐      ┌──────────────┐      ┌──────────────┐
      │  NextAuth    │      │    Prisma    │      │   Gemini AI  │
      │Authentication│      │     ORM      │      │     LLM      │
      └──────────────┘      └──────┬───────┘      └──────────────┘
                                    │
                                    ▼
                             ┌──────────────┐
                             │    SQLite    │
                             │   Database   │
                             └──────────────┘

              ┌─────────────────────┬─────────────────────┐
              │                     │                     │
              ▼                     ▼                     ▼
       ┌──────────────┐      ┌──────────────┐      ┌──────────────┐
       │  Nodemailer  │      │Google Calendar│     │  Background  │
       │    Email     │      │     API       │      │    Worker    │
       └──────────────┘      └──────────────┘      └──────────────┘
```

---

# 🗄️ Database Design

The application uses **Prisma ORM with SQLite** (swappable to PostgreSQL by changing the `datasource` provider).

### Core Entities

```text
┌──────────────┐
│     User      │
│               │
│ id            │
│ role          │
│ credentials   │
└──────┬───────┘
       │
       ├──────────────────────┐
       │                      │
       ▼                      ▼
┌───────────────┐      ┌────────────────┐
│ DoctorProfile │      │   Appointment   │
│               │      │                 │
│ specialization│      │ patient         │
│ working hours │      │ doctor          │
└───────┬───────┘      │ date / time     │
        │              └───────┬────────┘
        ▼                      │
┌───────────────┐              ▼
│     Leave     │      ┌────────────────┐
│               │      │   Medication    │
│ unavailable   │      │                 │
│ dates         │      │ dosage / plan   │
└───────────────┘      └────────────────┘
```

### Main Models

| Model           | Purpose                                                                        |
| --------------- | ------------------------------------------------------------------------------- |
| `User`          | Authentication and role management (`ADMIN`, `DOCTOR`, `PATIENT`)              |
| `DoctorProfile` | 1-to-1 extension of `User`; specialization, slot duration, working hours (JSON) |
| `Leave`         | Doctor unavailable dates — unique on `[doctorId, date]`                        |
| `Appointment`   | Patient-doctor booking — unique on `[doctorId, date, startTime]`               |
| `Medication`    | Medication/dosage info tied to a completed appointment                         |

See [`prisma/schema.prisma`](./prisma/schema.prisma) for full field definitions.

---

# 🛠️ Technology Stack

### Frontend

| Technology      | Purpose                    |
| --------------- | --------------------------- |
| ⚛️ React 19     | UI development               |
| ▲ Next.js 16    | Full-stack React framework   |
| 📘 TypeScript   | Type-safe development        |
| 🎨 Tailwind CSS | Styling                      |
| 🧩 shadcn/ui    | UI components (+ Radix base) |

### Backend

| Technology            | Purpose                  |
| ---------------------- | ------------------------- |
| ▲ Next.js App Router  | Application architecture  |
| 🔌 Next.js API Routes | Backend endpoints         |
| 🔐 NextAuth.js        | Authentication            |
| 🔷 Prisma             | ORM / database access     |
| 🗃️ SQLite            | Development database      |

### AI & Integrations

| Technology              | Purpose                         |
| ------------------------ | -------------------------------- |
| 🤖 Google Gemini        | AI-generated clinical summaries  |
| 📧 Nodemailer           | Email notifications (Ethereal in dev) |
| 📅 Google Calendar API  | Calendar event creation          |
| 🧵 tsx worker            | Background medication reminders  |

---

# 📁 Project Structure

```text
healthcare_appointment/
│
├── 📁 .agents/
│
├── 📁 prisma/
│   └── schema.prisma
│
├── 📁 public/
│
├── 📁 scripts/
│   └── worker.ts
│
├── 📁 src/
│   ├── app/
│   │   ├── admin/
│   │   ├── doctor/
│   │   ├── patient/
│   │   ├── login/
│   │   ├── register/
│   │   └── api/
│   │       ├── admin/doctors/[doctorId]/
│   │       ├── auth/
│   │       ├── doctor/appointments/[appointmentId]/complete/
│   │       └── patient/book/
│   ├── components/
│   ├── hooks/
│   └── lib/            # auth.ts, calendar.ts, email.ts, prisma.ts, utils.ts
│
├── 📄 AGENTS.md
├── 📄 CLAUDE.md
├── 📄 components.json
├── 📄 dev.db
├── 📄 eslint.config.mjs
├── 📄 next.config.ts
├── 📄 package.json
├── 📄 postcss.config.mjs
├── 📄 system-design.md
├── 📄 tsconfig.json
└── 📄 README.md
```

---

# ⚙️ Getting Started

## 📋 Prerequisites

Make sure you have installed:

* **Node.js 20+**
* **npm**
* **Git**

Verify:

```bash
node --version
npm --version
git --version
```

---

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/promal7/healthcare_appointment.git

cd healthcare_appointment
```

---

## 2️⃣ Install Dependencies

```bash
npm install
```

---

## 3️⃣ Configure Environment Variables

Create your environment file:

```bash
cp .env.example .env
```

Then fill in the required credentials — see the [Environment Variables](#-environment-variables) section below.

---

## 4️⃣ Initialize Prisma

```bash
npx prisma db push
```

Generate the Prisma Client:

```bash
npx prisma generate
```

---

## 5️⃣ Start the Development Server

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:3000
```

Other scripts: `npm run build` (production build), `npm run start` (serve the build), `npm run lint` (ESLint).

---

# 🔐 Environment Variables

Create a `.env` file in the project root:

```env
# NextAuth — required
NEXTAUTH_SECRET=your_secret          # openssl rand -base64 32

# Database
DATABASE_URL="file:./dev.db"

# Google Gemini — optional (AI features fall back gracefully without it)
GEMINI_API_KEY=your_gemini_api_key

# Email (SMTP) — optional (falls back to Ethereal dev mock inbox)
SMTP_HOST=your_smtp_host
SMTP_PORT=587
SMTP_USER=your_email
SMTP_PASS=your_password

# Google Calendar — optional (calendar sync is skipped without it)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_REDIRECT_URI=your_oauth_redirect_uri
GOOGLE_REFRESH_TOKEN=your_google_refresh_token
```

> 🔒 Never commit `.env` or production credentials to Git. Use `.env.example` as the checked-in template.

---

# 📅 Google Calendar Integration

The application can automatically create Google Calendar events when appointments are booked.

### Setup

1. Open Google Cloud Console.
2. Create a Google Cloud project.
3. Enable the **Google Calendar API**.
4. Create an OAuth 2.0 Client ID (Web application).
5. Generate a refresh token for the account that will host events (typically the clinic's master account).
6. Add the credentials to `.env`.

Required variables:

```env
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_REDIRECT_URI=
GOOGLE_REFRESH_TOKEN=
```

### Booking Flow

```text
Appointment Booking
        │
        ▼
Backend Validation
        │
        ▼
Create Database Record
        │
        ▼
Google Calendar API
        │
        ▼
Create Calendar Event
        │
        ▼
Doctor + Patient
```

---

# 📧 Notification System

Email notifications are handled through **Nodemailer**, with an **Ethereal** mock inbox as the development fallback when SMTP credentials aren't set.

Notifications are triggered for:

* 📅 Appointment booking
* ❌ Appointment cancellation
* 🏖️ Doctor leave affecting existing appointments
* 💊 Medication reminders

Sends are fire-and-forget (`.catch(console.error)`) so a failed send never blocks the booking or cancellation request.

---

# 🧵 Background Worker

The project includes a standalone worker responsible for medication reminders, decoupled from the Next.js request lifecycle.

Start it with:

```bash
npx tsx scripts/worker.ts
```

The worker:

```text
Database
   │
   ▼
Find Recently Completed Appointments
   │
   ▼
Read Medication / Follow-up Information
   │
   ▼
Generate Reminder
   │
   ▼
Nodemailer
   │
   ▼
📧 Patient Email
```

In production, schedule this via cron or a serverless scheduled function.

---

# 🔌 API Routes

### 🔐 Authentication

```http
POST /api/auth/register
* /api/auth/[...nextauth]
```

Registers a new user, and handles NextAuth session/credentials.

---

### 👨‍💼 Doctor Administration

```http
PUT /api/admin/doctors/:doctorId
```

Updates doctor profile information.

```http
POST /api/admin/doctors/:doctorId/leaves
```

Marks a doctor as unavailable, cascades cancellation to affected appointments, and notifies patients.

---

### 👤 Patient

```http
POST /api/patient/book
```

Books an appointment and triggers the associated AI, email, and calendar workflows.

---

### 🧑‍⚕️ Doctor

```http
POST /api/doctor/appointments/:appointmentId/complete
```

Completes an appointment, stores clinical notes, and triggers the post-visit AI workflow.

---

# 📸 Screenshots

> Replace the placeholders below with screenshots from your running application.

## 🏠 Landing Page

<p align="center">
  <img src="docs/screenshots/home.png" width="900" alt="Healthcare Appointment Manager Home Page"/>
</p>

---

## 👤 Patient Dashboard

<p align="center">
  <img src="docs/screenshots/patient-dashboard.png" width="900" alt="Patient Dashboard"/>
</p>

---

## 🧑‍⚕️ Doctor Dashboard

<p align="center">
  <img src="docs/screenshots/doctor-dashboard.png" width="900" alt="Doctor Dashboard"/>
</p>

---

## 👨‍💼 Admin Dashboard

<p align="center">
  <img src="docs/screenshots/admin-dashboard.png" width="900" alt="Admin Dashboard"/>
</p>

---

## 🤖 AI Summary

<p align="center">
  <img src="docs/screenshots/ai-summary.png" width="900" alt="AI Generated Medical Summary"/>
</p>

---

# 🧠 Engineering Highlights

### 🔒 Double-Booking Prevention

Appointment conflicts are handled at the database constraint level, not just in the UI.

```text
Request A ─────┐
               │
               ▼
          Database
               ▲
               │
Request B ─────┘

  Unique Index [doctorId, date, startTime]
               ↓
        Atomic Insert
               ↓
   Conflict → Prisma P2002 → 409 Response
```

---

### 🤖 AI-Assisted Workflow

Gemini is embedded directly in the appointment lifecycle rather than bolted on as a separate chatbot.

```text
Patient Input
     ↓
AI Analysis
     ↓
Doctor Context
     ↓
Clinical Notes
     ↓
AI Transformation
     ↓
Patient-Friendly Output
```

---

### 🔄 Event-Driven Integrations

A single appointment action fans out to multiple downstream side effects:

```text
                    ┌──► 📧 Email
                    │
Appointment ────────┼──► 📅 Calendar
                    │
                    └──► 🤖 AI Processing
```

---

### 🧵 Asynchronous Background Processing

Medication reminders run through a standalone worker process (`scripts/worker.ts`) instead of coupling them to the web request lifecycle — keeping long-running jobs outside the request-response path.

---

# 🛡️ Security Considerations

The application should be deployed with appropriate production security controls, including:

* 🔐 Strong, rotated `NEXTAUTH_SECRET`
* 🔑 Secrets managed outside version control
* 🚫 No credentials committed to Git
* 🛡️ Server-side authorization checks on every role-restricted route
* 🧾 Input validation on all API routes
* 🔒 HTTPS in production
* 🗄️ Proper database access controls (and a migration off SQLite for concurrent production use)
* 🤖 Careful handling of sensitive AI input (symptoms, clinical notes)
* 📧 Secure SMTP credentials

> Healthcare applications process sensitive information. A production deployment should additionally implement appropriate privacy, compliance, audit logging, access-control, encryption, and data-retention requirements for the jurisdiction it operates in (e.g. HIPAA in the US).

---

# 🚀 Future Enhancements

Potential improvements include:

* [ ] 📱 Mobile application
* [ ] 🔔 Push notifications
* [ ] 💬 Doctor-patient messaging
* [ ] 📊 Admin analytics dashboard
* [ ] 🗄️ PostgreSQL production database
* [ ] ☁️ Cloud deployment
* [ ] 🧪 Automated integration tests
* [ ] 🔍 Advanced doctor search and filtering
* [ ] 📋 Electronic medical records
* [ ] 📄 PDF medical reports
* [ ] 💳 Online payment integration
* [ ] 📹 Telemedicine / video consultation
* [ ] 🧾 Audit logging
* [ ] 🔐 More granular RBAC

---

# 🤝 Contributing

Contributions are welcome.

### Fork the repository

```bash
git clone https://github.com/promal7/healthcare_appointment.git
```

### Create a feature branch

```bash
git checkout -b feature/your-feature
```

### Commit changes

```bash
git add .
git commit -m "feat: add your feature"
```

### Push the branch

```bash
git push origin feature/your-feature
```

Then open a Pull Request.

---

# 👨‍💻 Author

<div align="center">

## Promal Sharma



<a href="https://github.com/promal7">
  <img src="https://img.shields.io/badge/GitHub-promal7-181717?style=for-the-badge&logo=github" alt="GitHub"/>
</a>

<br/><br/>

<a href="https://github.com/promal7/healthcare_appointment">
  <img src="https://img.shields.io/badge/View_Project-Healthcare_Appointment_Manager-0A66C2?style=for-the-badge&logo=github" alt="View Project"/>
</a>

</div>

---

# 📄 License

This project is intended for educational, portfolio, and demonstration purposes.

If you intend to deploy this system for real-world healthcare use, review the applicable licensing, privacy, security, and regulatory requirements first (e.g. HIPAA, GDPR).

---

<div align="center">

### 🏥 Healthcare Technology • 🤖 Artificial Intelligence • 📅 Smart Scheduling

**Built with ❤️ using Next.js, TypeScript, Prisma & Gemini**

<br/>

⭐ **If you found this project interesting, consider giving the repository a star!**

</div>

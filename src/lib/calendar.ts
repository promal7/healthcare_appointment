import { google } from "googleapis";

// Assuming we use a service account or a system-wide OAuth token
// Since the prompt asks for "Google Calendar API with OAuth 2.0",
// we will instantiate the oauth2Client. To work in production, 
// the server needs valid GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REFRESH_TOKEN.

const oauth2Client = new google.auth.OAuth2(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  process.env.GOOGLE_REDIRECT_URI
);

// If we have a system refresh token (e.g. clinic's main calendar):
if (process.env.GOOGLE_REFRESH_TOKEN) {
  oauth2Client.setCredentials({
    refresh_token: process.env.GOOGLE_REFRESH_TOKEN,
  });
}

const calendar = google.calendar({ version: "v3", auth: oauth2Client });

export async function createEvent(appointment: any, doctorEmail: string, patientEmail: string) {
  if (!process.env.GOOGLE_REFRESH_TOKEN) {
    console.warn("No GOOGLE_REFRESH_TOKEN, skipping calendar event creation.");
    return null;
  }
  try {
    const startTime = new Date(appointment.date);
    const [startH, startM] = appointment.startTime.split(':');
    startTime.setHours(parseInt(startH), parseInt(startM));

    const endTime = new Date(appointment.date);
    const [endH, endM] = appointment.endTime.split(':');
    endTime.setHours(parseInt(endH), parseInt(endM));

    const event = {
      summary: `Appointment: Dr. ${appointment.doctor?.name || 'Doctor'} / ${appointment.patient?.name || 'Patient'}`,
      description: `Symptoms: ${appointment.symptoms}\n\nPlease join on time.`,
      start: {
        dateTime: startTime.toISOString(),
        timeZone: "UTC", // In real app, use clinic timeZone
      },
      end: {
        dateTime: endTime.toISOString(),
        timeZone: "UTC",
      },
      attendees: [
        { email: doctorEmail },
        { email: patientEmail },
      ],
      reminders: {
        useDefault: true,
      },
    };

    const res = await calendar.events.insert({
      calendarId: "primary",
      requestBody: event,
      sendUpdates: "all",
    });

    return res.data.id;
  } catch (error) {
    console.error("Error creating Google Calendar event:", error);
    return null;
  }
}

export async function deleteEvent(eventId: string) {
  if (!process.env.GOOGLE_REFRESH_TOKEN || !eventId) return;
  try {
    await calendar.events.delete({
      calendarId: "primary",
      eventId,
      sendUpdates: "all",
    });
  } catch (error) {
    console.error("Error deleting Google Calendar event:", error);
  }
}

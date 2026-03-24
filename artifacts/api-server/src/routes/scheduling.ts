import { Router, type IRouter } from "express";
import { db, slotsTable, bookingsTable } from "@workspace/db";
import { eq, and, gte, lt, asc } from "drizzle-orm";
import { BookSlotBody, GetSlotsQueryParams } from "@workspace/api-zod";
import { getUncachableGmailClient } from "../gmail-client";

const router: IRouter = Router();

function createIcsContent(
  startTime: Date,
  endTime: Date,
  attendeeEmail: string,
  attendeePhone: string,
  need: string,
  bookingId: number
): string {
  const formatDate = (d: Date) =>
    d.toISOString().replace(/[-:]/g, "").replace(".000Z", "Z");

  const now = new Date();
  const uid = `booking-${bookingId}@pomgrenate.com`;
  const summary = "Discovery Call with Bilel Bouraoui — Pomegranate";
  const description = `AI Strategy Discovery Call\\n\\nAttendee: ${attendeeEmail}\\nPhone: ${attendeePhone}\\n\\nBrief about their need:\\n${need}\\n\\nThis is a 25-minute discovery call to explore if Pomegranate is the right fit for your AI strategy needs.`;
  const location = "Video call — link will be shared via email";

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Pomegranate//AI Strategy//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:REQUEST",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${formatDate(now)}`,
    `DTSTART:${formatDate(startTime)}`,
    `DTEND:${formatDate(endTime)}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    `ORGANIZER;CN=Bilel Bouraoui:mailto:bilel.buraway@gmail.com`,
    `ATTENDEE;CN=${attendeeEmail};ROLE=REQ-PARTICIPANT;RSVP=TRUE:mailto:${attendeeEmail}`,
    `ATTENDEE;CN=Bilel Bouraoui;ROLE=REQ-PARTICIPANT;RSVP=FALSE:mailto:bilel.buraway@gmail.com`,
    "STATUS:CONFIRMED",
    "SEQUENCE:0",
    "BEGIN:VALARM",
    "TRIGGER:-PT30M",
    "ACTION:DISPLAY",
    "DESCRIPTION:Reminder: Discovery call with Bilel Bouraoui in 30 minutes",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

function formatLocal(d: Date) {
  return d.toLocaleString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Los_Angeles",
    timeZoneName: "short",
  });
}

function buildMimeEmail(opts: {
  from: string;
  to: string[];
  subject: string;
  html: string;
  icsContent: string;
}): string {
  const boundary = `boundary_${Date.now().toString(36)}`;
  const icsBoundary = `ics_${Date.now().toString(36)}`;
  const lines: string[] = [
    `From: ${opts.from}`,
    `To: ${opts.to.join(", ")}`,
    `Subject: ${opts.subject}`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/mixed; boundary="${boundary}"`,
    "",
    `--${boundary}`,
    `Content-Type: multipart/alternative; boundary="${icsBoundary}"`,
    "",
    `--${icsBoundary}`,
    "Content-Type: text/html; charset=utf-8",
    "Content-Transfer-Encoding: quoted-printable",
    "",
    opts.html,
    "",
    `--${icsBoundary}`,
    'Content-Type: text/calendar; charset=utf-8; method=REQUEST; name="invite.ics"',
    "Content-Transfer-Encoding: base64",
    "",
    Buffer.from(opts.icsContent, "utf-8").toString("base64"),
    "",
    `--${icsBoundary}--`,
    "",
    `--${boundary}`,
    'Content-Type: application/octet-stream; name="discovery-call.ics"',
    "Content-Transfer-Encoding: base64",
    'Content-Disposition: attachment; filename="discovery-call.ics"',
    "",
    Buffer.from(opts.icsContent, "utf-8").toString("base64"),
    "",
    `--${boundary}--`,
  ];
  return lines.join("\r\n");
}

async function sendCalendarInvite(
  attendeeEmail: string,
  attendeePhone: string,
  need: string,
  startTime: Date,
  endTime: Date,
  bookingId: number
) {
  const gmail = await getUncachableGmailClient();

  const icsContent = createIcsContent(
    startTime,
    endTime,
    attendeeEmail,
    attendeePhone,
    need,
    bookingId
  );

  const htmlBody = `
    <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; background: #0C0608; color: #D4BFC2; padding: 40px;">
      <div style="border-left: 3px solid #C0143C; padding-left: 20px; margin-bottom: 30px;">
        <h1 style="color: #F8F0EE; font-size: 24px; margin: 0 0 8px;">Discovery Call Confirmed</h1>
        <p style="color: #9A7A80; margin: 0; font-size: 13px; font-family: monospace; letter-spacing: 2px; text-transform: uppercase;">Pomegranate · AI Strategy</p>
      </div>
      <p style="font-size: 15px; line-height: 1.7; margin-bottom: 24px;">
        Your 25-minute discovery call with Bilel Bouraoui has been confirmed.
      </p>
      <div style="background: #130A0C; border: 1px solid #2A1A1D; padding: 24px; margin-bottom: 24px;">
        <p style="margin: 0 0 8px; font-family: monospace; font-size: 10px; letter-spacing: 3px; text-transform: uppercase; color: #C0143C;">Date &amp; Time</p>
        <p style="margin: 0; color: #F8F0EE; font-size: 16px;">${formatLocal(startTime)}</p>
      </div>
      <div style="background: #130A0C; border: 1px solid #2A1A1D; padding: 24px; margin-bottom: 24px;">
        <p style="margin: 0 0 8px; font-family: monospace; font-size: 10px; letter-spacing: 3px; text-transform: uppercase; color: #C0143C;">Your Topic</p>
        <p style="margin: 0; color: #D4BFC2; font-size: 14px; line-height: 1.6;">${need}</p>
      </div>
      <p style="font-size: 13px; color: #6B4A50; line-height: 1.6;">
        A calendar invite has been attached to this email. The video call link will be shared separately.
        If you need to reschedule, reply to this email.
      </p>
      <div style="margin-top: 40px; padding-top: 24px; border-top: 1px solid #2A1A1D;">
        <p style="margin: 0; font-family: monospace; font-size: 10px; letter-spacing: 2px; color: #3A2428; text-transform: uppercase;">Pomegranate · AI Strategy</p>
      </div>
    </div>
  `;

  const rawEmail = buildMimeEmail({
    from: '"Pomegranate Booking" <bilel.buraway@gmail.com>',
    to: [attendeeEmail, "bilel.buraway@gmail.com"],
    subject: `Discovery Call Confirmed — ${formatLocal(startTime)}`,
    html: htmlBody,
    icsContent,
  });

  const encoded = Buffer.from(rawEmail)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

  await gmail.users.messages.send({
    userId: "me",
    requestBody: { raw: encoded },
  });
}

router.get("/slots", async (req, res) => {
  try {
    const parsed = GetSlotsQueryParams.safeParse(req.query);
    const monthStr = parsed.success ? parsed.data.month : undefined;

    let startDate: Date;
    let endDate: Date;

    if (monthStr) {
      const [year, month] = monthStr.split("-").map(Number);
      startDate = new Date(year, month - 1, 1);
      endDate = new Date(year, month, 1);
    } else {
      startDate = new Date();
      endDate = new Date();
      endDate.setMonth(endDate.getMonth() + 3);
    }

    const slots = await db
      .select()
      .from(slotsTable)
      .where(
        and(gte(slotsTable.startTime, startDate), lt(slotsTable.startTime, endDate))
      )
      .orderBy(asc(slotsTable.startTime));

    res.json({
      slots: slots.map((s) => ({
        id: String(s.id),
        startTime: s.startTime.toISOString(),
        endTime: s.endTime.toISOString(),
        available: s.available,
      })),
    });
  } catch (err) {
    req.log.error({ err }, "Error fetching slots");
    res.status(500).json({ error: "Failed to fetch slots" });
  }
});

router.post("/book", async (req, res) => {
  const parsed = BookSlotBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  const { slotId, email, phone, need } = parsed.data;

  try {
    const slotIdNum = parseInt(slotId, 10);
    if (isNaN(slotIdNum)) {
      res.status(400).json({ error: "Invalid slot ID" });
      return;
    }

    const [slot] = await db
      .select()
      .from(slotsTable)
      .where(eq(slotsTable.id, slotIdNum))
      .limit(1);

    if (!slot) {
      res.status(404).json({ error: "Slot not found" });
      return;
    }

    if (!slot.available) {
      res.status(409).json({ error: "This slot is no longer available" });
      return;
    }

    await db
      .update(slotsTable)
      .set({ available: false })
      .where(eq(slotsTable.id, slotIdNum));

    const [booking] = await db
      .insert(bookingsTable)
      .values({ slotId: slotIdNum, email, phone, need })
      .returning();

    try {
      await sendCalendarInvite(
        email,
        phone,
        need,
        slot.startTime,
        slot.endTime,
        booking.id
      );
    } catch (emailErr) {
      req.log.error({ emailErr }, "Failed to send calendar invite — booking still confirmed");
    }

    res.json({
      success: true,
      bookingId: String(booking.id),
      message: "Your discovery call is confirmed. Check your email for the calendar invite.",
    });
  } catch (err) {
    req.log.error({ err }, "Error booking slot");
    res.status(500).json({ error: "Failed to book slot" });
  }
});

export default router;

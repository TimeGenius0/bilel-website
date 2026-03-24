import { db, slotsTable } from "@workspace/db";
import { count } from "drizzle-orm";

async function seedSlots() {
  const [{ value: existing }] = await db.select({ value: count() }).from(slotsTable);
  if (Number(existing) > 0) {
    console.log(`Slots already seeded (${existing} existing). Skipping.`);
    process.exit(0);
  }

  const startDate = new Date("2024-01-01T00:00:00Z");
  const endDate = new Date("2028-12-31T23:59:59Z");

  const slots: { startTime: Date; endTime: Date; available: boolean }[] = [];

  const current = new Date(startDate);
  current.setHours(0, 0, 0, 0);

  function randomTimesBetween7and11PT(date: Date): { start: Date; end: Date }[] {
    const ptOffsetMs = 8 * 60 * 60 * 1000;

    const earliest = 7 * 60;
    const latest = 11 * 60;
    const durationMins = 25;
    const numSlots = Math.floor(Math.random() * 2) + 2;

    const used: Set<number> = new Set();
    const times: number[] = [];

    for (let attempt = 0; attempt < 50 && times.length < numSlots; attempt++) {
      const startMins = Math.floor(Math.random() * ((latest - earliest - durationMins) / 5)) * 5 + earliest;
      const key = Math.floor(startMins / 30);
      if (!used.has(key)) {
        used.add(key);
        times.push(startMins);
      }
    }

    times.sort((a, b) => a - b);

    return times.map((startMins) => {
      const startUtcMs =
        Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) +
        (startMins * 60 * 1000) +
        ptOffsetMs;
      const endUtcMs = startUtcMs + durationMins * 60 * 1000;
      return {
        start: new Date(startUtcMs),
        end: new Date(endUtcMs),
      };
    });
  }

  while (current <= endDate) {
    const dayOfWeek = current.getDay();
    const isTuesdayOrThursday = dayOfWeek === 2 || dayOfWeek === 4;

    if (isTuesdayOrThursday) {
      const times = randomTimesBetween7and11PT(current);
      for (const t of times) {
        slots.push({
          startTime: t.start,
          endTime: t.end,
          available: true,
        });
      }
    }

    current.setDate(current.getDate() + 1);
  }

  console.log(`Seeding ${slots.length} slots...`);

  const batchSize = 100;
  for (let i = 0; i < slots.length; i += batchSize) {
    await db.insert(slotsTable).values(slots.slice(i, i + batchSize));
  }

  console.log(`Done! Seeded ${slots.length} availability slots.`);
  process.exit(0);
}

seedSlots().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});

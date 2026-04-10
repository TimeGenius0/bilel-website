import { db, slotsTable } from "@workspace/db";

async function seedSlots() {
  const startDate = new Date();
  const endDate = new Date();
  endDate.setMonth(endDate.getMonth() + 3);

  const slots: { startTime: Date; endTime: Date; available: boolean }[] = [];

  const current = new Date(startDate);
  current.setHours(0, 0, 0, 0);

  const ptOffsetMs = 8 * 60 * 60 * 1000;
  const earliest = 9 * 60;  // 9am PT
  const latest = 17 * 60;   // 5pm PT
  const durationMins = 25;

  while (current <= endDate) {
    const numSlots = Math.floor(Math.random() * 3); // 0, 1, or 2

    if (numSlots > 0) {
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

      for (const startMins of times) {
        const startUtcMs =
          Date.UTC(current.getFullYear(), current.getMonth(), current.getDate()) +
          startMins * 60 * 1000 +
          ptOffsetMs;
        slots.push({
          startTime: new Date(startUtcMs),
          endTime: new Date(startUtcMs + durationMins * 60 * 1000),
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

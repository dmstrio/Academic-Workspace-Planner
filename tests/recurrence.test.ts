import { describe, it, expect } from 'vitest';

interface Schedule {
  id: string;
  weekday: number; // 0=Sunday, 1=Monday..6=Saturday
  startLocal: string;
  endLocal: string;
}

interface Exception {
  scheduleId: string;
  occurrenceDate: string; // "YYYY-MM-DD"
  kind: 'CANCELLED' | 'RESCHEDULED' | 'ONLINE';
}

function getOccurrencesForDate(
  dateStr: string,
  schedules: Schedule[],
  exceptions: Exception[]
) {
  const d = new Date(`${dateStr}T12:00:00Z`);
  const dayOfWeek = d.getUTCDay();

  return schedules
    .filter((s) => s.weekday === dayOfWeek)
    .map((s) => {
      const exc = exceptions.find(
        (e) => e.scheduleId === s.id && e.occurrenceDate === dateStr
      );
      return {
        scheduleId: s.id,
        date: dateStr,
        start: s.startLocal,
        end: s.endLocal,
        status: exc ? exc.kind : 'NORMAL',
      };
    });
}

describe("Aulia's academy — Academic Recurrence & Exception Engine", () => {
  const testSchedules: Schedule[] = [
    { id: 's1', weekday: 5, startLocal: '08:00', endLocal: '09:40' }, // Friday
    { id: 's2', weekday: 1, startLocal: '10:00', endLocal: '11:40' }, // Monday
  ];

  it('calculates regular recurring classes on corresponding weekday', () => {
    // 2026-10-23 is Friday
    const occurrences = getOccurrencesForDate('2026-10-23', testSchedules, []);
    expect(occurrences.length).toBe(1);
    expect(occurrences[0].scheduleId).toBe('s1');
    expect(occurrences[0].status).toBe('NORMAL');
  });

  it('correctly applies CANCELLED class exception overlay', () => {
    const exceptions: Exception[] = [
      { scheduleId: 's1', occurrenceDate: '2026-10-23', kind: 'CANCELLED' },
    ];
    const occurrences = getOccurrencesForDate('2026-10-23', testSchedules, exceptions);
    expect(occurrences.length).toBe(1);
    expect(occurrences[0].status).toBe('CANCELLED');
  });

  it('returns no classes on days without schedule', () => {
    // 2026-10-24 is Saturday
    const occurrences = getOccurrencesForDate('2026-10-24', testSchedules, []);
    expect(occurrences.length).toBe(0);
  });
});


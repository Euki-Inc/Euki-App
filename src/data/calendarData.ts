import type {
  BarrierAndDailyMethodCounts,
  BleedingProductCounts,
  BodySymptomCounts,
  CalendarDay,
  ContraceptionSection,
  EmotionCounts,
  SexualActivityOtherCounts,
  SexualActivitySection,
  TestsSection,
} from '@/src/types/calendarItemTypes';
import {
  BARRIER_AND_DAILY_METHOD_KEYS,
  BLEEDING_PRODUCT_KEYS,
  BODY_SYMPTOM_KEYS,
  EMOTION_KEYS,
  SEXUAL_ACTIVITY_OTHER_KEYS,
} from '@/src/types/calendarItemTypes';

/** 3 weeks from today, inclusive 5-day predicted period window */
const PREDICTED_BLEEDING_START_DAYS_FROM_TODAY = 21;
const PREDICTED_BLEEDING_DAY_COUNT = 5;

function allFalse<K extends string>(keys: readonly K[]): Record<K, boolean> {
  return Object.fromEntries(keys.map((k) => [k, false])) as Record<K, boolean>;
}

function allZero<K extends string>(keys: readonly K[]): Record<K, number> {
  return Object.fromEntries(keys.map((k) => [k, 0])) as Record<K, number>;
}

/** Negative = past, 0 = today, positive = future */
function isoDateFromToday(daysFromToday: number): string {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + daysFromToday);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function buildPredictedBleedingDateSet(): Set<string> {
  return new Set(
    Array.from({ length: PREDICTED_BLEEDING_DAY_COUNT }, (_, i) =>
      isoDateFromToday(PREDICTED_BLEEDING_START_DAYS_FROM_TODAY + i),
    ),
  );
}

const predictedBleedingDates = buildPredictedBleedingDateSet();

function bleedingProducts(partial: Partial<BleedingProductCounts>): BleedingProductCounts {
  return { ...allZero(BLEEDING_PRODUCT_KEYS), ...partial };
}

function barrierDaily(partial: Partial<BarrierAndDailyMethodCounts>): BarrierAndDailyMethodCounts {
  return { ...allFalse(BARRIER_AND_DAILY_METHOD_KEYS), ...partial };
}

function emotions(partial: Partial<EmotionCounts>): EmotionCounts {
  return { ...allFalse(EMOTION_KEYS), ...partial };
}

function bodySymptoms(partial: Partial<BodySymptomCounts>): BodySymptomCounts {
  return { ...allFalse(BODY_SYMPTOM_KEYS), ...partial };
}

function sexualOther(partial: Partial<SexualActivityOtherCounts>): SexualActivityOtherCounts {
  return { ...allZero(SEXUAL_ACTIVITY_OTHER_KEYS), ...partial };
}

const bleedingSizes = ['none', 'spotting', 'light', 'medium', 'heavy'] as const;

function makeContraception(i: number): ContraceptionSection {
  const pills: ContraceptionSection['pill'][] = ['taken', 'not taken', 'double', 'taken', 'taken'];
  const iuds: ContraceptionSection['iud'][] = ['new', 'checked', 'removed', 'checked', 'new'];
  return {
    pill: pills[i % pills.length],
    dailyOther: barrierDaily({
      condom: i % 2 === 0,
      sponge: i % 3 === 0,
      emergencyContraception: i === 4,
    }),
    iud: iuds[i % iuds.length],
    implant: i % 4 === 0 ? 'new' : 'removed',
    patch: i % 2 === 0 ? 'new' : 'removed',
    ring: i % 3 === 0 ? 'new' : 'removed',
    shot: i === 2 || i === 7,
    includeCycleSummary: i % 2 === 0,
  };
}

function makeSexualActivity(i: number): SexualActivitySection {
  return {
    other: sexualOther({
      masturbation: i % 2 === 0 ? 1 : 0,
      oralSex: i % 3 === 0 ? 1 : 0,
      orgasm: i % 4 === 0 ? 2 : 0,
      sexToys: i === 5 ? 1 : 0,
      analSex: i === 6 ? 1 : 0,
      penetrativeSex: i % 5 === 0 ? 1 : 0,
    }),
    pregnancyProtection: {
      protected: i % 2,
      unprotected: (i + 1) % 3,
    },
    stiProtection: {
      protected: (i + 2) % 2,
      unprotected: i % 4,
    },
  };
}

function makeTests(i: number): TestsSection {
  return {
    ovulation: i % 3 === 0 ? 'positive' : i % 3 === 1 ? 'negative' : undefined,
    pregnancy: i === 8 ? 'positive' : 'negative',
    sti: i % 5 === 0 ? 'positive' : 'negative',
  };
}

function makePredictedBleedingStub(daysFromToday: number): CalendarDay {
  const date = isoDateFromToday(daysFromToday);
  return {
    date,
    note: null,
    isBleeding: false,
    isPredictedBleedingDay: true,
  };
}

/** Today through 10 days ago, plus future predicted-period stubs */
function makeCalendarDay(daysFromToday: number): CalendarDay {
  const date = isoDateFromToday(daysFromToday);
  const isToday = daysFromToday === 0;
  const i = -daysFromToday;
  const bleedingSize = bleedingSizes[i % bleedingSizes.length];
  const includeBleeding = !isToday && i % 6 !== 5;
  const bloodClots = includeBleeding ? (i % 2 === 0 ? 'small' : 'large') : undefined;
  const isPredictedBleedingDay = !isToday && predictedBleedingDates.has(date);

  if (i === 3 || i === 7) {
    return {
      date,
      note: null,
      isBleeding: false,
      isPredictedBleedingDay,
    };
  }

  return {
    date,
    note: i % 4 === 0 ? `Test note for ${date}` : null,
    isBleeding:
      !isToday &&
      ((includeBleeding && bleedingSize !== 'none') || bloodClots !== undefined),
    isPredictedBleedingDay,
    ...(includeBleeding
      ? {
          bleeding: {
            size: bleedingSize,
            bloodClots,
            productsUsed: bleedingProducts({
              'Info-Menstruation-Accordions-Products_Tampon': i % 2 === 0 ? 2 : 0,
              'Info-Menstruation-Accordions-Products_Liner': i % 3 === 0 ? 1 : 0,
              menstrualCup: i === 1 ? 1 : 0,
            }),
          },
        }
      : {}),
    ...(i % 7 !== 4
      ? {
          emotions: emotions({
            calm: i % 2 === 1,
            happy: i % 3 === 0,
            stressed: i === 4,
            energetic: i > 6,
            horny: i === 3,
          }),
        }
      : {}),
    ...(i % 5 !== 2
      ? {
          body: bodySymptoms({
            cramps: i % 2 === 0,
            bloating: i % 4 === 0,
            headache: i === 5,
            ovulation: i === 7,
            fatigue: i > 8,
          }),
        }
      : {}),
    ...(i % 5 === 0
      ? {
          appointments: [
            {
              title: 'Clinic follow-up',
              location: '123 Health St',
              date: `${date}T15:00:00.000Z`,
              id: `appt-${i}`,
              alertOption: 1,
            },
          ],
        }
      : {}),
    ...(i % 8 !== 6 ? { sexualActivity: makeSexualActivity(i) } : {}),
    ...(i % 9 !== 7 ? { contraception: makeContraception(i) } : {}),
    ...(i % 10 !== 9 ? { tests: makeTests(i) } : {}),
  };
}

const recentDays = Array.from({ length: 11 }, (_, idx) => makeCalendarDay(-idx));

const predictedBleedingFutureDays = Array.from(
  { length: PREDICTED_BLEEDING_DAY_COUNT },
  (_, i) => makePredictedBleedingStub(PREDICTED_BLEEDING_START_DAYS_FROM_TODAY + i),
);

export const CalendarData: CalendarDay[] = [...recentDays, ...predictedBleedingFutureDays].sort(
  (a, b) => a.date.localeCompare(b.date),
);

/**
 * Helpers for decoding iOS Core Data binary blobs from ZEUKCALENDARITEM and
 * for converting Android CalendarItem positional arrays into typed CalendarDay
 * section objects. Imported exclusively by the legacy migration in
 * findNativeDataFiles.ts — not used by any production UI path.
 */

import type {
  Appointment,
  BarrierAndDailyMethodCounts,
  BleedingProductCounts,
  BleedingProductKey,
  BleedingSize,
  BloodClotCounts,
  BodySymptomCounts,
  BodySymptomKey,
  ContraceptionPatchStatus,
  EmotionCounts,
  EmotionKey,
  IUDStatus,
  PillStatus,
  SexualActivityOtherCounts,
  TestResult,
} from '@/src/types/calendarItemTypes';
import {
  BARRIER_AND_DAILY_METHOD_KEYS,
  BLEEDING_PRODUCT_KEYS,
  BODY_SYMPTOM_KEYS,
  EMOTION_KEYS,
  SEXUAL_ACTIVITY_OTHER_KEYS,
} from '@/src/types/calendarItemTypes';

/** Bool-only body keys used when building legacy BodySymptomCounts
 * (basalTemperature / fever are numeric in the Expo model). */
const BODY_BOOL_KEYS = BODY_SYMPTOM_KEYS.filter(
  (k): k is Exclude<(typeof BODY_SYMPTOM_KEYS)[number], 'basalTemperature' | 'fever'> =>
    k !== 'basalTemperature' && k !== 'fever',
);

// ── Core Data epoch offset (seconds from 2001-01-01 to 1970-01-01) ──────────

const CORE_DATA_EPOCH_OFFSET = 978307200;

export const coreDataDateToIso = (zdate: number): string => {
  const ms = (zdate + CORE_DATA_EPOCH_OFFSET) * 1000;
  const d = new Date(ms);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

// ── Bleeding size labels ──────────────────────────────────────────────────────

const IOS_BLEEDING_LABEL: Record<string, BleedingSize> = {
  '-1': 'none',
  '0': 'spotting',
  '1': 'light',
  '2': 'medium',
  '3': 'heavy',
};

export const iosBleedingSize = (v: unknown): BleedingSize =>
  IOS_BLEEDING_LABEL[String(v)] ?? 'none';

const ANDROID_BLEEDING_LABEL: Record<string, BleedingSize> = {
  '0': 'spotting',
  '1': 'light',
  '2': 'medium',
  '3': 'heavy',
};

export const androidBleedingSize = (v: unknown): BleedingSize =>
  ANDROID_BLEEDING_LABEL[String(v)] ?? 'none';

// ── Pill / patch / ring / implant / IUD / test labels ────────────────────────

// Empirically verified: iOS Core Data stores 0 = taken, 1 = missed/not taken, 2 = double.
// -1 or NULL = not set (same sentinel as IUD / patch / ring / implant).
const IOS_PILL_LABEL: Record<string, PillStatus> = {
  '0': 'taken',
  '1': 'not taken',
  '2': 'double',
};

export const iosPillStatus = (v: unknown): PillStatus | undefined => {
  if (v == null || String(v) === '-1') return undefined;
  return IOS_PILL_LABEL[String(v)];
};
// Empirically verified: iOS Core Data stores 0 = positive, 1 = negative.
// This is the INVERSE of the original Calendar.tsx prototype assumption.
const IOS_TEST_LABEL: Record<string, TestResult | undefined> = {
  '-1': undefined,
  '0': 'positive',
  '1': 'negative',
};

export const iosTestResult = (v: unknown): TestResult | undefined =>
  IOS_TEST_LABEL[String(v)];

// iOS ZCONTRACEPTIONIUD: -1 = not set, 0 = new, 1 = checked, 2 = removed
const IOS_IUD_LABEL: Record<string, IUDStatus> = {
  '0': 'new',
  '1': 'checked',
  '2': 'removed',
};

export const iosIudStatus = (v: unknown): IUDStatus | undefined => {
  if (v == null || String(v) === '-1') return undefined;
  return IOS_IUD_LABEL[String(v)];
};

// iOS ZCONTRACEPTIONPATCH / RING / IMPLANT: -1 = not set, 0 = new, 1 = removed
const IOS_PATCH_LABEL: Record<string, ContraceptionPatchStatus> = {
  '0': 'new',
  '1': 'removed',
};

export const iosPatchStatus = (v: unknown): ContraceptionPatchStatus | undefined => {
  if (v == null || String(v) === '-1') return undefined;
  return IOS_PATCH_LABEL[String(v)];
};

// Android pill: 0 = taken, 1 = not taken, 2 = double; -1 or null = not set
const ANDROID_PILL_MAP: Record<string, PillStatus> = {
  '0': 'taken',
  '1': 'not taken',
  '2': 'double',
};

export const androidPillStatus = (v: unknown): PillStatus | undefined => {
  if (v == null || String(v) === '-1') return undefined;
  return ANDROID_PILL_MAP[String(v)];
};
// Android stores 0 = new, 1 = removed; -1 or null = not set
export const androidPatchStatus = (v: unknown): ContraceptionPatchStatus | undefined => {
  if (v == null || String(v) === '-1') return undefined;
  return String(v) === '0' ? 'new' : 'removed';
};

// Android IUD: -1 or null = not set, 0 = new, 1 = checked, 2 = removed
const ANDROID_IUD_MAP: Record<string, IUDStatus> = {
  '0': 'new', '1': 'checked', '2': 'removed',
};

export const androidIudStatus = (v: unknown): IUDStatus | undefined => {
  if (v == null || String(v) === '-1') return undefined;
  return ANDROID_IUD_MAP[String(v)];
};

// ── Blob → printable ASCII strings ───────────────────────────────────────────

export const decodeBlob = (blob: unknown): string[] | null => {
  if (!blob) return null;
  const bytes = Object.values(blob as Record<string, number>);
  const strings: string[] = [];
  let current = '';
  for (const b of bytes) {
    if ((b as number) >= 32 && (b as number) < 127) {
      current += String.fromCharCode(b as number);
    } else {
      if (current.length > 3) strings.push(current.trim());
      current = '';
    }
  }
  if (current.length > 3) strings.push(current.trim());
  return strings;
};

// ── Junk string filter ────────────────────────────────────────────────────────

const JUNK_STRINGS = new Set([
  'bplist00', 'NSKeyedArchiver', 'Troot', 'XNSObject', 'WNSArray',
  'ZNS.objectsV$class', 'Z$classnameX$classes', 'X$versionY$archiverT$topX$objects',
  'Euki.FilterItem', 'Euki.FilterItemXNSObject', 'TisOnUtitleUcolor',
  'U$null', 'ZalertShownXlocationRidUtitleTdate[alertOption',
]);

const isJunk = (s: string): boolean => {
  if (JUNK_STRINGS.has(s)) return true;
  if (/^\$/.test(s)) return true;
  if (/^[!-@[\]^`{|}~]+$/.test(s)) return true;
  if (s.startsWith('W#') || s.startsWith('X$') || s.startsWith('Z$') || s.startsWith('V$')) return true;
  return false;
};

export const parseCounterBlob = (blob: unknown): string[] => {
  if (!blob) return [];
  const arr = Array.isArray(blob) ? blob : decodeBlob(blob);
  return (arr ?? []).filter((s: string) => !isJunk(s) && s.length > 1);
};

// ── iOS emotions blob → EmotionCounts ────────────────────────────────────────

const IOS_EMOTION_NAME_TO_KEY: Record<string, string> = {
  calm: 'calm',
  stressed: 'stressed',
  overwhelmed: 'stressed',
  anxious: 'stressed',
  unmotivated: 'unmotivated',
  tired: 'unmotivated',
  sad: 'sad',
  happy: 'happy',
  excited: 'happy',
  irritable: 'irritable',
  sensitive: 'irritable',
  angry: 'angry',
  energetic: 'energetic',
  horny: 'horny',
};

const iosEmotionBlobToActiveKeys = (blob: unknown): Set<string> => {
  const activeKeys = new Set<string>();
  if (!blob) return activeKeys;
  const strings = decodeBlob(blob) ?? [];
  for (const s of strings) {
    const lower = s.toLowerCase();
    for (const [name, key] of Object.entries(IOS_EMOTION_NAME_TO_KEY)) {
      if (lower.includes(name)) activeKeys.add(key);
    }
  }
  return activeKeys;
};

export const iosEmotionBlobToEmotionCounts = (blob: unknown): EmotionCounts => {
  const activeKeys = iosEmotionBlobToActiveKeys(blob);
  return EMOTION_KEYS.reduce((acc, key) => {
    acc[key] = activeKeys.has(key);
    return acc;
  }, {} as EmotionCounts);
};

// ── Android emotion JSON array of indices → EmotionCounts ────────────────────

export const androidEmotionJsonToEmotionCounts = (json: unknown): EmotionCounts => {
  const base = EMOTION_KEYS.reduce((acc, key) => {
    acc[key] = false;
    return acc;
  }, {} as EmotionCounts);

  if (!json) return base;
  try {
    const parsed = typeof json === 'string' ? JSON.parse(json) : json;
    if (Array.isArray(parsed)) {
      for (const i of parsed) {
        const key = EMOTION_KEYS[Number(i)];
        if (key) base[key] = true;
      }
    }
  } catch { /* ignore */ }
  return base;
};

// ── iOS body blob → BodySymptomCounts ────────────────────────────────────────

const IOS_BODY_NAME_TO_KEY: Record<string, BodySymptomKey> = {
  acne: 'acne',
  bloat: 'bloating',
  cramp: 'cramps',
  craving: 'cravings',
  discharge: 'discharge',
  fatigue: 'fatigue',
  tired: 'fatigue',
  fever: 'fever',
  headache: 'headache',
  itch: 'itchiness',
  nausea: 'nausea',
  'severe pain': 'severePain',
  stomachache: 'stomachache',
  'tender chest': 'tenderChest',
  breast: 'tenderChest',
  ovulat: 'ovulation',
};

export const iosBodyBlobToBodyCounts = (blob: unknown): BodySymptomCounts | undefined => {
  if (!blob) return undefined;
  const strings = decodeBlob(blob) ?? [];
  const activeKeys = new Set<string>();
  for (const s of strings) {
    const lower = s.toLowerCase();
    for (const [name, key] of Object.entries(IOS_BODY_NAME_TO_KEY)) {
      if (lower.includes(name)) activeKeys.add(key);
    }
  }
  if (activeKeys.size === 0) return undefined;
  const counts = BODY_BOOL_KEYS.reduce((acc, key) => {
    acc[key] = activeKeys.has(key);
    return acc;
  }, {} as BodySymptomCounts);
  // Legacy fever was on/off only — Expo stores a number; use 1 as placeholder temp.
  if (activeKeys.has('fever')) counts.fever = 1;
  return counts;
};

// ── Android body JSON array of indices → BodySymptomCounts ───────────────────

export const androidBodyJsonToBodyCounts = (json: unknown): BodySymptomCounts | undefined => {
  if (!json) return undefined;
  try {
    const parsed = typeof json === 'string' ? JSON.parse(json) : json;
    if (Array.isArray(parsed) && parsed.length > 0) {
      const base = BODY_BOOL_KEYS.reduce((acc, key) => {
        acc[key] = false;
        return acc;
      }, {} as BodySymptomCounts);
      for (const i of parsed) {
        const key = BODY_SYMPTOM_KEYS[Number(i)];
        if (key === 'fever') {
          // Legacy fever was on/off only — Expo stores a number; use 1 as placeholder temp.
          base.fever = 1;
        } else if (key && key !== 'basalTemperature') {
          base[key] = true;
        }
      }
      return base;
    }
  } catch { /* ignore */ }
  return undefined;
};

// ── Bleeding products counter blob → BleedingProductCounts ───────────────────
//
// iOS product array (7 slots, empirically verified):
//   [0]=disposablePad  [1]=liner  [2]=tampon  [3]=menstrualCup
//   [4]=periodUnderwear  [5]=reusablePad  [6]=menstrualDisc
//
// Android product array (7 slots, from legacy CalendarItem comment):
//   [0]=reusablePad  [1]=disposablePad  [2]=tampon  [3]=menstrualCup
//   [4]=menstrualDisc  [5]=periodUnderwear  [6]=liner

const IOS_PRODUCT_MAP: BleedingProductKey[] = [
  'disposablePad', 'liner', 'tampon', 'menstrualCup', 'periodUnderwear', 'reusablePad', 'menstrualDisc',
];

const ANDROID_PRODUCT_MAP: BleedingProductKey[] = [
  'reusablePad', 'disposablePad', 'tampon', 'menstrualCup', 'menstrualDisc', 'periodUnderwear', 'liner',
];

const arrayToProductCounts = (arr: number[], map: BleedingProductKey[]): BleedingProductCounts => {
  const base = BLEEDING_PRODUCT_KEYS.reduce((acc, key) => {
    acc[key] = 0;
    return acc;
  }, {} as BleedingProductCounts);
  for (let i = 0; i < map.length; i++) {
    const key = map[i];
    if (key) base[key] = (base[key] ?? 0) + (arr[i] ?? 0);
  }
  return base;
};

export const iosBleedingProductsToCount = (blob: unknown): BleedingProductCounts => {
  const arr = iosCounterBlobToArray(blob, IOS_PRODUCT_MAP.length);
  return arrayToProductCounts(arr, IOS_PRODUCT_MAP);
};

export const androidBleedingProductsToCount = (raw: number[]): BleedingProductCounts =>
  arrayToProductCounts(raw, ANDROID_PRODUCT_MAP);

// ── Blood clots ───────────────────────────────────────────────────────────────
// iOS: counter blob with 2 slots [smallClots, bigClots]
// Android: number[] with 2 elements

const clamp10 = (n: number): number => Math.min(Math.max(0, Math.round(n)), 10);

export const bloodClotsFromArray = (arr: number[]): BloodClotCounts | undefined => {
  const small = clamp10(arr[0] ?? 0);
  const large = clamp10(arr[1] ?? 0);
  if (small === 0 && large === 0) return undefined;
  return { small, large };
};

// ── Daily-other barrier methods ───────────────────────────────────────────────
// iOS: counter blob with 7 slots; non-zero value means used
// Android: JSON array of selected indices e.g. "[0,2,5]"

export const iosDailyOtherBlobToCounts = (blob: unknown): BarrierAndDailyMethodCounts => {
  const arr = iosCounterBlobToArray(blob, BARRIER_AND_DAILY_METHOD_KEYS.length);
  return BARRIER_AND_DAILY_METHOD_KEYS.reduce((acc, key, i) => {
    acc[key] = (arr[i] ?? 0) > 0;
    return acc;
  }, {} as BarrierAndDailyMethodCounts);
};

export const androidDailyOtherIndicesToCounts = (json: unknown): BarrierAndDailyMethodCounts => {
  const base = BARRIER_AND_DAILY_METHOD_KEYS.reduce((acc, key) => {
    acc[key] = false;
    return acc;
  }, {} as BarrierAndDailyMethodCounts);
  if (!json) return base;
  try {
    const parsed = typeof json === 'string' ? JSON.parse(json) : json;
    if (Array.isArray(parsed)) {
      for (const i of parsed) {
        const key = BARRIER_AND_DAILY_METHOD_KEYS[Number(i)];
        if (key) base[key] = true;
      }
    }
  } catch { /* ignore */ }
  return base;
};

// ── Sexual activity other counts ──────────────────────────────────────────────
// 6-element counter array → SexualActivityOtherCounts

export const arrayToSexualOther = (arr: number[]): SexualActivityOtherCounts =>
  SEXUAL_ACTIVITY_OTHER_KEYS.reduce((acc, key, i) => {
    acc[key] = arr[i] ?? 0;
    return acc;
  }, {} as SexualActivityOtherCounts);

// ── iOS counter blob → number array ──────────────────────────────────────────
// Extracts small integer sequences from NSArray bplist blobs (approximate;
// only single-digit values reliably extractable without a full bplist decoder).

export const iosCounterBlobToArray = (blob: unknown, length: number): number[] => {
  const result = new Array(length).fill(0);
  if (!blob) return result;
  const bytes = Object.values(blob as Record<string, number>);
  let idx = 0;
  for (let i = 0; i < bytes.length && idx < length; i++) {
    const b = bytes[i] as number;
    if (b === 0x10 && i + 1 < bytes.length) {
      const val = bytes[i + 1] as number;
      if (val >= 0 && val <= 99) {
        result[idx++] = val;
        i++;
      }
    }
  }
  return result;
};

// ── Android counter JSON → number array ──────────────────────────────────────

export const androidCounterJsonToArray = (json: unknown, length: number): number[] => {
  const fallback = new Array(length).fill(0);
  if (!json) return fallback;
  try {
    const parsed = typeof json === 'string' ? JSON.parse(json) : json;
    if (Array.isArray(parsed)) {
      const arr = parsed.map(Number);
      while (arr.length < length) arr.push(0);
      return arr.slice(0, length);
    }
  } catch { /* ignore */ }
  return fallback;
};

// ── Binary plist string extractor ────────────────────────────────────────────
//
// Unlike decodeBlob() which scans for printable ASCII runs, this walks the bplist
// byte stream and extracts only type-0x5 (ASCII string) objects by reading the
// exact byte count indicated by the format marker.  This prevents adjacent strings
// from being merged (e.g. 0x5C + "sample title" + 0x55 + "obgyn" → two separate
// strings instead of one "\sample titleUobgyn" run).

const extractBplistStrings = (blob: unknown): string[] => {
  if (!blob) return [];
  const bytes: number[] = Array.isArray(blob)
    ? (blob as number[])
    : (Object.values(blob as Record<string, number>) as number[]);

  const results: string[] = [];
  let i = 0;

  while (i < bytes.length) {
    const b = bytes[i] ?? 0;
    const type = (b & 0xf0) >> 4;
    const info = b & 0x0f;

    if (type === 0x5) {
      let length: number;
      let dataStart: number;

      if (info < 0xf) {
        length = info;
        dataStart = i + 1;
      } else {
        // Extended length: next byte is 0x1Y where 2^Y gives the byte-count of the length field
        if (i + 1 >= bytes.length) { i++; continue; }
        const sizeBytes = 1 << ((bytes[i + 1] ?? 0) & 0x0f);
        length = 0;
        for (let j = 0; j < sizeBytes && i + 2 + j < bytes.length; j++) {
          length = (length << 8) | (bytes[i + 2 + j] ?? 0);
        }
        dataStart = i + 2 + sizeBytes;
      }

      if (length > 0 && length <= 500 && dataStart + length <= bytes.length) {
        let valid = true;
        let s = '';
        for (let j = dataStart; j < dataStart + length; j++) {
          const ch = bytes[j] ?? 0;
          if (ch < 0x20 || ch > 0x7e) { valid = false; break; }
          s += String.fromCharCode(ch);
        }
        if (valid) results.push(s);
        i = dataStart + length;
        continue;
      }
    }
    i++;
  }

  return results;
};

// Strings that are structural NSKeyedArchiver noise, not user-entered appointment data.
const APPOINTMENT_STRUCTURAL = new Set([
  '$null', 'bplist00', 'NSKeyedArchiver', 'root', 'NS.objects', 'NS.time',
  '$version', '$archiver', '$top', '$objects',
  'alertShown', 'location', 'id', 'title', 'date', 'alertOption',
  'Euki.Appointment', 'NSObject', 'NSArray', 'NSMutableArray',
  'NSDate', 'NSDateComponents', '$classname', '$classes',
]);

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// ── Appointment date from iOS blob ────────────────────────────────────────────

const parseAppointmentDate = (blob: unknown): string | null => {
  if (!blob) return null;
  const bytes = Object.values(blob as Record<string, number>);
  const marker = [87, 78, 83, 46, 116, 105, 109, 101]; // 'WNS.time'
  for (let i = 0; i < bytes.length - marker.length - 9; i++) {
    if (marker.every((b, j) => bytes[i + j] === b)) {
      const start = i + marker.length + 1;
      const buf = new ArrayBuffer(8);
      const view = new DataView(buf);
      for (let j = 0; j < 8; j++) view.setUint8(j, bytes[start + j] as number);
      const nsTime = view.getFloat64(0, false);
      if (nsTime === 0) return null;
      return new Date((nsTime + CORE_DATA_EPOCH_OFFSET) * 1000).toISOString();
    }
  }
  return null;
};

// ── Android appointments JSON → Appointment[] ────────────────────────────────
// Android stores appointments as a JSON string array of objects with
// mTitle, mLocation, mDate ("May 1, 2026 12:00:00 AM") fields.

export const parseAndroidAppointments = (json: unknown): Appointment[] => {
  if (!json) return [];
  try {
    const parsed = typeof json === 'string' ? JSON.parse(json) : json;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((item: Record<string, unknown>) => {
        const title = String(item.mTitle ?? '');
        const location = String(item.mLocation ?? '');
        const dateStr = String(item.mDate ?? '');
        const d = dateStr ? new Date(dateStr) : new Date();
        const date = isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString();
        return { title, location, date };
      })
      .filter((a) => a.title.length > 0 || a.location.length > 0);
  } catch {
    return [];
  }
};

export const parseIosAppointments = (blob: unknown): Appointment[] => {
  // Use the proper bplist string extractor so adjacent strings (e.g. "sample title"
  // immediately followed by "obgyn") are returned as separate entries rather than
  // being merged into one run by decodeBlob().
  const strings = extractBplistStrings(blob);
  if (strings.length === 0) return [];

  // Appointment blobs always contain the NSKeyedArchiver coding key "alertShown".
  if (!strings.includes('alertShown')) return [];

  // Filter structural / class-name strings and UUIDs (the appointment id field).
  // Euki.Appointment encodes title before location in the $objects table.
  const values = strings.filter(
    (s) =>
      s.length > 0 &&
      !APPOINTMENT_STRUCTURAL.has(s) &&
      !UUID_REGEX.test(s) &&
      !isJunk(s),
  );

  if (values.length === 0) return [];

  const date = parseAppointmentDate(blob);
  const isoDate = date ?? new Date().toISOString();

  // Euki.Appointment encodes title first, then location.
  // For N appointments the values array is [title0, loc0, title1, loc1, ...].
  const appointments: Appointment[] = [];
  for (let i = 0; i + 1 < values.length; i += 2) {
    appointments.push({
      title: values[i] ?? '',
      location: values[i + 1] ?? '',
      date: isoDate,
    });
  }
  // Odd trailing value is a lone title with no location.
  if (values.length % 2 !== 0) {
    appointments.push({ title: values[values.length - 1] ?? '', location: '', date: isoDate });
  }
  return appointments;
};

// ── Decoded bplist array → typed CalendarDay section objects ─────────────────
//
// These helpers receive values already decoded by decodeBplist() (NSKeyedUnarchiver).
// iOS Core Data stores emotions/body as ACTIVE-INDEX arrays (same as Android),
// and counter fields (products, clots, sexual activity) as fixed-length COUNT arrays.

/**
 * Active-index or active-name array → EmotionCounts.
 * Handles NSArray<NSNumber> (indices, e.g. [4, 7]) and NSArray<NSString>
 * (names, e.g. ["happy", "energetic"]) from decodeBplist().
 */
export const decodedArrayToEmotionCounts = (decoded: unknown): EmotionCounts => {
  const base = EMOTION_KEYS.reduce((acc, key) => {
    acc[key] = false;
    return acc;
  }, {} as EmotionCounts);
  if (!Array.isArray(decoded)) return base;
  for (const val of decoded) {
    if (typeof val === 'string') {
      // iOS may store emotion names as strings; resolve via the name→key mapping
      const lower = val.toLowerCase();
      for (const [name, key] of Object.entries(IOS_EMOTION_NAME_TO_KEY)) {
        if (lower.includes(name)) base[key as EmotionKey] = true;
      }
    } else {
      const key = EMOTION_KEYS[Number(val)];
      if (key) base[key] = true;
    }
  }
  return base;
};

/**
 * Active-index or active-name array → BodySymptomCounts.
 * Handles NSArray<NSNumber> (indices) and NSArray<NSString> (names).
 */
export const decodedArrayToBodyCounts = (decoded: unknown): BodySymptomCounts | undefined => {
  if (!Array.isArray(decoded) || decoded.length === 0) return undefined;
  const base = BODY_BOOL_KEYS.reduce((acc, key) => {
    acc[key] = false;
    return acc;
  }, {} as BodySymptomCounts);
  let hasData = false;
  for (const val of decoded) {
    let key: BodySymptomKey | undefined;
    if (typeof val === 'string') {
      const lower = val.toLowerCase();
      const found = Object.entries(IOS_BODY_NAME_TO_KEY).find(([name]) => lower.includes(name));
      key = found ? (found[1] as BodySymptomKey) : undefined;
    } else {
      key = BODY_SYMPTOM_KEYS[Number(val)];
    }
    if (key === 'fever') {
      // Legacy fever was on/off only — Expo stores a number; use 1 as placeholder temp.
      base.fever = 1;
      hasData = true;
    } else if (key && key !== 'basalTemperature') {
      base[key] = true;
      hasData = true;
    }
  }
  return hasData ? base : undefined;
};

/**
 * Fixed-length count array (7 iOS slots) → BleedingProductCounts.
 * Uses IOS_PRODUCT_MAP: [disposablePad, liner, tampon, menstrualCup, reusablePad, reusablePad, menstrualDisc].
 * Positions 4 (periodUnderwear) and 5 (reusablePad) both accumulate into reusablePad.
 */
export const decodedArrayToBleedingProducts = (decoded: unknown): BleedingProductCounts => {
  if (!Array.isArray(decoded)) {
    return BLEEDING_PRODUCT_KEYS.reduce((acc, key) => { acc[key] = 0; return acc; }, {} as BleedingProductCounts);
  }
  return arrayToProductCounts(decoded.map(Number), IOS_PRODUCT_MAP);
};

/**
 * Active-index array → BarrierAndDailyMethodCounts.
 * e.g. [1] → { diaphragm: true, ... }
 */
export const decodedArrayToDailyOther = (decoded: unknown): BarrierAndDailyMethodCounts => {
  const base = BARRIER_AND_DAILY_METHOD_KEYS.reduce((acc, key) => {
    acc[key] = false;
    return acc;
  }, {} as BarrierAndDailyMethodCounts);
  if (!Array.isArray(decoded)) return base;
  for (const val of decoded) {
    const key = BARRIER_AND_DAILY_METHOD_KEYS[Number(val)];
    if (key) base[key] = true;
  }
  return base;
};

/**
 * Fixed-length count array (6 slots) → SexualActivityOtherCounts.
 * Positions match SEXUAL_ACTIVITY_OTHER_KEYS order.
 * e.g. [0, 0, 0, 0, 0, 1] → penetrativeSex=1
 */
export const decodedArrayToSexualOther = (decoded: unknown): SexualActivityOtherCounts => {
  const base = SEXUAL_ACTIVITY_OTHER_KEYS.reduce((acc, key) => {
    acc[key] = 0;
    return acc;
  }, {} as SexualActivityOtherCounts);
  if (!Array.isArray(decoded)) return base;
  for (let i = 0; i < SEXUAL_ACTIVITY_OTHER_KEYS.length; i++) {
    base[SEXUAL_ACTIVITY_OTHER_KEYS[i]] = Number(decoded[i] ?? 0);
  }
  return base;
};

import { Platform } from 'react-native';

// requireNativeModule is safe to call at module level;
// on Android it throws (iOS only) — handled by the platform guard below.
let _native: { decode: (base64: string) => unknown } | null = null;

if (Platform.OS === 'ios') {
  try {
    const { requireNativeModule } = require('expo-modules-core');
    _native = requireNativeModule('BplistDecoder');
    console.log('[BplistDecoder] Native module loaded — blob decoding enabled.');
  } catch (err) {
    // Module not linked yet. Run `cd ios && pod install`, then rebuild with
    // `npx expo run:ios` (Metro reload alone is NOT enough for native modules).
    console.warn(
      '[BplistDecoder] Native module unavailable — falling back to pure-JS parser ' +
        'for NSArray<NSNumber> blobs. Appointment blobs still require the native module.',
      err,
    );
    _native = null;
  }
}

// ── Pure-JS NSKeyedArchiver decoder (NSArray<NSNumber> only) ─────────────────
//
// The iOS Euki app stores all counter and active-index arrays as
// NSKeyedArchiver-encoded NSArray<NSNumber> bplists. This pure-JS parser
// handles those blobs without requiring the native BplistDecoder module,
// so emotions, body, products, clots, daily-other, and sexual-other blobs
// all decode correctly even without a native rebuild.
//
// Structure of an NSKeyedArchiver(NSArray<NSNumber>) bplist:
//   top dict: { $archiver, $version, $top: {root: UID(1)}, $objects: [NSNull, NSArray_container, ...NSNumbers..., class_dict] }
//   NSArray_container: { NS.objects: [UID(2), UID(3), ...], $class: UID(n) }
//   Each UID(i) indexes into the $objects list to get the actual NSNumber.

const parseNSKeyedArchiverIntArray = (bytes: number[]): number[] | null => {
  const n = bytes.length;
  // Must start with 'bplist00' (0x62 0x70 0x6C 0x69 0x73 0x74 0x30 0x30)
  if (n < 40 || bytes[0] !== 0x62 || bytes[1] !== 0x70) return null;

  // Read big-endian integer of `size` bytes at `offset`
  const readInt = (offset: number, size: number): number => {
    let v = 0;
    for (let i = 0; i < size; i++) v = v * 256 + ((bytes[offset + i]) ?? 0);
    return v;
  };

  // Parse trailer (last 32 bytes):
  // [5 unused | sortVer | offsetIntSize | objectRefSize | 8 numObjects | 8 topObject | 8 offsetTableOffset]
  const offsetIntSize  = bytes[n - 26] ?? 1;
  const objRefSize     = bytes[n - 25] ?? 1;
  const numObjects     = readInt(n - 24, 8); // 64-bit but safely small in practice
  const tableOffset    = readInt(n - 8,  8);

  // Build the offset table (one entry per object)
  const offsets: number[] = [];
  for (let i = 0; i < numObjects && i < 2000; i++) {
    offsets.push(readInt(tableOffset + i * offsetIntSize, offsetIntSize));
  }

  // Parse a single bplist object by its index in the object table
  const parseObj = (idx: number): unknown => {
    const off = offsets[idx];
    if (off === undefined || off >= n) return null;
    const marker = bytes[off] ?? 0;
    const type   = (marker & 0xf0) >> 4;
    const info   = marker & 0x0f;

    switch (type) {
      case 0x0: // null / bool
        return info === 9 ? true : info === 8 ? false : null;

      case 0x1: { // integer (NSNumber)
        const size = 1 << info;
        return readInt(off + 1, size);
      }

      case 0x5: { // ASCII string
        const len   = info < 0xf ? info : readInt(off + 2, 1 << ((bytes[off + 1] ?? 0) & 0xf));
        const start = info < 0xf ? off + 1 : off + 2 + (1 << ((bytes[off + 1] ?? 0) & 0xf));
        return Array.from({ length: len }, (_, i) => String.fromCharCode(bytes[start + i] ?? 0)).join('');
      }

      case 0x8: { // UID — NSKeyedArchiver object reference
        return { __uid: readInt(off + 1, info + 1) };
      }

      case 0xa: { // array
        const count    = info < 0xf ? info : readInt(off + 2, 1 << ((bytes[off + 1] ?? 0) & 0xf));
        const refStart = info < 0xf ? off + 1 : off + 2 + (1 << ((bytes[off + 1] ?? 0) & 0xf));
        return Array.from({ length: count }, (_, i) =>
          parseObj(readInt(refStart + i * objRefSize, objRefSize)),
        );
      }

      case 0xd: { // dict
        const count    = info < 0xf ? info : readInt(off + 2, 1 << ((bytes[off + 1] ?? 0) & 0xf));
        const refStart = info < 0xf ? off + 1 : off + 2 + (1 << ((bytes[off + 1] ?? 0) & 0xf));
        const d: Record<string, unknown> = {};
        for (let i = 0; i < count; i++) {
          const k = parseObj(readInt(refStart + i * objRefSize, objRefSize));
          const v = parseObj(readInt(refStart + (count + i) * objRefSize, objRefSize));
          if (typeof k === 'string') d[k] = v;
        }
        return d;
      }

      default:
        return null;
    }
  };

  // Object 0 is the top-level NSKeyedArchiver dict
  const top = parseObj(0) as Record<string, unknown> | null;
  if (!top || typeof top !== 'object') return null;

  // $top.root → UID → index into $objects
  const topSection = top['$top'] as Record<string, unknown> | null;
  const rootUid = (topSection?.['root'] as { __uid?: number } | null)?.__uid;
  if (rootUid === undefined) return null;

  // $objects is the flat array of all NSKeyedArchiver objects
  const objsArray = top['$objects'] as unknown[] | null;
  if (!Array.isArray(objsArray)) return null;

  // Root (index rootUid) is the NSArray container dict: { NS.objects: [UID(i), ...] }
  const rootDict = objsArray[rootUid] as Record<string, unknown> | null;
  if (!rootDict || typeof rootDict !== 'object') return null;

  const nsObjects = rootDict['NS.objects'] as unknown[] | null;
  if (!Array.isArray(nsObjects)) return null;

  // Dereference each UID to get the NSNumber value
  const result: number[] = [];
  for (const ref of nsObjects) {
    const uid = (ref as { __uid?: number })?.__uid;
    if (uid === undefined) continue;
    const val = objsArray[uid];
    if (typeof val === 'number') result.push(val);
    else if (typeof val === 'boolean') result.push(val ? 1 : 0);
  }

  return result.length > 0 ? result : null;
};

/**
 * Converts the raw SQLite blob value to a base64 string.
 */
const blobToBase64 = (blob: number[] | Record<string, number>): string => {
  const bytes: number[] = Array.isArray(blob)
    ? blob
    : (Object.values(blob) as number[]);
  const binary = bytes.map((b) => String.fromCharCode(b)).join('');
  return btoa(binary);
};

/**
 * Decodes an Apple binary plist (bplist00) blob from the iOS Core Data SQLite store.
 *
 * Strategy:
 *  1. Native BplistDecoder module (handles any NSKeyedArchiver structure including
 *     appointments with custom Euki.* classes).
 *  2. Pure-JS fallback (handles NSKeyedArchiver(NSArray<NSNumber>) — sufficient for
 *     all counter and active-index blobs without a native rebuild).
 *
 * Accepts the raw blob as returned by expo-sqlite (plain number[] or Record<string,number>).
 * Returns the decoded JS value or null on failure.
 */
export const decodeBplist = (blob: unknown): unknown => {
  if (blob == null) return null;
  if (!Array.isArray(blob) && typeof blob !== 'object') return null;

  const bytes: number[] = Array.isArray(blob)
    ? (blob as number[])
    : (Object.values(blob as Record<string, number>) as number[]);

  // 1. Try native module (works for all types including Euki.Appointment)
  if (_native) {
    try {
      const base64 = blobToBase64(blob as number[] | Record<string, number>);
      const result = _native.decode(base64);
      if (result != null) return result;
    } catch { /* fall through */ }
  }

  // 2. Pure-JS fallback for NSArray<NSNumber> blobs (no native module required)
  return parseNSKeyedArchiverIntArray(bytes);
};

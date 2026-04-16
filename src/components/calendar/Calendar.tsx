import { Directory, Paths } from 'expo-file-system';
import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { Calendar } from 'react-native-calendars';
import ExpandableAccordion from '../accordion/ExpandableAccordion';
import { Button } from '../design-system/Button';
import OverlayV2 from '../Overlay/OverlayV2';

export const CalendarComponent = () => {    

const vacation = {key: 'vacation', color: 'red', selectedDotColor: 'blue'};
const massage = {key: 'massage', color: 'blue', selectedDotColor: 'blue'};
const workout = {key: 'workout', color: 'green'};

const [overlayVisible, setOverlayVisible] = useState(false);

const db = useSQLiteContext();
const coreDataEpoch = 978307200;
    
useEffect(() => {
  (async () => {
  // Check what journal mode is being used
  const journalMode = await db.getAllAsync('PRAGMA journal_mode');
  console.log('Journal mode:', journalMode);

  // Check page count and size to confirm db has data
  const pageCount = await db.getAllAsync('PRAGMA page_count');
  const pageSize = await db.getAllAsync('PRAGMA page_size');
  console.log('Page count:', pageCount);
  console.log('Page size:', pageSize);

  // Check WAL size
  const walStatus = await db.getAllAsync('PRAGMA wal_checkpoint');
  console.log('WAL status:', walStatus);

    const calendarData1 = await db.getAllAsync("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name;");

    const rows = await db.getAllAsync(`
      SELECT 
        Z_PK, Z_ENT, Z_OPT, ZDATE, ZBLEEDINGSIZE, ZBLEEDINGCLOTSCOUNTER, ZCONTRACEPTIONPILL, ZCONTRACEPTIONPATCH,
        ZCONTRACEPTIONRING, ZCONTRACEPTIONIUD, ZEMOTIONS, ZCONTRACEPTIONIMPLANT,
        ZBLEEDINGPRODUCTSCOUNTER, ZAPPOINTMENTS, ZCONTRACEPTIONDAILYOTHER, ZCONTRACEPTIONSHOT,
        ZBLEEDINGCLOTSCOUNTER, ZCONTRACEPTIONSHOTV2, ZCONTRACEPTIONLONGTERMOTHER, ZTESTPREGNANCY,
        ZCATEGORIES, ZSEXUALOTHERCOUNTER, ZSEXUALPROTECTIONPREGNANCYCOUNTER, ZTESTSTI,
        ZINCLUDECYCLESUMMARY, ZNOTE, ZSEXUALPROTECTIONSTICOUNTER
      FROM ZEUKCALENDARITEM
    `);

    rows.forEach((row: any) => {
      const date = new Date((row.ZDATE + coreDataEpoch) * 1000).toDateString();
      const appointmentsDecoded = decodeBlob(row.ZAPPOINTMENTS);
      const appointments = parseAppointments(appointmentsDecoded, row.ZAPPOINTMENTS);

      console.log({
        pk: row.Z_PK,
        ent: row.Z_ENT,
        opt: row.Z_OPT,
        date,
        appointments,
        bleedingSize: bleedingLabel(row.ZBLEEDINGSIZE),
        pill: pillLabel(row.ZCONTRACEPTIONPILL),
        // categories: parseCategories(rows), // need to fix
        emotions: parseEmotions(row.ZEMOTIONS), // need to fix
        body: decodeBlob(row.ZBODY),
        contraceptionPatch: row.ZCONTRACEPTIONPATCH,
        contraceptionRing: row.ZCONTRACEPTIONRING,
        contraceptionIUD: iudLabel(row.ZCONTRACEPTIONIUD),
        contraceptionImplant: row.ZCONTRACEPTIONIMPLANT,
        contraceptionShot: row.ZCONTRACEPTIONSHOT,
        contraceptionShotV2: row.ZCONTRACEPTIONSHOTV2,
        contraceptionLongTermOther: parseCounterBlob(row.ZCONTRACEPTIONLONGTERMOTHER), // need to fix
        contraceptionDailyOther: parseCounterBlob(row.ZCONTRACEPTIONDAILYOTHER), // need to fix
        contraceptionProductsCounter: parseCounterBlob(row.ZBLEEDINGPRODUCTSCOUNTER), // need to fix
        contraceptionBleedingClotsCounter: row.ZBLEEDINGCLOTSCOUNTER, // need to fix
        contraceptionPregnancyTest: testLabel(row.ZTESTPREGNANCY),
        contraceptionSTITest: testLabel(row.ZTESTSTI),
        contraceptionIncludeCycleSummary: row.ZINCLUDECYCLESUMMARY,
        contraceptionSexualOtherCounter: parseCounterBlob(row.ZSEXUALOTHERCOUNTER), // need to fix
        contraceptionSexualProtectionPregnancyCounter: parseCounterBlob(row.ZSEXUALPROTECTIONPREGNANCYCOUNTER), // need to fix
        contraceptionSexualProtectionSTICounter: parseCounterBlob(row.ZSEXUALPROTECTIONSTICOUNTER), // need to fix
        note: row.ZNOTE,
      });
    });

      const files = new Directory(Paths.document.uri)
      console.log(files.list());
  })();
  
}, [db]);

return (
  <>
  <Calendar
    markingType={'multi-dot'}
    markedDates={{
      '2026-02-25': {dots: [vacation, massage, workout, workout, workout, workout, workout, workout], selected: true, selectedColor: 'red'},
      '2026-02-25': {dots: [massage, workout], disabled: true},
      '2026-02-25': {dots: [massage, workout], disabled: true},

      '2026-02-25': {dots: [massage, workout], disabled: true},

      '2026-03-01': {dots: [massage, workout], disabled: true}

    }}
  />
<Button
  label="Track now"
  // variant="secondary"
  onPress={() => {setOverlayVisible(!overlayVisible); console.log('overlayVisible', overlayVisible)}}
  disabled={false}
/>
<OverlayV2 visible={overlayVisible} onClose={() => setOverlayVisible(false)}>
  <View>
    <ExpandableAccordion title="Bleeding" ><Text>Bleeding</Text></ExpandableAccordion>
    <ExpandableAccordion title="Emotions" ><Text>Emotions</Text></ExpandableAccordion>
    <ExpandableAccordion title="Body" ><Text>Body</Text></ExpandableAccordion>
    <ExpandableAccordion title="Sexual Activity" ><Text>Sexual Activity</Text></ExpandableAccordion>
    <ExpandableAccordion title="Contraception" ><Text>Contraception</Text></ExpandableAccordion>
    <ExpandableAccordion title="Tests" ><Text>Tests</Text></ExpandableAccordion>
    <ExpandableAccordion title="Notes" ><Text>Notes</Text></ExpandableAccordion>
    </View>
</OverlayV2>
</>)
}
const decodeBlob = (blob: any) => {
  if (!blob) return null;
  const bytes = Object.values(blob);
  const str = bytes.map(b => String.fromCharCode(b)).join('');
  const strings = [];
  let current = '';
  for (const char of str) {
    if (char.charCodeAt(0) >= 32 && char.charCodeAt(0) < 127) {
      current += char;
    } else {
      if (current.length > 3) strings.push(current.trim());
      current = '';
    }
  }
  if (current.length > 3) strings.push(current.trim());
  return strings;
};

const parseAppointmentDate = (blob: any) => {
  if (!blob) return null;
  const bytes = Object.values(blob);
  const marker = [87, 78, 83, 46, 116, 105, 109, 101]; // 'WNS.time'
  for (let i = 0; i < bytes.length - marker.length - 9; i++) {
    if (marker.every((b, j) => bytes[i + j] === b)) {
      // skip the '#' byte (0x23) after marker, then read 8 bytes
      const start = i + marker.length + 1;
      const buf = new ArrayBuffer(8);
      const view = new DataView(buf);
      for (let j = 0; j < 8; j++) view.setUint8(j, bytes[start + j] as number);
      const nsTime = view.getFloat64(0, false);
      if (nsTime === 0) return null;
      return new Date((nsTime + 978307200) * 1000).toISOString();
    }
  }
  return null;
}

const JUNK_STRINGS = new Set([
  'bplist00', 'NSKeyedArchiver', 'Troot', 'XNSObject', 'WNSArray',
  'ZNS.objectsV$class', 'Z$classnameX$classes', 'X$versionY$archiverT$topX$objects',
  'Euki.FilterItem', 'Euki.FilterItemXNSObject', 'TisOnUtitleUcolor',
  'U$null', 'ZalertShownXlocationRidUtitleTdate[alertOption',
]);

const isJunk = (s: string) => {
  if (JUNK_STRINGS.has(s)) return true;
  if (/^\$/.test(s)) return true;  // anything starting with $ is an offset table
  if (/^[!-@[\]^`{|}~]+$/.test(s)) return true;
  if (s.startsWith('W#') || s.startsWith('X$') || s.startsWith('Z$') || s.startsWith('V$')) return true;
  return false;
};



const parseAppointments = (arr: any, rawBlob: any) => {
  if (!Array.isArray(arr)) return [];
  // Real appointments have 'ZalertShown' in them
  if (!arr.some(s => s.includes('ZalertShown'))) return [];
  
  const appointments: any[] = [];
  arr.forEach(s => {
    if (s.includes('^')) {
      const parts = s.split('^').filter((p: any) => p.length > 0);
      if (parts.length >= 2) {
        appointments.push({
          title: parts[0],
          location: parts[1],
          date: parseAppointmentDate(rawBlob),
        });
      }
    }
  });
  return appointments;
};

const parseCategories = (row: any): string[] => {
  const categories: string[] = [];
  if (row.ZBLEEDINGSIZE > 0) categories.push('bleeding');
  if (row.ZCONTRACEPTIONPILL !== -1 || row.ZCONTRACEPTIONPATCH !== -1 || 
      row.ZCONTRACEPTIONRING !== -1 || row.ZCONTRACEPTIONIUD !== -1 || 
      row.ZCONTRACEPTIONIMPLANT !== -1 || row.ZCONTRACEPTIONSHOT !== -1) categories.push('contraception');
  if (row.ZTESTPREGNANCY !== -1 || row.ZTESTSTI !== -1) categories.push('test');
  if (row.ZNOTE) categories.push('note');
  if (parseAppointments(decodeBlob(row.ZAPPOINTMENTS), row.ZAPPOINTMENTS).length > 0) categories.push('appointment');
  return categories;
};

const parseCounterBlob = (blob: any) => {
  // Counter blobs are NSArrays of integers — extract meaningful strings only
  if (!blob) return [];
  const arr = Array.isArray(blob) ? blob : decodeBlob(blob);
  return arr?.filter((s: any) => !isJunk(s) && s.length > 1);
};

const parseEmotions = (blob: any) => {
  if (!blob) return [];
  const arr = decodeBlob(blob);
  const known = ['happy', 'sad', 'anxious', 'angry', 'sensitive', 'calm', 'energetic', 'tired', 'confused', 'excited', 'lonely', 'guilty', 'overwhelmed', 'grateful'];
  return arr?.filter((s: any) => known.some((e: any) => s.toLowerCase().includes(e)));
};

const bleedingLabel = (v: any) => ({ '-1': 'none', '0': 'spotting', '1': 'light', '2': 'medium', '3': 'heavy' }[String(v)] ?? v);
const pillLabel = (v: any) => ({ '-1': 'not tracked', '0': 'not taken', '1': 'taken' }[String(v)] ?? v);
const testLabel = (v: any) => ({ '-1': 'not tracked', '0': 'negative', '1': 'positive' }[String(v)] ?? v);
const iudLabel = (v: any) => ({ '-1': 'not tracked', '0': 'no', '1': 'yes' }[String(v)] ?? v);


import { useCallback, useEffect, useState } from 'react';

import { recalculateInsights } from '@/src/services/insightsCalculator';
import { getCalendarDayByDate, upsertCalendarDay } from '@/src/storage/calendarQueries';
import { getIsTrackPeriodAllowed } from '@/src/storage/cycleSettingsStorage';
import type {
  Appointment,
  BarrierAndDailyMethodKey,
  BleedingProductKey,
  BleedingSize,
  BodySymptomBoolKey,
  CalendarDay,
  ContraceptionPatchStatus,
  EmotionKey,
  IUDStatus,
  PillStatus,
  SexualActivityOtherKey,
  TestResult,
} from '@/src/types/calendarItemTypes';
import type { TrackCategory } from '@/src/types/TrackIconTypes';
import {
  clampBloodClotCount,
  clampCount,
  expandCalendarDayForForm,
  hasBleedingFlowOrClots,
  hasDataInCategory,
  normalizeTrackFormDraft,
  type TrackFormDraft,
} from '@/src/utils/calendarDayFormUtils';

/**
 * Immutably sets one key on an object while preserving its concrete type.
 * Avoids the union-computed-key widening (`{ small?: number }`) that a plain
 * `{ ...obj, [key]: value }` produces when `key` is a union literal type.
 */
const setKey = <T, K extends keyof T>(obj: T, key: K, value: T[K]): T => ({
  ...obj,
  [key]: value,
});

/** Resolve isBleeding when flow/clot selection changes. */
const resolvePeriodBleedingFlag = (
  bleeding: TrackFormDraft['bleeding'],
  prevIsBleeding: boolean,
  isTrackPeriodAllowed: boolean,
  previousHadFlowOrClots: boolean,
): boolean => {
  const showCheckbox = hasBleedingFlowOrClots(bleeding);
  if (!showCheckbox) {
    return false;
  }
  if (!isTrackPeriodAllowed) {
    return false;
  }
  // First time the checkbox appears → default checked.
  if (!previousHadFlowOrClots) {
    return true;
  }
  return prevIsBleeding;
};

//WHAT FORMAT IS DATE?
export const useTrackForm = (date: string) => {
  const [formData, setFormData] = useState<TrackFormDraft>(() => expandCalendarDayForForm(date, null));
  const [loading, setLoading] = useState(true);
  const [userSubmit, setUserSubmit] = useState(false);
  const [isTrackPeriodAllowed, setIsTrackPeriodAllowedState] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      try {
        const [existing, trackPeriodAllowed] = await Promise.all([
          getCalendarDayByDate(date),
          getIsTrackPeriodAllowed(),
        ]);
        if (!cancelled) {
          setIsTrackPeriodAllowedState(trackPeriodAllowed);
          const draft = expandCalendarDayForForm(date, existing);
          // Track period off → period-bleeding flag cannot be on.
          if (!trackPeriodAllowed) {
            draft.isBleeding = false;
          }
          setFormData(draft);
        }
      } catch (err) {
        console.error('[useTrackForm] Failed to load calendar day:', err);
        if (!cancelled) {
          setFormData(expandCalendarDayForForm(date, null));
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, [date]);

  // SETTING VALUES 
  const setNote = useCallback((text: string) => {
    setFormData((prev) => ({
      ...prev,
      note: text.length > 0 ? text : null,
    }));
  }, []);

  const setPeriodBleeding = useCallback((checked: boolean) => {
    setFormData((prev) => {
      if (!isTrackPeriodAllowed) {
        return { ...prev, isBleeding: false };
      }
      return { ...prev, isBleeding: checked };
    });
  }, [isTrackPeriodAllowed]);

  const setBleedingSize = useCallback((size: BleedingSize) => {
    setFormData((prev) => {
      const previousHadFlowOrClots = hasBleedingFlowOrClots(prev.bleeding);
      const bleeding = { ...prev.bleeding, size };
      return {
        ...prev,
        bleeding,
        isBleeding: resolvePeriodBleedingFlag(
          bleeding,
          prev.isBleeding,
          isTrackPeriodAllowed,
          previousHadFlowOrClots,
        ),
      };
    });
  }, [isTrackPeriodAllowed]);

  const setPill = useCallback((pill: PillStatus | undefined) => {
    setFormData((prev) => ({
      ...prev,
      contraception: { ...prev.contraception, pill },
    }));
  }, []);

  // COUNT BEHAVIORS
  const incrementBloodClot = useCallback((type: 'small' | 'large') => {
    setFormData((prev) => {
      const previousHadFlowOrClots = hasBleedingFlowOrClots(prev.bleeding);
      const bleeding = {
        ...prev.bleeding,
        bloodClots: setKey(
          prev.bleeding.bloodClots,
          type,
          clampBloodClotCount(prev.bleeding.bloodClots[type] + 1),
        ),
      };
      return {
        ...prev,
        bleeding,
        isBleeding: resolvePeriodBleedingFlag(
          bleeding,
          prev.isBleeding,
          isTrackPeriodAllowed,
          previousHadFlowOrClots,
        ),
      };
    });
  }, [isTrackPeriodAllowed]);

  const decrementBloodClot = useCallback((type: 'small' | 'large') => {
    setFormData((prev) => {
      const previousHadFlowOrClots = hasBleedingFlowOrClots(prev.bleeding);
      const bleeding = {
        ...prev.bleeding,
        bloodClots: setKey(
          prev.bleeding.bloodClots,
          type,
          clampBloodClotCount(prev.bleeding.bloodClots[type] - 1),
        ),
      };
      return {
        ...prev,
        bleeding,
        isBleeding: resolvePeriodBleedingFlag(
          bleeding,
          prev.isBleeding,
          isTrackPeriodAllowed,
          previousHadFlowOrClots,
        ),
      };
    });
  }, [isTrackPeriodAllowed]);

  const incrementProduct = useCallback((key: BleedingProductKey) => {
    setFormData((prev) => ({
      ...prev,
      bleeding: {
        ...prev.bleeding,
        productsUsed: setKey(
          prev.bleeding.productsUsed,
          key,
          clampCount(prev.bleeding.productsUsed[key] + 1),
        ),
      },
    }));
  }, []);

  const decrementProduct = useCallback((key: BleedingProductKey) => {
    setFormData((prev) => ({
      ...prev,
      bleeding: {
        ...prev.bleeding,
        productsUsed: setKey(
          prev.bleeding.productsUsed,
          key,
          clampCount(prev.bleeding.productsUsed[key] - 1),
        ),
      },
    }));
  }, []);

  const incrementSexualOther = useCallback((key: SexualActivityOtherKey) => {
    setFormData((prev) => ({
      ...prev,
      sexualActivity: {
        ...prev.sexualActivity,
        other: setKey(
          prev.sexualActivity.other,
          key,
          clampCount(prev.sexualActivity.other[key] + 1),
        ),
      },
    }));
  }, []);

  const decrementSexualOther = useCallback((key: SexualActivityOtherKey) => {
    setFormData((prev) => ({
      ...prev,
      sexualActivity: {
        ...prev.sexualActivity,
        other: setKey(
          prev.sexualActivity.other,
          key,
          clampCount(prev.sexualActivity.other[key] - 1),
        ),
      },
    }));
  }, []);

  const incrementPregnancyProtection = useCallback((type: 'protected' | 'unprotected') => {
    setFormData((prev) => ({
      ...prev,
      sexualActivity: {
        ...prev.sexualActivity,
        pregnancyProtection: setKey(
          prev.sexualActivity.pregnancyProtection,
          type,
          clampCount(prev.sexualActivity.pregnancyProtection[type] + 1),
        ),
      },
    }));
  }, []);

  const decrementPregnancyProtection = useCallback((type: 'protected' | 'unprotected') => {
    setFormData((prev) => ({
      ...prev,
      sexualActivity: {
        ...prev.sexualActivity,
        pregnancyProtection: setKey(
          prev.sexualActivity.pregnancyProtection,
          type,
          clampCount(prev.sexualActivity.pregnancyProtection[type] - 1),
        ),
      },
    }));
  }, []);

  const incrementStiProtection = useCallback((type: 'protected' | 'unprotected') => {
    setFormData((prev) => ({
      ...prev,
      sexualActivity: {
        ...prev.sexualActivity,
        stiProtection: setKey(
          prev.sexualActivity.stiProtection,
          type,
          clampCount(prev.sexualActivity.stiProtection[type] + 1),
        ),
      },
    }));
  }, []);

  const decrementStiProtection = useCallback((type: 'protected' | 'unprotected') => {
    setFormData((prev) => ({
      ...prev,
      sexualActivity: {
        ...prev.sexualActivity,
        stiProtection: setKey(
          prev.sexualActivity.stiProtection,
          type,
          clampCount(prev.sexualActivity.stiProtection[type] - 1),
        ),
      },
    }));
  }, []);


 //BINARY BEHAVIORS
  const toggleEmotion = useCallback((key: EmotionKey) => {
    setFormData((prev) => ({
      ...prev,
      emotions: setKey(prev.emotions, key, !prev.emotions[key]),
    }));
  }, []);

  const toggleBody = useCallback((key: BodySymptomBoolKey) => {
    setFormData((prev) => ({
      ...prev,
      body: setKey(prev.body, key, !prev.body[key]),
    }));
  }, []);

  const setBasalTemperature = useCallback((value: number | undefined) => {
    setFormData((prev) => ({
      ...prev,
      body: { ...prev.body, basalTemperature: value },
    }));
  }, []);

  const setFever = useCallback((value: number | undefined) => {
    setFormData((prev) => ({
      ...prev,
      body: { ...prev.body, fever: value },
    }));
  }, []);

  const setShot = useCallback((shot: boolean) => {
    setFormData((prev) => ({
      ...prev,
      contraception: { ...prev.contraception, shot },
    }));
  }, []);


  const toggleBarrierMethod = useCallback((key: BarrierAndDailyMethodKey) => {
    setFormData((prev) => ({
      ...prev,
      contraception: {
        ...prev.contraception,
        dailyOther: setKey(
          prev.contraception.dailyOther,
          key,
          !prev.contraception.dailyOther[key],
        ),
      },
    }));
  }, []);

  const setIud = useCallback((iud: IUDStatus | undefined) => {
    setFormData((prev) => {
      const contraception = { ...prev.contraception };
      if (iud === undefined) {
        delete contraception.iud;
      } else {
        contraception.iud = iud;
      }
      return { ...prev, contraception };
    });
  }, []);

  const setImplant = useCallback((implant: ContraceptionPatchStatus | undefined) => {
    setFormData((prev) => {
      const contraception = { ...prev.contraception };
      if (implant === undefined) {
        delete contraception.implant;
      } else {
        contraception.implant = implant;
      }
      return { ...prev, contraception };
    });
  }, []);

  const setPatch = useCallback((patch: ContraceptionPatchStatus | undefined) => {
    setFormData((prev) => {
      const contraception = { ...prev.contraception };
      if (patch === undefined) {
        delete contraception.patch;
      } else {
        contraception.patch = patch;
      }
      return { ...prev, contraception };
    });
  }, []);

  const setRing = useCallback((ring: ContraceptionPatchStatus | undefined) => {
    setFormData((prev) => {
      const contraception = { ...prev.contraception };
      if (ring === undefined) {
        delete contraception.ring;
      } else {
        contraception.ring = ring;
      }
      return { ...prev, contraception };
    });
  }, []);

  const setIncludeCycleSummary = useCallback((includeCycleSummary: boolean) => {
    setFormData((prev) => ({
      ...prev,
      contraception: { ...prev.contraception, includeCycleSummary },
    }));
  }, []);

  const setTestResult = useCallback(
    (test: 'ovulation' | 'pregnancy' | 'sti', result: TestResult | undefined) => {
      setFormData((prev) => {
        const tests = { ...prev.tests };
        if (result === undefined) {
          delete tests[test];
        } else {
          tests[test] = result;
        }
        return { ...prev, tests };
      });
    },
    [],
  );

  const setAppointments = useCallback((appointments: Appointment[]) => {
    setFormData((prev) => ({ ...prev, appointments }));
  }, []);

  const categoryHasData = useCallback(
    (category: TrackCategory) => hasDataInCategory(formData, category),
    [formData],
  );

  const save = useCallback(async (): Promise<CalendarDay | null> => {
    setUserSubmit(true);
    try {
      const normalized = normalizeTrackFormDraft(formData);
      console.log('saving calendar day to database', normalized);
      await upsertCalendarDay(normalized);
      // Recalculate insights metrics after calendar data changes (fire-and-forget).
      recalculateInsights().catch((err) =>
        console.warn('[useTrackForm] Insights recalc failed:', err),
      );
      return normalized;
    } catch (err) {
      console.error('[useTrackForm] Failed to save calendar day:', err);
      throw err;
    } finally {
      setUserSubmit(false);
    }
  }, [formData]);

  return {
    formData,
    loading,
    userSubmit,
    isTrackPeriodAllowed,
    save,
    hasDataInCategory: categoryHasData,
    setNote,
    setBleedingSize,
    setPeriodBleeding,
    incrementBloodClot,
    decrementBloodClot,
    incrementProduct,
    decrementProduct,
    toggleEmotion,
    toggleBody,
    setBasalTemperature,
    setFever,
    incrementSexualOther,
    decrementSexualOther,
    incrementPregnancyProtection,
    decrementPregnancyProtection,
    incrementStiProtection,
    decrementStiProtection,
    setPill,
    toggleBarrierMethod,
    setIud,
    setImplant,
    setPatch,
    setRing,
    setShot,
    setIncludeCycleSummary,
    setTestResult,
    setAppointments,
  };
};

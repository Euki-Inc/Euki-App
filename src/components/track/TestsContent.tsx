import * as T from '@/src/assets/images/svg/track';
import { BinaryIconGrid, type BinaryIconGridItem } from '@/src/components/track/BinaryIconGrid';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontWeight } from '@/src/theme/fonts';
import { getTranslation } from '@/src/translations/getTranslation';
import {
  TEST_RESULT_LABELS,
  TEST_SECTION_LABELS,
} from '@/src/types/TrackIconTypes';
import type { TestResult, TestsSection } from '@/src/types/calendarItemTypes';
import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

type TestKey = 'ovulation' | 'pregnancy' | 'sti';

type TestOption = {
  testKey: TestKey;
  result: TestResult;
  key: keyof typeof TEST_RESULT_LABELS;
};

type TestSection = {
  titleKey: string;
  options: TestOption[];
};

const TEST_SECTIONS: TestSection[] = [
  {
    titleKey: TEST_SECTION_LABELS.ovulation,
    options: [
      {
        testKey: 'ovulation',
        result: 'positive',
        key: 'ovulation-positive',
      },
      {
        testKey: 'ovulation',
        result: 'negative',
        key: 'ovulation-negative',
      },
    ],
  },
  {
    titleKey: TEST_SECTION_LABELS.pregnancy,
    options: [
      {
        testKey: 'pregnancy',
        result: 'positive',
        key: 'pregnancy-positive',
      },
      {
        testKey: 'pregnancy',
        result: 'negative',
        key: 'pregnancy-negative',
      },
    ],
  },
  {
    titleKey: TEST_SECTION_LABELS.sti,
    options: [
      {
        testKey: 'sti',
        result: 'positive',
        key: 'sti-positive',
      },
      {
        testKey: 'sti',
        result: 'negative',
        key: 'sti-negative',
      },
    ],
  },
];

const TEST_ICONS: Record<string, React.ComponentType<{ size?: number; selected?: boolean }>> = {
  'ovulation-positive': T.PositiveOvulationTestIcon,
  'ovulation-negative': T.NegativeOvulationTestIcon,
  'pregnancy-positive': T.PositivePregnancyTestIcon,
  'pregnancy-negative': T.NegativePregnancyTestIcon,
  'sti-positive': T.PositiveSTITestIcon,
  'sti-negative': T.NegativeSTITestIcon,
};

const ALL_OPTIONS = TEST_SECTIONS.flatMap((s) => s.options);

export type TestsContentProps = {
  tests: TestsSection;
  onSetTestResult: (test: TestKey, result: TestResult | undefined) => void;
};

export const TestsContent = ({ tests, onSetTestResult }: TestsContentProps) => {
  const sectionItems = useMemo(
    () =>
      TEST_SECTIONS.map((section) => ({
        title: getTranslation(section.titleKey),
        items: section.options.map(
          ({ testKey, result, key }): BinaryIconGridItem => ({
            key,
            Icon: TEST_ICONS[key],
            label: getTranslation(TEST_RESULT_LABELS[key]),
            selected: tests[testKey] === result,
          }),
        ),
      })),
    [tests],
  );

  const handleToggle = (key: string) => {
    const option = ALL_OPTIONS.find((o) => o.key === key);
    if (!option) return;
    const { testKey, result } = option;
    onSetTestResult(testKey, tests[testKey] === result ? undefined : result);
  };

  return (
    <View>
      {sectionItems.map(({ title, items }) => (
        <View key={title} style={styles.section}>
          <Text style={styles.sectionLabel}>{title}</Text>
          <BinaryIconGrid items={items} onToggle={handleToggle} columns={2} />
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    marginBottom: 4,
  },
  sectionLabel: {
    marginTop: 8,
    marginBottom: 0,
    paddingHorizontal: 4,
    color: lightColors.black,
    fontFamily: fontFamily.regular,
    fontSize: 14,
    fontWeight: fontWeight.regular as '400',
  },
});

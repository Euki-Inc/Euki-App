import { BloodIcon } from '@/src/components/icons/BloodIcon';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, lineHeight } from '@/src/theme/fonts';
import { getTodayIsoDate } from '@/src/utils/datesHelper';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  FlatList,
  ListRenderItem,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { getTranslation } from '../translations/getTranslation';

const CARD_WIDTH = 240;
const CARD_HEIGHT = 220;
const CARD_PADDING = 24;
const TILE_GAP = 24;
const TILE_STRIDE = CARD_WIDTH + TILE_GAP;

export type SwipableTileData = {
  id: string;
  cycleDayLabel: string;
  date: string;
  /** Shown after the bleeding icon; omit to hide the bottom row */
  nextPeriodDate?: string;
  isBleeding?: boolean;
  isPredictedBleedingDay?: boolean;
};

export type SwipableTilesProps = {
  tiles: SwipableTileData[];
  /** Called when the centered tile changes after swipe */
  onCenteredIndexChange?: (index: number) => void;
  /** For FlatList stability when data is recreated */
  listKey?: string;
};

type TileCardProps = {
  item: SwipableTileData;
  isToday: boolean;
};

function getBorderColor({
  isToday,
  isBleeding,
  isPredictedBleedingDay,
}: {
  isToday: boolean;
  isBleeding: boolean;
  isPredictedBleedingDay: boolean;
}): string {
  if (isBleeding) {
    return lightColors.blededingColor;
  }
  if (isToday && isPredictedBleedingDay) {
    return lightColors.bleedingPredictedColor;
  }
  if (isToday) {
    return lightColors.primary;
  }
  return lightColors.primaryLighter;
}

function TileCard({ item, isToday }: TileCardProps) {
  const borderColor = getBorderColor({
    isToday,
    isBleeding: item.isBleeding === true,
    isPredictedBleedingDay: item.isPredictedBleedingDay === true,
  });
  const showNext = item.nextPeriodDate != null && item.nextPeriodDate !== '';

  return (
    <View style={[styles.card, { borderColor }]}>
      <View style={styles.cardInner}>
        <View style={styles.topBlock}>
          <View style={styles.cycleRow}>
            <Text style={styles.cycleDayText}>{item.cycleDayLabel}</Text>
          </View>
          <Text style={styles.dateText}>{item.date}</Text>
          {showNext && (
            <View style={styles.nextBlock}>
              <View style={styles.nextRow}>
                <Text style={styles.nextText}>{getTranslation('Home_NextPeriodDate')}</Text>
                <BloodIcon />
                <Text style={styles.nextText}>{item.nextPeriodDate}</Text>
              </View>
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

export function SwipableTiles({
  tiles,
  onCenteredIndexChange,
  listKey,
}: SwipableTilesProps) {
  const { width: windowWidth } = useWindowDimensions();
  const sidePad = Math.max(0, (windowWidth - CARD_WIDTH) / 2);

  const listRef = useRef<FlatList<SwipableTileData>>(null);
  /** After tiles load, scroll once so the latest date (last tile) is centered */
  const initialScrollToEndDoneRef = useRef(false);

  const [centeredIndex, setCenteredIndex] = useState(0);
  const onCenteredIndexChangeRef = useRef(onCenteredIndexChange);
  useEffect(() => {
    onCenteredIndexChangeRef.current = onCenteredIndexChange;
  }, [onCenteredIndexChange]);

  useEffect(() => {
    if (tiles.length === 0) {
      initialScrollToEndDoneRef.current = false;
      setCenteredIndex(0);
      return;
    }
    setCenteredIndex(i => Math.min(i, tiles.length - 1));
  }, [tiles.length]);

  useEffect(() => {
    initialScrollToEndDoneRef.current = false;
  }, [listKey]);

  const handleContentSizeChange = useCallback(() => {
    if (tiles.length === 0 || initialScrollToEndDoneRef.current) {
      return;
    }
    initialScrollToEndDoneRef.current = true;
    const last = tiles.length - 1;
    const offset = last * TILE_STRIDE;
    setCenteredIndex(last);
    onCenteredIndexChangeRef.current?.(last);
    requestAnimationFrame(() => {
      listRef.current?.scrollToOffset({ offset, animated: false });
    });
  }, [tiles.length]);

  const syncIndexFromOffset = useCallback(
    (offsetX: number) => {
      const next = Math.round(offsetX / TILE_STRIDE);
      const clamped = Math.max(0, Math.min(tiles.length - 1, next));
      setCenteredIndex(prev => {
        if (prev === clamped) return prev;
        onCenteredIndexChangeRef.current?.(clamped);
        return clamped;
      });
    },
    [tiles.length],
  );

  const handleScroll = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      syncIndexFromOffset(e.nativeEvent.contentOffset.x);
    },
    [syncIndexFromOffset],
  );

  const handleMomentumEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      syncIndexFromOffset(e.nativeEvent.contentOffset.x);
    },
    [syncIndexFromOffset],
  );

  const getItemLayout = useCallback(
    (_: unknown, index: number) => ({
      length: TILE_STRIDE,
      offset: TILE_STRIDE * index,
      index,
    }),
    [],
  );

  const contentContainerStyle = useMemo(
    () => [styles.listContent, { paddingHorizontal: sidePad }],
    [sidePad],
  );

  const todayIsoDate = useMemo(() => getTodayIsoDate(), []);

  const renderItem: ListRenderItem<SwipableTileData> = useCallback(
    ({ item }) => (
      <View style={styles.tileSlot}>
        <TileCard item={item} isToday={item.id === todayIsoDate} />
      </View>
    ),
    [todayIsoDate],
  );

  if (tiles.length === 0) {
    return null;
  }

  return (
    <View style={[styles.viewport, { height: CARD_HEIGHT }]}>
      <FlatList
        ref={listRef}
        key={listKey}
        data={tiles}
        keyExtractor={item => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={TILE_STRIDE}
        snapToAlignment="start"
        decelerationRate="fast"
        disableIntervalMomentum
        bounces={tiles.length > 1}
        getItemLayout={getItemLayout}
        contentContainerStyle={contentContainerStyle}
        onContentSizeChange={handleContentSizeChange}
        onScroll={handleScroll}
        onMomentumScrollEnd={handleMomentumEnd}
        scrollEventThrottle={16}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  viewport: {
    width: '100%',
    marginTop: 16,
    marginBottom: 16,
    overflow: 'hidden',
  },
  listContent: {
    alignItems: 'center',
  },
  tileSlot: {
    width: TILE_STRIDE,
    height: CARD_HEIGHT,
    justifyContent: 'center',
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    padding: CARD_PADDING,
    backgroundColor: lightColors.white,
    borderRadius: 24,
    borderWidth: 2,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  cardInner: {
    alignSelf: 'stretch',
    justifyContent: 'center',
    alignItems: 'center',
  },
  topBlock: {
    alignSelf: 'stretch',
    gap: 12,
    alignItems: 'flex-start',
  },
  cycleRow: {
    alignSelf: 'stretch',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cycleDayText: {
    alignSelf: 'stretch',
    textAlign: 'center',
    color: lightColors.black,
    fontSize: fontSize.sm,
    fontFamily: fontFamily.regular,
    lineHeight: lineHeight.sm,
  },
  dateText: {
    alignSelf: 'stretch',
    textAlign: 'center',
    color: lightColors.black,
    fontSize: fontSize.xl,
    fontFamily: fontFamily.medium,
    lineHeight: lineHeight.xl,
  },
  nextBlock: {
    alignSelf: 'stretch',
    alignItems: 'center',
    gap: 6,
  },
  nextRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  nextText: {
    color: lightColors.black,
    fontSize: fontSize.md,
    fontFamily: fontFamily.regular,
  },
});

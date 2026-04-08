import { HeaderLayout } from '@/src/components/layout/HeaderLayout';
import { SwipableTileData, SwipableTiles } from '@/src/components/SwipableTiles';
import React from 'react';

const tiles: SwipableTileData[] = [
    {
      id: '1',
      cycleDayLabel: 'Cycle day 21',
      date: 'Sun, Oct 26',
      nextPeriodDate: 'Oct 30',
    },
    {
      id: '2',
      cycleDayLabel: 'Cycle day 22',
      date: 'Mon, Oct 27',
      nextPeriodDate: 'Oct 30',
    },
  ];

export default function CycleScreen() {
    return (
        <HeaderLayout title="Home"  reminderButton={true} appointmentButton={true}>
            <SwipableTiles
                tiles={tiles}
                onCenteredIndexChange={index => {
                    // e.g. sync calendar / “today”
                }}
            />
        </HeaderLayout>
    );
}

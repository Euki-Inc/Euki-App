import { HeaderLayout } from '@/src/components/layout/HeaderLayout';
import React from 'react';
import { Text } from 'react-native';

export default function CycleScreen() {
    return (
        <HeaderLayout title="Home"  reminderButton={true} appointmentButton={true}>
            <Text>Home Screen</Text>
        </HeaderLayout>
    );
}

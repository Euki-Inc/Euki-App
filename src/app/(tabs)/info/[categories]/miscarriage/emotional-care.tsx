import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { miscarriageData } from '@/src/data/miscarriage-data';
import React from 'react';

const EmotionalCarePage = () => {
    const data = miscarriageData.items[1];
    return (
        <ScreenInfoPage data={data} />
    )
}

export default EmotionalCarePage;
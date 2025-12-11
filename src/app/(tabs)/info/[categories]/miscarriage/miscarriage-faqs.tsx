import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { miscarriageData } from '@/src/data/miscarriage-data';
import React from 'react';

const MiscarriageFAQsPage = () => {
    const data = miscarriageData.items[3];
    return (
        <ScreenInfoPage data={data} />
    )
}

export default MiscarriageFAQsPage;           
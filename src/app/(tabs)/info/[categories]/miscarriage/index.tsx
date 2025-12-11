import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { miscarriageData } from '@/src/data/miscarriage-data';
import React from 'react';

const MiscarriagePage = () => {
    const data = miscarriageData;
    return (
        <ScreenInfoPage data={data} />
    )
}

export default MiscarriagePage;
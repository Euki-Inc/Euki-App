import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { sexualityData } from '@/src/data/sexuality-data';
import React from 'react';

const SexualityPage = () => {
    const data = sexualityData;
    return (
        <ScreenInfoPage data={data} />
    )
}

export default SexualityPage;
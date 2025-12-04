import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { contraceptionData } from '@/src/data/contraception-data';
import React from 'react';

const CoercionPage = () => {
    const data = contraceptionData.sections[5];
    return (
        <ScreenInfoPage data={data} />
    )
}

export default CoercionPage;
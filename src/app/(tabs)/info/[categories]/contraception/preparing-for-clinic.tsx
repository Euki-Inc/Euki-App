import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { contraceptionData } from '@/src/data/contraception-data';
import React from 'react';

const PreparingForClinicPage = () => {
    const data = contraceptionData.sections[3];
    return (
        <ScreenInfoPage data={data} />
    )
}

export default PreparingForClinicPage;
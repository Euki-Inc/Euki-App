import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { contraceptionData } from '@/src/data/contraception-data';
import React from 'react';

const TakingAboutContraceptionPage = () => {
    const data = contraceptionData.sections[4];
    return (
        <ScreenInfoPage data={data} />
    )
}

export default TakingAboutContraceptionPage;
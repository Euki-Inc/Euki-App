import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { contraceptionData } from '@/src/data/contraception-data';
import React from 'react';

const WhatIfNoMethodWorksPage = () => {
    const data = contraceptionData.sections[6];
    return (
        <ScreenInfoPage data={data} />
    )
}

export default WhatIfNoMethodWorksPage;
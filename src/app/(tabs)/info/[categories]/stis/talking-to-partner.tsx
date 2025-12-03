
import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { stiData } from '@/src/data/sti-data';
import React from 'react';

const TalkingToPartnerPage = () => {
    const data = stiData.details?.subSections?.[2];
    return (
        <ScreenInfoPage data={data} />
    )
}

export default TalkingToPartnerPage;
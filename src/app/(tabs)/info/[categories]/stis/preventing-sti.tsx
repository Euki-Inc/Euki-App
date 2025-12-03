
import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { stiData } from '@/src/data/sti-data';
import React from 'react';

const PreventingStiPage = () => {
    const data = stiData.details?.subSections?.[1];
    return (
        <ScreenInfoPage data={data} />
    )
}

export default PreventingStiPage;
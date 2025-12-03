
import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { stiData } from '@/src/data/sti-data';
import React from 'react';

const ResourcesPage = () => {
    const data = stiData.details?.subSections?.[5];
    return (
        <ScreenInfoPage data={data} />
    )
}

export default ResourcesPage;        
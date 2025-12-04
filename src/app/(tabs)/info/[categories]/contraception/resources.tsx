import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { contraceptionData } from '@/src/data/contraception-data';
import React from 'react';

const ResourcesPage = () => {
    const data = contraceptionData.sections[7];
    return (
        <ScreenInfoPage data={data} />
    )
}

export default ResourcesPage;
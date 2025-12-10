import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { sexualityData } from '@/src/data/sexuality-data';
import React from 'react';

const ResourcesPage = () => {
    const data = sexualityData.items[4];
    return (
        <ScreenInfoPage data={data} />
    )
}

export default ResourcesPage;
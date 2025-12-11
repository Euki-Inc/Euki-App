import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { miscarriageData } from '@/src/data/miscarriage-data';
import React from 'react';

const SharedStoriesPage = () => {
    const data = miscarriageData.items[2];
    return (
        <ScreenInfoPage data={data} />
    )
}

export default SharedStoriesPage;
import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { abortionData } from '@/src/data/abortion-data';
import React from 'react';

const Resources = () => {
    const data = abortionData.details.subSections.find(section => section.title === "resources_title");
    return (
        <ScreenInfoPage data={data} />
    )
}

export default Resources;
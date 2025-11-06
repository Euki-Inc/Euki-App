import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { abortionData } from '@/src/data/abortion-data';
import React from 'react';

const Aftercare = () => {
    const data = abortionData.details.subSections.find(section => section.title === "post_abortion_care");
    return (
        <ScreenInfoPage data={data} />
    )
}

export default Aftercare;
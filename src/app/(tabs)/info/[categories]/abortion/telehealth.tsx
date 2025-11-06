import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { abortionData } from '@/src/data/abortion-data';
import React from 'react';

const Telehealth = () => {
    const data = abortionData.details.subSections.find(section => section.title === "telehealth");
    return (
        <ScreenInfoPage data={data} />
    )
}

export default Telehealth;
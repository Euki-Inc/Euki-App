import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { abortionData } from '@/src/data/abortion-data';
import React from 'react';

const AbortionStories = () => {
    const data = abortionData.details.subSections.find(section => section.title === "Info-Abortion-Info-Accordions_AbortionStoriesTitle");
    return (
        <ScreenInfoPage data={data} />
    )
}

export default AbortionStories;
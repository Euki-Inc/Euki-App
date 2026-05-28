import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { abortionData } from '@/src/data/abortion-data';
import React from 'react';

const AbortionLaws = () => {
    const data = abortionData.details.subSections.find(section => section.title === "Info-Abortion-Info-Accordions_AbortionLawsTitle");
    return (
        <ScreenInfoPage data={data} fromBookmark={true}/>
    )
}

export default AbortionLaws;
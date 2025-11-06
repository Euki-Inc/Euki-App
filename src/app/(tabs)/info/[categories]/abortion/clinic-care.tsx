import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { abortionData } from '@/src/data/abortion-data';
import React from 'react';

const ClinicCare = () => {
    const data = abortionData.details.subSections.find(section => section.title === "getting_care_clinic_title");
    return (
        <ScreenInfoPage data={data} />
    )
}

export default ClinicCare;
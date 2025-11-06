import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { abortionTypesData } from '@/src/data/abortion-data';
import React from 'react';

const MedicationAbortion = () => {
    return (
        <ScreenInfoPage data={abortionTypesData} />
    )
}

export default MedicationAbortion;
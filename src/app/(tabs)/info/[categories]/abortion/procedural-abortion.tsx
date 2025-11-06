import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { proceduralAbortionData } from '@/src/data/abortion-data';
import React from 'react';

const ProceduralAbortion = () => {
    return (
        <ScreenInfoPage data={proceduralAbortionData} />
    )
}

export default ProceduralAbortion;
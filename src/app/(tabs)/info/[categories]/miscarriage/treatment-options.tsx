import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { miscarriageData } from '@/src/data/miscarriage-data';
import React from 'react';

const TreatmentOptionsPage = () => {
    console.log("COME HERE TREATMENT OPTIONS PAGE")
    const data = miscarriageData.items[0];
    return (
        <ScreenInfoPage data={data} />
    )
}

export default TreatmentOptionsPage;
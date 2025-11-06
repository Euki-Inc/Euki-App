import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { abortionData } from '@/src/data/abortion-data';
import React from 'react';

const Payment = () => {
    const data = abortionData.details.subSections.find(section => section.title === "payment_abortion");
    return (
        <ScreenInfoPage data={data} />
    )
}

export default Payment;
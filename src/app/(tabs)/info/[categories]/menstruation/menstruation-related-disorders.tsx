import { menstruationData } from '@/src/data/menstruation-data';
import SectionDetailsScreen from '@/src/screens/SectionDetailsScreen/SectionDetailsScreen';
import React from 'react';

const MenstruationRelatedDisorders = () => {
    const data = menstruationData.sections.find(section => section.title === "Info-Menstruation-Accordions_DisordersTitle");

    return (
        <SectionDetailsScreen data={data} />
    )
}

export default MenstruationRelatedDisorders;
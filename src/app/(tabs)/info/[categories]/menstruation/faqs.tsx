import { menstruationData } from '@/src/data/menstruation-data';
import SectionDetailsScreen from '@/src/screens/SectionDetailsScreen/SectionDetailsScreen';
import React from 'react';


const Faqs = () => {
    const data = menstruationData.sections.find(section => section.title === "menstruation_faqs_title");
    return (
        <SectionDetailsScreen data={data}  />
    )
}

export default Faqs;
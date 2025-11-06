import { menstruationData } from '@/src/data/menstruation-data';
import SectionDetailsScreen from '@/src/screens/SectionDetailsScreen/SectionDetailsScreen';
import React from 'react';

const SymptomManagement = () => {
    const data = menstruationData.sections.find(section => section.title === "symptom_management");
    
    return (
        <SectionDetailsScreen data={data} />
    )
}

export default SymptomManagement;
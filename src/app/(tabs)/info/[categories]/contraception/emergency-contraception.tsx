import { contraceptionData } from '@/src/data/contraception-data';
import SectionDetailsScreen from '@/src/screens/SectionDetailsScreen/SectionDetailsScreen';
const EmergencyContraceptionPage = () => {
    const data = contraceptionData.sections[2].details?.subSections?.[0];
    return (
        <SectionDetailsScreen data={data} />
    )
}

export default EmergencyContraceptionPage;
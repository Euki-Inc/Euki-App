import { menstruationData } from '@/src/data/menstruation-data';
import SectionDetailsScreen from '@/src/screens/SectionDetailsScreen/SectionDetailsScreen';
const Faqs = () => {
    const data = menstruationData.sections.find(section => section.title === "Info-Menstruation-Accordions_MenstruationFAQsTitle");
    return (
        <SectionDetailsScreen data={data}  />
    )
}

export default Faqs;
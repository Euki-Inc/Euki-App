import { contraceptionData } from '@/src/data/contraception-data';
import SectionDetailsScreen from '@/src/screens/SectionDetailsScreen/SectionDetailsScreen';
const UnprotectedSexPage = () => {
    const data = contraceptionData.sections.find(section => section.title === "i_had_unprotected_sex");
    return (
        <SectionDetailsScreen data={data} />
    )
}

export default UnprotectedSexPage;
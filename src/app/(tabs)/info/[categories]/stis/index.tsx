// import { contraceptionData } from '@/src/data/contraception-data';
import { stiData } from '@/src/data/sti-data';
import SectionDetailsScreen from '@/src/screens/SectionDetailsScreen/SectionDetailsScreen';
const StisPage = () => {
    const data = stiData;
    return (
        <SectionDetailsScreen data={data} />
    )
}

export default StisPage;
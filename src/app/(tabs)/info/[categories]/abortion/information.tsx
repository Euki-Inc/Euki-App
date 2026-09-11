import { abortionData } from '@/src/data/abortion-data';
import SectionDetailsScreen from '@/src/screens/SectionDetailsScreen/SectionDetailsScreen';
const Information = () => {
    return (
        <SectionDetailsScreen data={abortionData} />
    )
}

export default Information;
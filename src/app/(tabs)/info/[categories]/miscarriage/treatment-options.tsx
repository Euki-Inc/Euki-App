import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { miscarriageData } from '@/src/data/miscarriage-data';
const TreatmentOptionsPage = () => {
    const data = miscarriageData.items[0];
    return (
        <ScreenInfoPage data={data} />
    )
}

export default TreatmentOptionsPage;
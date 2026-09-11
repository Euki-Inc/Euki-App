import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { pregnancyData } from '@/src/data/pregnancy-data';
const AdoptionPage = () => {
    const data = pregnancyData.items[1];
    return (
        <ScreenInfoPage data={data} />
    )
}

export default AdoptionPage;
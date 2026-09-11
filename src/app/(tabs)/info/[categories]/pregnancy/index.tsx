import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { pregnancyData } from '@/src/data/pregnancy-data';
const PregnancyPage = () => {
    const data = pregnancyData;
    return (
        <ScreenInfoPage data={data} />
    )
}

export default PregnancyPage;
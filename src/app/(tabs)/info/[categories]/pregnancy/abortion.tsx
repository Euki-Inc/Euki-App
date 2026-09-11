import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { pregnancyData } from '@/src/data/pregnancy-data';
const AbortionPage = () => {
    const data = pregnancyData.items[2];
    return (
        <ScreenInfoPage data={data} />
    )
}

export default AbortionPage;
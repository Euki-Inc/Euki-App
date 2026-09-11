import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { pregnancyData } from '@/src/data/pregnancy-data';
const UnsurePage = () => {
    const data = pregnancyData.items[3];
    return (
        <ScreenInfoPage data={data} />
    )
}

export default UnsurePage;
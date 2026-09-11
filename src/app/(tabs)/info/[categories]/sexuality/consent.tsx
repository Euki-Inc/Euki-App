import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { sexualityData } from '@/src/data/sexuality-data';
const ConsentPage = () => {
    const data = sexualityData.items[1];
    return (
        <ScreenInfoPage data={data} />
    )
}

export default ConsentPage;
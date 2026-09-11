import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { sexualityData } from '@/src/data/sexuality-data';
const SexLifePage = () => {
    const data = sexualityData.items[3];
    return (
        <ScreenInfoPage data={data} />
    )
}

export default SexLifePage;
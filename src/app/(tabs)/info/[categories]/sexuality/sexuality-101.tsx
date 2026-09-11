import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { sexualityData } from '@/src/data/sexuality-data';
const Sexuality101Page = () => {
    const data = sexualityData.items[0];
    return (
        <ScreenInfoPage data={data} />
    )
}

export default Sexuality101Page;
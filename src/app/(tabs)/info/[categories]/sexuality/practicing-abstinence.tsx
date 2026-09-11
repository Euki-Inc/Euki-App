import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { sexualityData } from '@/src/data/sexuality-data';
const PracticingAbstinencePage = () => {
    const data = sexualityData.items[2];
    return (
        <ScreenInfoPage data={data} />
    )
}

export default PracticingAbstinencePage;
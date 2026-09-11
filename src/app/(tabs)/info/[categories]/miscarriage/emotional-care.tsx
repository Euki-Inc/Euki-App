import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { miscarriageData } from '@/src/data/miscarriage-data';
const EmotionalCarePage = () => {
    const data = miscarriageData.items[1];
    return (
        <ScreenInfoPage data={data} />
    )
}

export default EmotionalCarePage;
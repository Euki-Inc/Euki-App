import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { miscarriageData } from '@/src/data/miscarriage-data';
const MiscarriagePage = () => {
    const data = miscarriageData;
    return (
        <ScreenInfoPage data={data} />
    )
}

export default MiscarriagePage;
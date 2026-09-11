
import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { stiData } from '@/src/data/sti-data';
const StiFaqsPage = () => {
    const data = stiData.details?.subSections?.[3];
    return (
        <ScreenInfoPage data={data} />
    )
}

export default StiFaqsPage;

import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { stiData } from '@/src/data/sti-data';
const ResourcesPage = () => {
    const data = stiData.details?.subSections?.[5];
    return (
        <ScreenInfoPage data={data} />
    )
}

export default ResourcesPage;        
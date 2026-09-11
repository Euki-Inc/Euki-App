import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { contraceptionData } from '@/src/data/contraception-data';
const ResourcesPage = () => {
    const data = contraceptionData.sections[7];
    return (
        <ScreenInfoPage data={data} />
    )
}

export default ResourcesPage;
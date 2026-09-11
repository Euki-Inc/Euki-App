
import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { stiData } from '@/src/data/sti-data';
const GettingTestedPage = () => {
    const data = stiData.details?.subSections?.[2];
    return (
        <ScreenInfoPage data={data} />
    )
}

export default GettingTestedPage;
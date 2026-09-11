import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { abortionData } from '@/src/data/abortion-data';
const SelfManagedAbortion = () => {
    const data = abortionData.details.subSections.find(section => section.title === "self_managed_abortion_title");
    return (
        <ScreenInfoPage data={data} />
    )
}

export default SelfManagedAbortion;
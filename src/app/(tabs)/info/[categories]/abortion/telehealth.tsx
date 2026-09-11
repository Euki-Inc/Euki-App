import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { abortionData } from '@/src/data/abortion-data';
const Telehealth = () => {
    const data = abortionData.details.subSections.find(section => section.title === "telehealth");
    return (
        <ScreenInfoPage data={data} />
    )
}

export default Telehealth;
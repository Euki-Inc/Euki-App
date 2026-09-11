import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { abortionData } from '@/src/data/abortion-data';
const AbortionStories = () => {
    const data = abortionData.details.subSections.find(section => section.title === "Info-Abortion-Info-Accordions_AbortionStoriesTitle");
    return (
        <ScreenInfoPage data={data} />
    )
}

export default AbortionStories;
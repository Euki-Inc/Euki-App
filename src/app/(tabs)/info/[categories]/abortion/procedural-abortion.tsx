import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { proceduralAbortionData } from '@/src/data/abortion-data';
const ProceduralAbortion = () => {
    return (
        <ScreenInfoPage data={proceduralAbortionData} />
    )
}

export default ProceduralAbortion;
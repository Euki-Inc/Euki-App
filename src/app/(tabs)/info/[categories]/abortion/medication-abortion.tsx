import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { abortionTypesData } from '@/src/data/abortion-data';
const MedicationAbortion = () => {
    return (
        <ScreenInfoPage data={abortionTypesData} />
    )
}

export default MedicationAbortion;
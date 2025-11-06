import { ScreenInfoPage } from '@/src/components/layout/ScreenInfo';
import { menstruationData } from '@/src/data/menstruation-data';
import React from 'react';

const Resources = () => {
  const data = menstruationData.sections.find(section => section.title === "resources");

    return (
        <ScreenInfoPage data={data} />
    )
}

export default Resources;
import { stiList } from '@/src/data/sti-data';
import STIDetailPage from '@/src/screens/STIDetail';
import { useGlobalSearchParams } from 'expo-router';
import React from 'react';


const STITypesDetailPage = () => {
  const { type } = useGlobalSearchParams();
  const data = stiList.find(sti => sti.title === type);

    return (
        <STIDetailPage data={data} />
    )
}

export default STITypesDetailPage;
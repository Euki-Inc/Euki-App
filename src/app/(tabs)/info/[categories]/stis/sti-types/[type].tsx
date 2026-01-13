import { stiList } from '@/src/data/sti-data';
import STIDetailPage from '@/src/screens/STIDetail';
import { useGlobalSearchParams } from 'expo-router';
import React from 'react';


const STITypesDetailPage = () => {
  const { type } = useGlobalSearchParams();
  console.log("STI TYPES DETAIL PAGE TYPE", type)
  const data = stiList.find(sti => sti.title === type);
  console.log("STI TYPES DETAIL PAGE DATA", data)
    return (
        <STIDetailPage data={data} />
    )
}

export default STITypesDetailPage;
import { contraceptionData } from '@/src/data/contraception-data';
import ContraceptionMethodDetailPage from '@/src/screens/ContraceptionMethodDetail';
import { useGlobalSearchParams } from 'expo-router';
import React from 'react';

const MethodDetailPage = () => {
  const { method, fromQuiz } = useGlobalSearchParams();

  const methodsData = contraceptionData.sections[1]; 
  const methodData = methodsData.details?.products?.find(p => p.id === parseInt(method as string));
  const bookmarkData = {
        title: methodData?.title,
        description: methodData?.details?.description || '',
        route: 'ContraceptionMethodDetail',
        params: {
          methodId: parseInt(method as string),
          backTitle: 'contraception',
          mainImage: methodData?.image
        }
  }
  
  return (
    <ContraceptionMethodDetailPage methodId={parseInt(method as string)} fromQuiz={fromQuiz as boolean} />
  );
};

export default MethodDetailPage;
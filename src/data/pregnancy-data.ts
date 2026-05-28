export const pregnancyData = {
    title: 'Info-Pregnancy_PregnancyHeader',
      backTitle: 'Global-NavBar_InfoLabel',
      mainImage: require('@/src/assets/images/pregnancyIcon.png'),
      content: 'Info-Pregnancy_PregnancyContent',
      items: [
        {
          id: 1,
          title: 'Info-Pregnancy-Accordions_ParentingTitle',
          isExpandable: false,
          route: '/(tabs)/info/[categories]/pregnancy/parenting',
          details: {
              headerTitle: 'Info-Pregnancy-Accordions_ParentingTitle',
              backTitle: 'Info-Pregnancy_PregnancyHeader',
              mainImage: '@/src/assets/images/pregnancyIcon.png',
              description: 'Info-Pregnancy-Accordions_ParentingContent',
              links: [
                {
                  text: 'National Parenting Center',
                  url: 'https://nationalparentingcenter.com/'
                },
                {
                  text: 'National Parent Helpline',
                  url: 'http://www.nationalparenthelpline.org/cgi-sys/suspendedpage.cgi'
                },
                {
                  text: 'Strong Families Network',
                  url: 'https://forwardtogether.org/programs/strong-families-network/'
                },
              ]
          }
        },
        {
          id: 2,
          title: 'Info-Pregnancy-Accordions_AdoptionTitle',
          isExpandable: false,
          route: '/(tabs)/info/[categories]/pregnancy/adoption',
          details: {
            headerTitle: 'Info-Pregnancy-Accordions_AdoptionTitle',
            backTitle: 'Info-Pregnancy_PregnancyHeader',
            mainImage: '@/src/assets/images/pregnancyIcon.png',
            description: 'Info-Pregnancy-Accordions_AdoptionContent',
            links: [
              {
                text: 'Adoption Connection',
                url: 'https://adoptionconnection.jfcs.org/'
              },
              {
                text: 'Friends in Adoption',
                url: 'https://www.friendsinadoption.org/'
              },
              {
                text: 'Pact: An Adoption Alliance',
                url: 'https://pactadopt.org/'
              },
              {
                text: 'Open Adoption & Family Services',
                url: 'https://openadopt.org/'
              },
              {
                text: 'Adoptions Together',
                url: 'https://pathsforfamilies.org/'
              },
              {
                text: 'Choice Network',
                url: 'https://justchoice.org/'
              },
              {
                text: 'aquí',
                url: 'https://adoptionconnection.jfcs.org/adoption-stories/'
              },
            ]
          }
        },
        {
          id: 3,
          title: 'Info-Pregnancy-Accordions_AbortionTitle',
          isExpandable: false,
          route: '/(tabs)/info/[categories]/pregnancy/abortion',
          details: {
            headerTitle: 'Info-Pregnancy-Accordions_AbortionTitle',
            backTitle: 'Info-Pregnancy_PregnancyHeader',
            mainImage: '@/src/assets/images/pregnancyIcon.png',
            description: 'Info-Pregnancy-Accordions_AbortionContent',
          }
        },
        {
          id: 4,
          title: 'Info-Pregnancy-Accordions_UnsureTitle',
          isExpandable: false,
          route: '/(tabs)/info/[categories]/pregnancy/unsure',
          details: {
            headerTitle: 'Info-Pregnancy-Accordions_UnsureTitle',
            backTitle: 'Info-Pregnancy_PregnancyHeader', 
            mainImage: '@/src/assets/images/pregnancyIcon.png',
            description: 'Info-Pregnancy-Accordions_UnsureContent',
            links: [
              {
                text: 'Pregnancy Options Workbook',
                url: 'https://www.pregnancyoptions.info/'
              },
              {
                text: 'A Guide to Making the Right Decision for You',
                url: 'https://5aa1b2xfmfh2e2mk03kk8rsx-wpengine.netdna-ssl.com/wp-content/uploads/pregnancy_guide_english.pdf'
              },
            ]
          }
        },
        {
          id: 5,
          title: 'Info-Pregnancy-Accordions_CoercionTitle',
          isExpandable: false,
          route: '/(tabs)/info/[categories]/pregnancy/more-info',
          details: {
            headerTitle: 'Info-Pregnancy-Accordions_CoercionTitle',
            backTitle: 'Info-Pregnancy_PregnancyHeader',
            mainImage: '@/src/assets/images/pregnancyIcon.png',
            description: 'Info-Pregnancy-Accordions_CoercionContent',
          }
        }
      ]
  }
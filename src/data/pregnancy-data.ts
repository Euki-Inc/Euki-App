export const pregnancyData = {
    title: 'pregnancy_options',
      backTitle: 'nav_info',
      mainImage: require('@/src/assets/images/pregnancyIcon.png'),
      content: 'pregnancy_options_content',
      items: [
        {
          id: 1,
          title: 'pregnancy_parenting',
          isExpandable: false,
          route: '/(tabs)/info/[categories]/pregnancy/parenting',
          details: {
              headerTitle: 'pregnancy_parenting',
              backTitle: 'pregnancy_options',
              mainImage: '@/src/assets/images/pregnancyIcon.png',
              description: 'pregnancy_parenting_content',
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
          title: 'pregnancy_adoption',
          isExpandable: false,
          route: '/(tabs)/info/[categories]/pregnancy/adoption',
          details: {
            headerTitle: 'pregnancy_adoption',
            backTitle: 'pregnancy_options',
            mainImage: '@/src/assets/images/pregnancyIcon.png',
            description: 'pregnancy_adoption_content',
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
          title: 'pregnancy_abortion',
          isExpandable: false,
          route: '/(tabs)/info/[categories]/pregnancy/abortion',
          details: {
            headerTitle: 'pregnancy_abortion',
            backTitle: 'pregnancy_options',
            mainImage: '@/src/assets/images/pregnancyIcon.png',
            description: 'pregnancy_abortion_content',
          }
        },
        {
          id: 4,
          title: 'pregnancy_im_unsure',
          isExpandable: false,
          route: '/(tabs)/info/[categories]/pregnancy/unsure',
          details: {
            headerTitle: 'pregnancy_im_unsure',
            backTitle: 'pregnancy_options', 
            mainImage: '@/src/assets/images/pregnancyIcon.png',
            description: 'pregnancy_im_unsure_content',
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
          title: 'pregnancy_more_info',
          isExpandable: false,
          route: '/(tabs)/info/[categories]/pregnancy/more-info',
          details: {
            headerTitle: 'pregnancy_more_info',
            backTitle: 'pregnancy_options',
            mainImage: '@/src/assets/images/pregnancyIcon.png',
            description: 'pregnancy_more_info_content',
          }
        }
      ]
  }
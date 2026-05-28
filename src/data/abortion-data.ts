export type AbortionKeys =
    | 'Info-Abortion-Info-Accordions_AbortionTypesTitle'
    | 'Info-Abortion-Info-Accordions_AbortionFAQsTitle'
    | 'getting_care_clinic'
    | 'telehealth'
    | 'self_managed_abortion'
    | 'abortion_stories'
    | 'payment_abortion'
    | 'Info-Abortion-Info-Accordions_AbortionLawsTitle'
    | 'resources';

export const abortionData = {
    title: 'knowledge_base_title',
    backTitle: 'Info-Abortion_AbortionCardLabel',
    mainImage: '@/src/assets/images/abortion_sec_1.png',
    description: 'knowledge_base_content',
    route: '/(tabs)/info/[categories]/abortion/information',
    details: {
      title: 'knowledge_base_title',
      image: require('@/src/assets/images/abortion_sec_1.png'),
      description: 'knowledge_base_content',
      subSections: [
        {
          id: 1,
          title: 'Info-Abortion-Info-Accordions_AbortionTypesTitle',
          isExpandable: false,
          route: '/(tabs)/info/[categories]/abortion/abortion-types',
            routeParams: {
              headerTitle: 'Info-Abortion-Info-Accordions_AbortionTypesTitle',
              backTitle: 'Global-NavBar_InfoLabel',
              mainImage: '@/src/assets/images/abortion_sec_1.png',
              description: 'Info-Abortion-Info-Accordions_AbortionTypesContent',
              source: 'Centers for Disease Control',
            }
        },
        {
          id: 2,
          title: 'Info-Abortion-Info-Accordions_AbortionFAQsTitle',
          isExpandable: false,
          details: {
            headerTitle: 'Info-Abortion-Info-Accordions_AbortionFAQsTitle',
            image: require('@/src/assets/images/abortion_sec_1.png'),
            description: 'Info-Abortion-Info-Accordions_AbortionFAQsContent',
            source: 'National Abortion Federation', // TODO: Add translation
            links: [
              {
                text: 'recursos',
              }
            ],
          },
          items: [
            {
              id: 1,
              title: 'Info-Abortion-Info-Accordions_AbortionFAQsSubaccordion1',
              content: 'Info-Abortion-Info-Accordions_AbortionFAQsSubaccordion1Content',
              isExpandable: true,
            },
            {
              id: 2,
              title: 'Info-Abortion-Info-Accordions_AbortionFAQsSubaccordion2',
              content: 'Info-Abortion-Info-Accordions_AbortionFAQsSubaccordion2Content',
              isExpandable: true,
            },
            {
              id: 3,
              title: 'Info-Abortion-Info-Accordions_AbortionFAQsSubaccordion3',
              content: 'Info-Abortion-Info-Accordions_AbortionFAQsSubaccordion3Content',
              isExpandable: true,
            },
            {
              id: 4,
              title: 'Info-Abortion-Info-Accordions_AbortionFAQsSubaccordion4',
              content: 'Info-Abortion-Info-Accordions_AbortionFAQsSubaccordion4Content',
              isExpandable: true,
            },

            {
              id: 5,
              title: 'Info-Abortion-Info-Accordions_AbortionFAQsSubaccordion5',
              content: 'Info-Abortion-Info-Accordions_AbortionFAQsSubaccordion5Content',
              isExpandable: true,
            },

            {
              id: 6,
              title: 'Info-Abortion-Info-Accordions_AbortionFAQsSubaccordion6',
              content: 'Info-Abortion-Info-Accordions_AbortionFAQsSubaccordion6Content',
              isExpandable: true,
            },
          ],
          route: '/(tabs)/info/[categories]/abortion/abortion-faqs',
        },
        {
          id: 3,
          title: 'getting_care_clinic_title',
          isExpandable: false,
          route: '/(tabs)/info/[categories]/abortion/clinic-care',
          details: {
            headerTitle: 'getting_care_clinic_title',
            image: require('@/src/assets/images/abortion_sec_1.png'),
            // description: 'getting_care_clinic_content',
            // source: 'National Abortion Federation', // TODO: Add translation
            links: [
              {
                text: 'recursos',
              }
            ],
          },
          items: [
            {
              id: 1,
              title: 'getting_care_clinic_subheading_1',
              content: 'getting_care_clinic_content_1',
              isExpandable: true,
            },
            {
              id: 2,
              title: 'getting_care_clinic_subheading_2',
              content: 'getting_care_clinic_content_2',
              isExpandable: true,
            },
            {
              id: 3,
              title: 'getting_care_clinic_subheading_3',
              content: 'getting_care_clinic_content_3',
              isExpandable: true,
            },
            {
              id: 4,
              title: 'getting_care_clinic_subheading_4',
              content: 'getting_care_clinic_content_4',
              isExpandable: true,
            },
            {
              id: 5,
              title: 'getting_care_clinic_subheading_5',
              content: 'getting_care_clinic_content_5',
              isExpandable: true,
            },
            

          ],
          routeParams: {
            headerTitle: 'getting_care_clinic_title',
            backTitle: 'Info-Abortion_AbortionCardLabel',
            mainImage: '@/src/assets/images/abortion_sec_1.png',

            links: [
              {
                text: 'National Abortion Federation',
                url: 'https://prochoice.org/'
              },
              {
                text: 'Federación Nacional del Aborto',
                url: 'https://prochoice.org/'
              },
              {
                text: 'Planned Parenthood',
                url: 'https://www.plannedparenthood.org/'
              },
              {
                text: 'Abortion Care Network',
                url: 'https://www.abortioncarenetwork.org/'
              },
              {
                text: 'I Need an A',
                url: 'https://www.ineedana.org/'
              },
              
              
            ]
          }
        },
        {
          id: 4,
          title: 'telehealth',
          isExpandable: false,
          content: 'telehealth_content',
          details: {
            headerTitle: 'telehealth',
            image: require('@/src/assets/images/abortion_sec_1.png'),
            description: 'telehealth_content',
            // source: 'National Abortion Federation', // TODO: Add translation
            links: [
              {
                text: 'recursos',
              },
            ]
          },
          route: '/(tabs)/info/[categories]/abortion/telehealth',
          routeParams: {
            headerTitle: 'telehealth',
            backTitle: 'Global-NavBar_InfoLabel',
            mainImage: '@/src/assets/images/abortion_sec_1.png',
            description: 'telehealth_content',
          }
        },
        {
          id: 5,
          title: 'self_managed_abortion_title',
          isExpandable: false,
          route: '/(tabs)/info/[categories]/abortion/self-managed-abortion',
          details: {
            headerTitle: 'self_managed_abortion_title',
            image: require('@/src/assets/images/abortion_sec_1.png'),
            description: 'self_managed_abortion_content',
            source: 'National Abortion Federation', // TODO: Add translation
            links: [
              {
                text: 'línea directa de Repro Legal',
                url: 'https://www.reprolegalhelpline.org/sma-contact-the-helpline/'
              },
              {
                text: 'Repro Legal Helpline',
                url: 'https://www.reprolegalhelpline.org/sma-contact-the-helpline/'
              },
              {
                text: 'Abortion On Our Own Terms',
                url: 'https://abortiononourownterms.org/'
              },
              {
                text: 'Aborto en nuestros propios términos',
                url: 'https://abortiononourownterms.org/'
              },
              
              
            ]
          },
          routeParams: {
            headerTitle: 'self_managed_abortion_title',
            backTitle: 'Global-NavBar_InfoLabel',
            mainImage: '@/src/assets/images/abortion_sec_1.png',
            description: 'self_managed_abortion_content',
          }
        },
        {
          id: 6,
          title: 'Info-Abortion-Info-Accordions_AbortionStoriesTitle',
          isExpandable: false,
          route: '/(tabs)/info/[categories]/abortion/abortion-stories',
          details: {
            headerTitle: 'Info-Abortion-Info-Accordions_AbortionStoriesTitle',
            image: require('@/src/assets/images/abortion_sec_1.png'),
            description: 'Info-Abortion-Info-Accordions_AbortionStoriesContent',// TODO: Add translation
            links: [
              {
                text: 'internet',
                url: 'https://wetestify.org/'
              },
              {
                text: 'online',
                url: 'https://wetestify.org/'
              },
              {
                text: 'Aimee.',
                url: 'https://wetestify.org/storytellers/aimee'
              },
              {
                text: 'Jack.',
                url: 'https://wetestify.org/storytellers/jack-quemi'
              },
              
              {
                text: 'We Testify',
                url: 'https://wetestify.org/'
              },
              {
                text: 'Podcast Los Diarios del Aborto',
                url: 'http://theabortiondiary.com/'
              },
              {
                text: 'Podcast Los Diarios del Aborto',
                url: 'http://theabortiondiary.com/'
              },
              {
                text: 'Podcast Los Diarios del Aborto',
                url: 'https://www.theabortiondiary.com/el-diario-del-aborto'
              },
              {
                text: 'Project Voice',
                url: 'http://www.projectvoice.org/'
              },
              {
                text: '1 in 3 campaign',
                url: 'http://www.1in3campaign.org/'
              },
              {
                text: 'Ending a Wanted Pregnancy',
                url: 'https://endingawantedpregnancy.com/'
              },
              {
                text: 'Shout Your Abortion',
                url: 'https://shoutyourabortion.com/abortion-stories/'
              },
              
            ]
          },
          items: [
            {
              id: 1,
              title: 'Info-Abortion-Info-Accordions_AbortionStoriesSubaccordion1',
              content: 'Info-Abortion-Info-Accordions_AbortionStoriesSubaccordion1Content',
              isExpandable: true,
            },
            {
              id: 2,
              title: 'Info-Abortion-Info-Accordions_AbortionStoriesSubaccordion2',
              content: 'Info-Abortion-Info-Accordions_AbortionStoriesSubaccordion2Content',
              isExpandable: true,
            },
            {
              id: 3,
              title: 'Info-Abortion-Info-Accordions_AbortionStoriesSubaccordion3',
              content: 'Info-Abortion-Info-Accordions_AbortionStoriesSubaccordion3Content',
              isExpandable: true,
            },
            {
              id: 4,
              title: 'Info-Abortion-Info-Accordions_AbortionStoriesSubaccordion4',
              content: 'Info-Abortion-Info-Accordions_AbortionStoriesSubaccordion4Content',
              isExpandable: true,
            },
            {
              id: 5,
              title: 'Info-Abortion-Info-Accordions_AbortionStoriesSubaccordion5',
              content: 'Info-Abortion-Info-Accordions_AbortionStoriesSubaccordion5Content',
              isExpandable: true,
            },
            {
              id: 6,
              title: 'Info-Abortion-Info-Accordions_AbortionStoriesSubaccordion6',
              content: 'Info-Abortion-Info-Accordions_AbortionStoriesSubaccordion6Content',
              isExpandable: true,
            },

          ],
          routeParams: {
            headerTitle: 'Info-Abortion-Info-Accordions_AbortionStoriesTitle',
            backTitle: 'Global-NavBar_InfoLabel',
            mainImage: '@/src/assets/images/abortion_sec_1.png',
            description: 'Info-Abortion-Info-Accordions_AbortionStoriesContent',
          }
        },
        {
          id: 7,
          title: 'payment_abortion',
          isExpandable: false,
          route: '/(tabs)/info/[categories]/abortion/payment',
          items: [
            {
              id: 1,
              title: 'payment_subheading_1',
              content: 'payment_content_1',
              isExpandable: true,
            },
            {
              id: 2,
              title: 'payment_subheading_2',
              content: 'payment_content_2',
              isExpandable: true,
            },
            {
              id: 3,
              title: 'payment_subheading_3',
              content: 'payment_content_3',
              isExpandable: true,
            }
          ],
          details: {
            headerTitle: 'payment_abortion',
            image: require('@/src/assets/images/abortion_sec_1.png'), // TODO: Add translation
            links: [
              {
                text: 'abortion fund',
                url: 'https://abortionfunds.org/'
              },
              {
                text: 'fondos de aborto',
                url: 'https://abortionfunds.org/'
              },
              {
                text: 'abortion fund',
                url: 'https://abortionfunds.org/'
              },  
              {
                text: 'fondo para abortos',
                url: 'https://abortionfunds.org/'
              },
              {
                text: 'National Abortion Federation',
                url: 'https://prochoice.org/'
              },
              {
                text: 'National Network of Abortion Funds',
                url: 'https://www.abortionfunds.org/'
              },
              {
                text: 'La Red Nacional de Fondos de Aborto',
                url: 'https://www.abortionfunds.org/'
              },
            ]
          },
          routeParams: {
            headerTitle: 'payment_abortion',
            backTitle: 'Global-NavBar_InfoLabel',
            mainImage: '@/assets/images/abortion_sec_1.png',
          }
        },
        {
          id: 8,
          title: 'post_abortion_care',
          isExpandable: false,
          route: '/(tabs)/info/[categories]/abortion/aftercare',
          details: {
            headerTitle: 'post_abortion_care',
            image: require('@/src/assets/images/abortion_sec_1.png'),
            links: [
              {
                text: 'línea directa de abortos espontáneos',
                url: 'https://mahotline.org/'
              },
              {
                text: 'Miscarriage and Abortion hotline',
                url: 'https://mahotline.org/'
              },
              {
                text: 'línea directa de Repro Legal',
                url: 'https://www.reprolegalhelpline.org/sma-contact-the-helpline/'
              },
              {
                text: 'Repro Legal Helpline',
                url: 'https://www.reprolegalhelpline.org/sma-contact-the-helpline/'
              },
              {
                text: 'Leer historias',
                url: 'https://wetestify.org/'
              },
              {
                text: 'Reading stories',
                url: 'https://wetestify.org/'
              },
              {
                text: 'National Abortion Federation',
                url: 'https://prochoice.org/'
              },
              {
                text: 'All-Options',
                url: 'https://www.all-options.org/'
              },
              {
                text: 'We Testify',
                url: 'https://wetestify.org/'
              },
              {
                text: '1 in 3 campaign',
                url: 'http://www.1in3campaign.org/'
              }
            ],
          },
          items: [
            {
              id: 1,
              title: 'post_abortion_subheading_1',
              content: 'post_abortion_content_1',
              isExpandable: true,
            },
            {
              id: 2,
              title: 'post_abortion_subheading_2',
              content: 'post_abortion_content_2',
              isExpandable: true,
            },
            {
              id: 3,
              title: 'post_abortion_subheading_3',
              content: 'post_abortion_content_3',
              isExpandable: true,
            },
            {
              id: 4,
              title: 'post_abortion_subheading_4',
              content: 'post_abortion_content_4',
              isExpandable: true,
            },
            {
              id: 5,
              title: 'post_abortion_subheading_5',
              content: 'post_abortion_content_5',
              isExpandable: true,
            },
            {
              id: 6,
              title: 'post_abortion_subheading_6',
              content: 'post_abortion_content_6',
              isExpandable: true,
            },

          ],
          routeParams: {
            headerTitle: 'post_abortion_care',
            backTitle: 'Global-NavBar_InfoLabel',
            mainImage: '@/assets/images/abortion_sec_1.png',
          }
        },
        {
          id: 9,
          title: 'Info-Abortion-Info-Accordions_AbortionLawsTitle',
          isExpandable: false,
          route: '/(tabs)/info/[categories]/abortion/abortion-laws',
          details: {
            headerTitle: 'Info-Abortion-Info-Accordions_AbortionLawsTitle',
            image: require('@/src/assets/images/abortion_sec_1.png'),
            description: 'Info-Abortion-Info-Accordions_AbortionLawsContent',
            links: [
              {
                text: 'Center for Reproductive Rights',
                url: 'https://reproductiverights.org/maps/abortion-laws-by-state/'
              },
              {
                text: 'Pregnancy Justice',
                url: 'https://www.nationaladvocatesforpregnantwomen.org/'
              },
              {
                text: 'Repro Legal Hotline',
                url: 'https://www.reprolegalhelpline.org/'
              },
              {
                text: 'línea directa de Repro Legal',
                url: 'https://www.reprolegalhelpline.org/'
              },
              {
                text: 'Repro Legal Defense Fund',
                url: 'https://reprolegaldefensefund.org/'
              },
              {
                text:'Repro Legal Helpline',
                url: 'https://www.reprolegalhelpline.org/'
              },
              {
                text: 'parental involvement laws',
                url: 'https://www.reprolegalhelpline.org/abortion-laws-by-state/'
              },
              {
                text: 'leyes de intervención de los padres',
                url: 'https://www.reprolegalhelpline.org/abortion-laws-by-state/'
              },
            ]
          },
          items: [
            {
              id: 1,
              title: 'counseling requirements_dropdown',
              content: 'counseling requirements_copy',
              isExpandable: true,
            },
            {
              id: 2,
              title: 'judicial bypass_dropdown',
              content: 'judicial bypass_copy',
              isExpandable: true,
            },
            {
              id: 3,
              title: 'legal risk_dropdown',
              content: 'Info-Abortion-Info-Accordions_AbortionLawsSubaccordion3Content',
              isExpandable: true,
            },
            {
              id: 4,
              title: 'Info-Abortion-Info-Accordions_AbortionLawsSubaccordion4',
              content: 'Info-Abortion-Info-Accordions_AbortionLawsSubaccordion4Content',
              isExpandable: true,
            },
            {
              id: 5,
              title: 'waiting periods_dropdown',
              content: 'waiting periods_copy',
              isExpandable: true,
            },
            {
              id: 6,
              title: 'shield laws_dropdown',
              content: 'shield laws_copy',
              isExpandable: true,
            }
          ],
          routeParams: {
            headerTitle: 'Info-Abortion-Info-Accordions_AbortionLawsTitle',
            backTitle: 'Global-NavBar_InfoLabel',
            mainImage: '@/assets/images/abortion_sec_1.png',
            description: 'Info-Abortion-Info-Accordions_AbortionLawsContent',
            source: 'If\/When\/How',
          }
        },
        {
          id: 10,
          title: 'resources_title',
          isExpandable: false,
          route: '/(tabs)/info/[categories]/abortion/resources',
          details: {
            headerTitle: 'resources_title',
            image: require('@/src/assets/images/abortion_sec_1.png'),
            description: 'resources_description',
            links: [
              {
               text: 'I Need an A',
               url: 'https://www.ineedana.org/'
              },
              {
               text: 'I Need an A',
               url: 'https://www.ineedana.org/'
              },
              {
               text: 'SASS',
               url: 'https://abortionpillinfo.org/'
              },
              {
               text: 'How to Use the Abortion Pill',
               url: 'https://abortionpillinfo.org/'
              },
              {
               text: 'Women Help Women',
               url: 'https://www.womenhelp.org/'
              },
              {
               text: 'Women on Web',
               url: 'https://www.womenonwaves.org/'
              },
              {
               text: 'Aid Access',
               url: 'https://www.aidaccess.org/'
              },
              {
               text: 'Repro Legal Helpline',
               url: 'https://www.reprolegalhelpline.org/'
              },
              {
               text: 'Miscarriage and Abortion Hotline',
               url: 'https://mahotline.org/'
              },
              {
               text: 'World Health Organization',
               url: 'https://www.who.int/'
              },
              {
               text: "Reddit's abortion forum",
               url: 'https://www.reddit.com/r/Abortion/'
              },
              {
               text: "Online Abortion Resource Support",
               url: 'https://www.abortionsquad.org/'
              },
              {
               text: 'Abortion on Demand',
               url: 'https://www.abortionondemand.org/'
              },
              {
               text: 'Abortion Care Network',
               url: 'https://www.abortioncarenetwork.org/'
              },
              {
               text: 'National Abortion Federation',
               url: 'https://www.prochoice.org/'
              },
              {
               text: 'National Network of Abortion Funds',
               url: 'https://www.abortionfunds.org/'
              },
              {
               text: 'Planned Parenthood',
               url: 'https://www.plannedparenthood.org/'
              },
              {
               text: 'Nurses for Sexual and Reproductive Health',
               url: 'https://www.nsrh.org/'
              },
              {
               text: 'Physicians for Reproductive Health',
               url: 'https://www.prh.org/'
              },
              {
               text: 'Reproductive Health Access Project',
               url: 'https://www.reproductiveaccess.org/'
              },
              {
               text: 'AVOW Texas',
               url: 'https://www.avowtexas.org/'
              },
              {
               text: 'Black Women for Wellness',
               url: 'https://www.bwwla.org/'
              },
              {
               text: 'Black Women\'s Health Imperative',
               url: 'https://www.bwhi.org/'
              },
              {
               text: 'Bold Futures',
               url: 'https://www.boldfutures.org/'
              },
              {
               text: 'California Latinas for Reproductive Justice',
               url: 'https://www.californialatinas.org/'
              },
              {
               text: 'Colorado Organization for Latina Opportunity and Reproductive Rights',
               url: 'https://www.coloradolatina.org/'
              },
              {
               text: 'Forward Together',
               url: 'https://www.forwardtogether.org/'
              },
              {
               text: 'Holler Health Justice',
               url: 'https://www.hollerhealthjustice.org/'
              },
              {
               text: 'Illinois Caucus for Adolescent Health (ICAH)',
               url: 'https://www.ICAH.org/'
              },
              {
               text: 'Indigenous Women Rising',
               url: 'https://www.iwrising.org/'
              },
              {
               text: "In Our Own Voice: National Black Women's Reproductive Justice Agenda",
               url: 'https://www.blackrj.org/'
              },
              {
               text: "National Asian Pacific American Women's Forum",
               url: 'https://www.nawapawf.org/'
              },
              {
               text: 'National Latina Institute for Reproductive Health',
               url: 'https://www.latinainstitute.org/'
              },
              {
               text: 'New Voices for Reproductive Justice',
               url: 'https://www.newvoicesrj.org/'
              },
              {
               text: 'Our Justice',
               url: 'https://www.ourjustice.net/'
              },
              {
               text: 'ReproAction',
               url: 'https://www.reproaction.org/'
              },
              {
               text: 'Shero Mississippi',
               url: 'https://www.sheroms.org/'
              },
              {
               text: 'SisterLove',
               url: 'https://www.sisterlove.org/'
              },
              {
               text: 'Sister Reach',
               url: 'https://www.sisterreach-tn.org/'
              },
              {
               text: 'SisterSong: Women of Color Reproductive Justice Collective',
               url: 'https://www.sistersong.net/'
              },
              {
               text: 'SPARK: Reproductive Justice NOW',
               url: 'https://www.sparkrj.org/'
              },
             {
               text: 'We Testify',
               url: 'https://www.wetestify.org/'
             },
             {
               text: 'ACLU',
               url: 'https://www.aclu.org/'
             },
             {
               text: 'Center for Reproductive Rights',
               url: 'https://www.reproductiverights.org/'
             },
             {
               text: 'If\/When\/How',
               url: 'https://www.ifwhenhow.org/'
             },
             {
               text: 'Jane\'s Due Process',
               url: 'https://www.janestdueprocess.org/'
             },
             {
               text: 'Pregnancy Justice',
               url: 'https://www.pregnancyjusticeus.org/'
             },
             {
               text: 'NARAL',
               url: 'https://www.reproductivefreedomforall.org/'
             },
             {
               text: 'Advancing New Standards in Reproductive Health (ANSIRH)',
               url: 'https://www.ansirh.org/'
             },
             {
               text: 'Guttmacher Institute',
               url: 'https://www.guttmacher.org/'
             },
             {
               text: 'Gynuity Health Projects',
               url: 'https://www.gynuity.org/'
             },
             {
               text: 'Ibis Reproductive Health',
               url: 'https://www.ibisreproductivehealth.org/'
             },
             {
               text: 'Ipas',
               url: 'https://www.ipas.org/'
             },
             {
               text: 'All-Options Talkline',
               url: 'https://www.all-options.org/find-support/talkline/'
             },
             {
               text: 'Emotional and Spiritual Resolution After an Abortion',
               url: 'http://pregnancyoptions.info/emotional&spiritual.htm'
             },
             {
               text: 'Healthy Coping After an Abortion',
               url: 'https://allentownwomenscenter.com/wp-content/uploads/2018/02/Healthy-Coping-After-Abortion.pdf'
             },
             {
               text: 'Ending a Wanted Pregnancy',
               url: 'http://endingawantedpregnancy.com/'
             },
             {
               text: 'You Are Not Alone',
               url: 'https://www.catholicsforchoice.org/wp-content/uploads/2015/04/2015_YouAreNotAlone.pdf'
             },
             {
               text: 'this list of post-abortion support referrals',
               url: 'https://static1.squarespace.com/static/599c9a3d6f4ca3531892d817/t/5a22df5a652deacb4188ced5/1512234843738/OurJustice_Post-Abortion+Support+Resources.pdf'
             },
             {
               text: 'lista de referencias de apoyo post-aborto',
               url: 'https://static1.squarespace.com/static/599c9a3d6f4ca3531892d817/t/5a22df5a652deacb4188ced5/1512234843738/OurJustice_Post-Abortion+Support+Resources.pdf'
             },
             {
               text: 'Our Justice',
               url: 'https://www.ourjustice.net/'
             }
             ]
          },
          items: [
            {
              id: 1,
              title: 'resources_subheading_1',
              content: 'resources_content_1',
              isExpandable: true,
            },
            {
              id: 2,
              title: 'resources_subheading_2',
              content: 'resources_content_2',
              isExpandable: true,
            },
            {
              id: 3,
              title: 'resources_subheading_3',
              content: 'resources_content_3',
              isExpandable: true,
            },

            {
              id: 4,
              title: 'resources_subheading_4',
              content: 'resources_content_4',
              isExpandable: true,
            },

            {
              id: 5,
              title: 'resources_subheading_5',
              content: 'resources_content_5',
              isExpandable: true,
            },

            {
              id: 6,
              title: 'resources_subheading_6',
              content: 'resources_content_6',
              isExpandable: true,
            },
            
          ],
          routeParams: {
            headerTitle: 'resources_title',
            backTitle: 'Global-NavBar_InfoLabel',
            mainImage: '@/src/assets/images/abortion_sec_1.png',
            description: 'resources_description',
          }
        }
      ]
    }

  };

  export const abortionTypesData = {
    headerTitle: 'medication_abortion_101_title',
                backTitle: 'Info-Abortion-Info-Accordions_AbortionTypesTitle',
                mainImage: '@/assets/images/medication_abortion.png',
                description: 'medication_abortion_101_content',
                cards: true,
                details: {
                  headerTitle: 'medication_abortion_101_title',
                  image: require('@/src/assets/images/medication_abortion.png'),
                  description: 'medication_abortion_101_content',
                  cards: true,
                },
                items: [
                  {
                    id: 1,
                    title: 'what_pills_look_like',
                    isExpandable: true,
                    content: 'what_pills_look_like_content'
                  },
                  {
                    id: 2,
                    title: 'what_will_be_like',
                    isExpandable: true,
                    content: 'what_to_expect_content'
                  },
                  {
                    id: 3,
                    title: 'when_seek_medical_help',
                    isExpandable: true,
                    content: 'when_seek_care_content'
                  }
                ],
                links: [
                  {
                    text: 'Drugs.com',
                    url: 'https://www.drugs.com/'
                  },
                  {
                    text: 'Women Help Women',
                    url: 'https://abortionpillinfo.org/'
                  },
                  {
                    text: 'Women on Waves',
                    url: 'https://www.womenonwaves.org/'
                  },
                  {
                    text: 'Miscarriage and Abortion hotline',
                    url: 'https://www.naf.org/'
                  },
                  {
                    text: 'Repro Legal Hotline',
                    url: 'https://www.naf.org/'
                  }
                ]
  }

  export const proceduralAbortionData = {
    headerTitle: 'suction_abortion_title',
                backTitle: 'Info-Abortion-Info-Accordions_AbortionTypesTitle',
                mainImage: '@/assets/images/procedural_abortion.png',
                description: 'suction_abortion_content',
                source: 'NATIONAL ABORTION FEDERATION',
                cardsTwo: true,
                details: {
                  headerTitle: 'suction_abortion_title',
                  image: require('@/src/assets/images/procedural_abortion.png'),
                  description: 'suction_abortion_content',

                },
                items: [
                  {
                    id: 1,
                    title: 'what_will_be_like',
                    isExpandable: true,
                    content: 'procedural_abortion_what will it be like_new combined'
                  },
                  {
                    id: 2,
                    title: 'suction_abortion_subheading_3',
                    isExpandable: true,
                    content: 'suction_abortion_content_3'
                  }
                ],
                links: [
                  {
                    text: 'There are many reasons people seek abortions',
                    url: 'https://laterabortion.org/sites/default/files/lai_procedure_revised.pdf'
                  },
                  {
                    text: 'muchas razones por las que algunas personas solicitan servicios de aborto',
                    url: 'https://laterabortion.org/sites/default/files/lai_procedure_revised.pdf'
                  },
                  {
                    text: 'Abortions after 12 weeks',
                    url: 'https://laterabortion.org/sites/default/files/lai_procedure_revised.pdf'
                  },
                  {
                    text: 'Los abortos después de la semana 12',
                    url: 'https://laterabortion.org/sites/default/files/lai_procedure_revised.pdf'
                  },
                  {
                    text: 'National Abortion Federation',
                    url: 'https://prochoice.org/patients/find-a-provider/'
                  },
                  {
                    text: 'Federación Nacional del Aborto',
                    url: 'https://prochoice.org/patients/find-a-provider/'
                  },
                  {
                    text: 'fondos para abortos',
                    url: 'https://abortionfunds.org/'
                  },
                  {
                    text: 'abortion funds',
                    url: 'https://abortionfunds.org/'
                  },
                  {
                    text: 'Later Abortion Initiative.',
                    url: 'https://abortionfunds.org/'
                  }
                ]
  }

  export const mifeMisoData = {
      title: 'mife_miso_12_weeks',
      text1: 'mife_miso_12_text_1',
      text2: 'mife_miso_12_text_2',
      text3: 'mife_miso_12_text_3',
      text4: 'mife_miso_12_text_4',
      text5: 'mife_miso_12_text_5',
      text6: 'mife_miso_12_text_6',
      text7: 'mife_miso_12_text_7',
      source: 'Source: WHO',
      image1: '@/src/assets/images/miso1.png',
      image2: '@/src/assets/images/miso2.png',
      image3: '@/src/assets/images/miso3.png',
      image4: '@/src/assets/images/miso4.png',
      image5: '@/src/assets/images/miso5.png',
      image6: '@/src/assets/images/miso6.png',
      buttonText: 'set_reminders',
    }

export const misoprostolData = {
    title: 'misoprostol_12_weeks',
    text1: 'misoprostol_12_text_1',
    text2: 'misoprostol_12_text_2',
    text3: 'misoprostol_12_text_3',
    text4: 'misoprostol_12_text_4',
    text5: 'misoprostol_12_text_5',
    text6: 'misoprostol_12_text_6',
    source: 'Source: WHO',
    image1: '@/src/assets/images/miso3.png',
    image2: '@/src/assets/images/miso4.png',
    image3: '@/src/assets/images/miso3.png',
    image4: '@/src/assets/images/miso5.png',
    image5: '@/src/assets/images/miso6.png',
    buttonText: 'set_reminders',
  }
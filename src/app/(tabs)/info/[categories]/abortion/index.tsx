import { Text } from '@/src/components/CustomText';
import { HeaderWithBookmark } from '@/src/components/HeaderWithBookmark';
import useLocalStorage from '@/src/hooks/useLocalStorage';
import en from '@/src/lib/lang/en.json';
import es from '@/src/lib/lang/es.json';
import { getLocales } from 'expo-localization';
import { router } from 'expo-router';
import { I18n } from 'i18n-js';
import React, { useEffect } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';


const AbortionSectionPage = () => {
  const { dataStorage, getStoredData } = useLocalStorage();

  const i18n = new I18n({ en, es });
  i18n.locale = getLocales()[0].languageCode || 'en';

  useEffect(() => {
    getStoredData();
    }, []);

  const handleFindCarePress = () => {

    //WTH is going on here

    //navigate to the welcome screen
    // if (dataStorage) {
      // console.log("DATA STORAGE", dataStorage);
    //   navigation.navigate('welcome');
    // } else {
    //   navigation.navigate('welcome');
    console.log("CLLICK")
    router.push('/(tabs)/info/[categories]/abortion/find-care');
    // }
  };

  const handleInformationPress = () => {
    router.push('/(tabs)/info/[categories]/abortion/information');
    //   backTitle: 'abortion',
    //   mainImage: '@/assets/images/abortion_sec_1.png',
    //   description: 'knowledge_base_content',
    //   items: [
    //     {
    //       id: 1,
    //       title: 'abortion_types',
    //       isExpandable: false,
    //       route: 'AbortionTypes' as keyof AppRootShema,
    //         routeParams: {
    //           headerTitle: 'abortion_types',
    //           backTitle: 'nav_info',
    //           mainImage: '@/assets/images/abortion_sec_1.png',
    //           description: 'abortion_types_content',
    //           source: 'Centers for Disease Control',
    //         }
    //     },
    //     {
    //       id: 2,
    //       title: 'abortion_faqs',
    //       isExpandable: false,
    //       route: 'ScreenInfo',
    //       routeParams: {
    //         headerTitle: 'abortion_faqs',
    //         backTitle: 'nav_info',
    //         mainImage: '@/assets/images/abortion_sec_1.png',
    //         description: 'abortion_faqs_content',
    //         source: currentLanguage === 'en' ? 'National Abortion Federation' : 'Federación Nacional del Aborto',
    //         links: [
    //           {
    //             text: 'recursos',
    //             internalRoute: {
    //               route: 'ScreenInfo',
    //               params: {
    //                 headerTitle: 'sexuality_resources',
    //                 backTitle: 'back_button',
    //                 mainImage: '@/assets/images/menstruacionIcon.png',
    //                 description: 'menstruation_resources_content',
    //                 links: [
    //                   {
    //                     text: 'Alliance for Period Supplies',
    //                     url: 'https://allianceforperiodsupplies.org/allied-programs/'
    //                   },
    //                   {
    //                     text: 'Good Rx',
    //                     url: 'https://www.goodrx.com/'
    //                   },
    //                   {
    //                     text: 'Planned Parenthood',
    //                     url: 'https://www.plannedparenthood.org/learn/health-and-wellness/menstruation/how-to-use-menstrual-hygiene-products'
    //                   },
    //                   {
    //                     text: 'AMAZE',
    //                     url: 'https://www.amaze.org/'
    //                   }
    //                 ],
                    
    //               }
    //             }
    //           }
    //         ],
    //         items: [
    //           {
    //             id: 1,
    //             title: 'abortion_faqs_subheading_1',
    //             content: 'abortion_faqs_content_1',
    //             isExpandable: true,
    //           },
    //           {
    //             id: 2,
    //             title: 'abortion_faqs_subheading_2',
    //             content: 'abortion_faqs_content_2',
    //             isExpandable: true,
    //           },
    //           {
    //             id: 3,
    //             title: 'abortion_faqs_subheading_3',
    //             content: 'abortion_faqs_content_3',
    //             isExpandable: true,
    //           },
    //           {
    //             id: 4,
    //             title: 'abortion_faqs_subheading_4',
    //             content: 'abortion_faqs_content_4',
    //             isExpandable: true,
    //           },

    //           {
    //             id: 5,
    //             title: 'abortion_faqs_subheading_5',
    //             content: 'abortion_faqs_content_5',
    //             isExpandable: true,
    //           },

    //           {
    //             id: 6,
    //             title: 'abortion_faqs_subheading_6',
    //             content: 'abortion_faqs_content_6',
    //             isExpandable: true,
    //           },
    //         ]

    //       },
          
    //     },
    //     {
    //       id: 3,
    //       title: 'getting_care_clinic_title',
    //       isExpandable: false,
    //       route: 'ScreenInfo',
    //       routeParams: {
    //         headerTitle: 'getting_care_clinic_title',
    //         backTitle: 'abortion',
    //         mainImage: '@/assets/images/abortion_sec_1.png',
    //         items: [
    //           {
    //             id: 1,
    //             title: 'getting_care_clinic_subheading_1',
    //             content: 'getting_care_clinic_content_1',
    //             isExpandable: true,
    //           },
    //           {
    //             id: 2,
    //             title: 'getting_care_clinic_subheading_2',
    //             content: 'getting_care_clinic_content_2',
    //             isExpandable: true,
    //           },
    //           {
    //             id: 3,
    //             title: 'getting_care_clinic_subheading_3',
    //             content: 'getting_care_clinic_content_3',
    //             isExpandable: true,
    //           },
    //           {
    //             id: 4,
    //             title: 'getting_care_clinic_subheading_4',
    //             content: 'getting_care_clinic_content_4',
    //             isExpandable: true,
    //           },
    //           {
    //             id: 5,
    //             title: 'getting_care_clinic_subheading_5',
    //             content: 'getting_care_clinic_content_5',
    //             isExpandable: true,
    //           },
              

    //         ],
    //         links: [
    //           {
    //             text: 'National Abortion Federation',
    //             url: 'https://prochoice.org/'
    //           },
    //           {
    //             text: 'Federación Nacional del Aborto',
    //             url: 'https://prochoice.org/'
    //           },
    //           {
    //             text: 'Planned Parenthood',
    //             url: 'https://www.plannedparenthood.org/'
    //           },
    //           {
    //             text: 'Abortion Care Network',
    //             url: 'https://www.abortioncarenetwork.org/'
    //           },
    //           {
    //             text: 'I Need an A',
    //             url: 'https://www.ineedana.org/'
    //           },
              
              
    //         ]
    //       }
    //     },
    //     {
    //       id: 4,
    //       title: 'telehealth',
    //       isExpandable: false,
    //       route: 'ScreenInfo',
    //       routeParams: {
    //         headerTitle: 'telehealth',
    //         backTitle: 'nav_info',
    //         mainImage: '@/assets/images/abortion_sec_1.png',
    //         description: 'telehealth_content',
    //       }
    //     },
    //     {
    //       id: 5,
    //       title: 'self_managed_abortion_title',
    //       isExpandable: false,
    //       route: 'ScreenInfo',
    //       routeParams: {
    //         headerTitle: 'self_managed_abortion_title',
    //         backTitle: 'nav_info',
    //         mainImage: '@/assets/images/abortion_sec_1.png',
    //         description: 'self_managed_abortion_content',
    //         links: [
    //           {
    //             text: 'línea directa de Repro Legal',
    //             url: 'https://www.reprolegalhelpline.org/sma-contact-the-helpline/'
    //           },
    //           {
    //             text: 'Repro Legal Helpline',
    //             url: 'https://www.reprolegalhelpline.org/sma-contact-the-helpline/'
    //           },
    //           {
    //             text: 'Abortion On Our Own Terms',
    //             url: 'https://abortiononourownterms.org/'
    //           },
    //           {
    //             text: 'Aborto en nuestros propios términos',
    //             url: 'https://abortiononourownterms.org/'
    //           },
              
              
    //         ]
    //       }
    //     },
    //     {
    //       id: 6,
    //       title: 'abortion_stories_title',
    //       isExpandable: false,
    //       route: 'ScreenInfo',
    //       routeParams: {
    //         headerTitle: 'abortion_stories_title',
    //         backTitle: 'nav_info',
    //         mainImage: '@/assets/images/abortion_sec_1.png',
    //         description: 'abortion_stories_content',
    //         items: [
    //           {
    //             id: 1,
    //             title: 'abortion_story_1_title',
    //             content: 'abortion_story_1_content',
    //             isExpandable: true,
    //           },
    //           {
    //             id: 2,
    //             title: 'abortion_story_2_title',
    //             content: 'abortion_story_2_content',
    //             isExpandable: true,
    //           },
    //           {
    //             id: 3,
    //             title: 'abortion_story_3_title',
    //             content: 'abortion_story_3_content',
    //             isExpandable: true,
    //           },
    //           {
    //             id: 4,
    //             title: 'abortion_story_4_title',
    //             content: 'abortion_story_4_content',
    //             isExpandable: true,
    //           },
    //           {
    //             id: 5,
    //             title: 'abortion_story_5_title',
    //             content: 'abortion_story_5_content',
    //             isExpandable: true,
    //           },
    //           {
    //             id: 6,
    //             title: 'abortion_story_6_title',
    //             content: 'abortion_story_6_content',
    //             isExpandable: true,
    //           },

    //         ],
    //         links: [
    //           {
    //             text: 'internet',
    //             url: 'https://wetestify.org/'
    //           },
    //           {
    //             text: 'online',
    //             url: 'https://wetestify.org/'
    //           },
    //           {
    //             text: 'Aimee.',
    //             url: 'https://wetestify.org/storytellers/aimee'
    //           },
    //           {
    //             text: 'Jack.',
    //             url: 'https://wetestify.org/storytellers/jack-quemi'
    //           },
              
    //           {
    //             text: 'We Testify',
    //             url: 'https://wetestify.org/'
    //           },
    //           {
    //             text: 'Podcast Los Diarios del Aborto',
    //             url: 'http://theabortiondiary.com/'
    //           },
    //           {
    //             text: 'Podcast Los Diarios del Aborto',
    //             url: 'http://theabortiondiary.com/'
    //           },
    //           {
    //             text: 'Podcast Los Diarios del Aborto',
    //             url: 'https://www.theabortiondiary.com/el-diario-del-aborto'
    //           },
    //           {
    //             text: 'Project Voice',
    //             url: 'http://www.projectvoice.org/'
    //           },
    //           {
    //             text: '1 in 3 campaign',
    //             url: 'http://www.1in3campaign.org/'
    //           },
    //           {
    //             text: 'Ending a Wanted Pregnancy',
    //             url: 'https://endingawantedpregnancy.com/'
    //           },
    //           {
    //             text: 'Shout Your Abortion',
    //             url: 'https://shoutyourabortion.com/abortion-stories/'
    //           },
              
    //         ]
    //       }
    //     },
    //     {
    //       id: 7,
    //       title: 'payment_abortion',
    //       isExpandable: false,
    //       route: 'ScreenInfo',
    //       routeParams: {
    //         headerTitle: 'payment_abortion',
    //         backTitle: 'nav_info',
    //         mainImage: '@/assets/images/abortion_sec_1.png',
    //         items: [
    //           {
    //             id: 1,
    //             title: 'payment_subheading_1',
    //             content: 'payment_content_1',
    //             isExpandable: true,
    //           },
    //           {
    //             id: 2,
    //             title: 'payment_subheading_2',
    //             content: 'payment_content_2',
    //             isExpandable: true,
    //           },
    //           {
    //             id: 3,
    //             title: 'payment_subheading_3',
    //             content: 'payment_content_3',
    //             isExpandable: true,
    //           }
    //         ],
    //         links: [
    //           {
    //             text: 'abortion fund',
    //             url: 'https://abortionfunds.org/'
    //           },
    //           {
    //             text: 'fondos de aborto',
    //             url: 'https://abortionfunds.org/'
    //           },
    //           {
    //             text: 'abortion fund',
    //             url: 'https://abortionfunds.org/'
    //           },  
    //           {
    //             text: 'fondo para abortos',
    //             url: 'https://abortionfunds.org/'
    //           },
    //           {
    //             text: 'National Abortion Federation',
    //             url: 'https://prochoice.org/'
    //           },
    //           {
    //             text: 'National Network of Abortion Funds',
    //             url: 'https://www.abortionfunds.org/'
    //           },
    //           {
    //             text: 'La Red Nacional de Fondos de Aborto',
    //             url: 'https://www.abortionfunds.org/'
    //           },
              
              
              
              
              
              
              
    //         ]
    //       }
    //     },
    //     {
    //       id: 8,
    //       title: 'post_abortion_care',
    //       isExpandable: false,
    //       route: 'ScreenInfo',
    //       routeParams: {
    //         headerTitle: 'post_abortion_care',
    //         backTitle: 'nav_info',
    //         mainImage: '@/assets/images/abortion_sec_1.png',
    //         items: [
    //           {
    //             id: 1,
    //             title: 'post_abortion_subheading_1',
    //             content: 'post_abortion_content_1',
    //             isExpandable: true,
    //           },
    //           {
    //             id: 2,
    //             title: 'post_abortion_subheading_2',
    //             content: 'post_abortion_content_2',
    //             isExpandable: true,
    //           },
    //           {
    //             id: 3,
    //             title: 'post_abortion_subheading_3',
    //             content: 'post_abortion_content_3',
    //             isExpandable: true,
    //           },
    //           {
    //             id: 4,
    //             title: 'post_abortion_subheading_4',
    //             content: 'post_abortion_content_4',
    //             isExpandable: true,
    //           },
    //           {
    //             id: 5,
    //             title: 'post_abortion_subheading_5',
    //             content: 'post_abortion_content_5',
    //             isExpandable: true,
    //           },
    //           {
    //             id: 6,
    //             title: 'post_abortion_subheading_6',
    //             content: 'post_abortion_content_6',
    //             isExpandable: true,
    //           },

    //         ],
    //         links: [
    //           {
    //             text: 'línea directa de abortos espontáneos',
    //             url: 'https://mahotline.org/'
    //           },
    //           {
    //             text: 'Miscarriage and Abortion hotline',
    //             url: 'https://mahotline.org/'
    //           },
    //           {
    //             text: 'línea directa de Repro Legal',
    //             url: 'https://www.reprolegalhelpline.org/sma-contact-the-helpline/'
    //           },
    //           {
    //             text: 'Repro Legal Helpline',
    //             url: 'https://www.reprolegalhelpline.org/sma-contact-the-helpline/'
    //           },
    //           {
    //             text: 'Leer historias',
    //             url: 'https://wetestify.org/'
    //           },
    //           {
    //             text: 'Reading stories',
    //             url: 'https://wetestify.org/'
    //           },
    //           {
    //             text: 'National Abortion Federation',
    //             url: 'https://prochoice.org/'
    //           },
    //           {
    //             text: 'All-Options',
    //             url: 'https://www.all-options.org/'
    //           },
    //           {
    //             text: 'We Testify',
    //             url: 'https://wetestify.org/'
    //           },
    //           {
    //             text: '1 in 3 campaign',
    //             url: 'http://www.1in3campaign.org/'
    //           }
              
              
              
    //         ]
    //       }
    //     },
    //     {
    //       id: 9,
    //       title: 'abortion_laws',
    //       isExpandable: false,
    //       route: 'ScreenInfo',
    //       routeParams: {
    //         headerTitle: 'abortion_laws',
    //         backTitle: 'nav_info',
    //         mainImage: '@/assets/images/abortion_sec_1.png',
    //         description: 'abortion_laws_content',
    //         source: 'If\/When\/How',
    //         items: [
    //           {
    //             id: 1,
    //             title: 'counseling requirements_dropdown',
    //             content: 'counseling requirements_copy',
    //             isExpandable: true,
    //           },
    //           {
    //             id: 2,
    //             title: 'judicial bypass_dropdown',
    //             content: 'judicial bypass_copy',
    //             isExpandable: true,
    //           },
    //           {
    //             id: 3,
    //             title: 'legal risk_dropdown',
    //             content: 'Legal risk_copy',
    //             isExpandable: true,
    //           },
    //           {
    //             id: 4,
    //             title: 'Parental involvement laws_dropdown',
    //             content: 'Parental involvement laws_copy',
    //             isExpandable: true,
    //           },
    //           {
    //             id: 5,
    //             title: 'waiting periods_dropdown',
    //             content: 'waiting periods_copy',
    //             isExpandable: true,
    //           },
    //           {
    //             id: 6,
    //             title: 'shield laws_dropdown',
    //             content: 'shield laws_copy',
    //             isExpandable: true,
    //           }
    //         ],
    //         links: [
    //           {
    //             text: 'Center for Reproductive Rights',
    //             url: 'https://reproductiverights.org/maps/abortion-laws-by-state/'
    //           },
    //           {
    //             text: 'Pregnancy Justice',
    //             url: 'https://www.nationaladvocatesforpregnantwomen.org/'
    //           },
    //           {
    //             text: 'Repro Legal Hotline',
    //             url: 'https://www.reprolegalhelpline.org/'
    //           },
    //           {
    //             text: 'línea directa de Repro Legal',
    //             url: 'https://www.reprolegalhelpline.org/'
    //           },
    //           {
    //             text: 'Repro Legal Defense Fund',
    //             url: 'https://reprolegaldefensefund.org/'
    //           },
    //           {
    //             text:'Repro Legal Helpline',
    //             url: 'https://www.reprolegalhelpline.org/'
    //           },
    //           {
    //             text: 'parental involvement laws',
    //             url: 'https://www.reprolegalhelpline.org/abortion-laws-by-state/'
    //           },
    //           {
    //             text: 'leyes de intervención de los padres',
    //             url: 'https://www.reprolegalhelpline.org/abortion-laws-by-state/'
    //           },
              

    //         ]
    //       }
    //     },
    //     {
    //       id: 10,
    //       title: 'resources_title',
    //       isExpandable: false,
    //       route: 'ScreenInfo',
    //       routeParams: {
    //         headerTitle: 'resources_title',
    //         backTitle: 'nav_info',
    //         mainImage: '@/assets/images/abortion_sec_1.png',
    //         description: 'resources_description',
    //         items: [
    //           {
    //             id: 1,
    //             title: 'resources_subheading_1',
    //             content: 'resources_content_1',
    //             isExpandable: true,
    //           },
    //           {
    //             id: 2,
    //             title: 'resources_subheading_2',
    //             content: 'resources_content_2',
    //             isExpandable: true,
    //           },
    //           {
    //             id: 3,
    //             title: 'resources_subheading_3',
    //             content: 'resources_content_3',
    //             isExpandable: true,
    //           },

    //           {
    //             id: 4,
    //             title: 'resources_subheading_4',
    //             content: 'resources_content_4',
    //             isExpandable: true,
    //           },

    //           {
    //             id: 5,
    //             title: 'resources_subheading_5',
    //             content: 'resources_content_5',
    //             isExpandable: true,
    //           },

    //           {
    //             id: 6,
    //             title: 'resources_subheading_6',
    //             content: 'resources_content_6',
    //             isExpandable: true,
    //           },
              
    //         ],
    //         links: [
    //          {
    //           text: 'I Need an A',
    //           url: 'https://www.ineedana.org/'
    //          },
    //          {
    //           text: 'I Need an A',
    //           url: 'https://www.ineedana.org/'
    //          },
    //          {
    //           text: 'SASS',
    //           url: 'https://abortionpillinfo.org/'
    //          },
    //          {
    //           text: 'How to Use the Abortion Pill',
    //           url: 'https://abortionpillinfo.org/'
    //          },
    //          {
    //           text: 'Women Help Women',
    //           url: 'https://www.womenhelp.org/'
    //          },
    //          {
    //           text: 'Women on Web',
    //           url: 'https://www.womenonwaves.org/'
    //          },
    //          {
    //           text: 'Aid Access',
    //           url: 'https://www.aidaccess.org/'
    //          },
    //          {
    //           text: 'Repro Legal Helpline',
    //           url: 'https://www.reprolegalhelpline.org/'
    //          },
    //          {
    //           text: 'Miscarriage and Abortion Hotline',
    //           url: 'https://mahotline.org/'
    //          },
    //          {
    //           text: 'World Health Organization',
    //           url: 'https://www.who.int/'
    //          },
    //          {
    //           text: "Reddit's abortion forum",
    //           url: 'https://www.reddit.com/r/Abortion/'
    //          },
    //          {
    //           text: "Online Abortion Resource Support",
    //           url: 'https://www.abortionsquad.org/'
    //          },
    //          {
    //           text: 'Abortion on Demand',
    //           url: 'https://www.abortionondemand.org/'
    //          },
    //          {
    //           text: 'Abortion Care Network',
    //           url: 'https://www.abortioncarenetwork.org/'
    //          },
    //          {
    //           text: 'National Abortion Federation',
    //           url: 'https://www.prochoice.org/'
    //          },
    //          {
    //           text: 'National Network of Abortion Funds',
    //           url: 'https://www.abortionfunds.org/'
    //          },
    //          {
    //           text: 'Planned Parenthood',
    //           url: 'https://www.plannedparenthood.org/'
    //          },
    //          {
    //           text: 'Nurses for Sexual and Reproductive Health',
    //           url: 'https://www.nsrh.org/'
    //          },
    //          {
    //           text: 'Physicians for Reproductive Health',
    //           url: 'https://www.prh.org/'
    //          },
    //          {
    //           text: 'Reproductive Health Access Project',
    //           url: 'https://www.reproductiveaccess.org/'
    //          },
    //          {
    //           text: 'AVOW Texas',
    //           url: 'https://www.avowtexas.org/'
    //          },
    //          {
    //           text: 'Black Women for Wellness',
    //           url: 'https://www.bwwla.org/'
    //          },
    //          {
    //           text: 'Black Women\'s Health Imperative',
    //           url: 'https://www.bwhi.org/'
    //          },
    //          {
    //           text: 'Bold Futures',
    //           url: 'https://www.boldfutures.org/'
    //          },
    //          {
    //           text: 'California Latinas for Reproductive Justice',
    //           url: 'https://www.californialatinas.org/'
    //          },
    //          {
    //           text: 'Colorado Organization for Latina Opportunity and Reproductive Rights',
    //           url: 'https://www.coloradolatina.org/'
    //          },
    //          {
    //           text: 'Forward Together',
    //           url: 'https://www.forwardtogether.org/'
    //          },
    //          {
    //           text: 'Holler Health Justice',
    //           url: 'https://www.hollerhealthjustice.org/'
    //          },
    //          {
    //           text: 'Illinois Caucus for Adolescent Health (ICAH)',
    //           url: 'https://www.ICAH.org/'
    //          },
    //          {
    //           text: 'Indigenous Women Rising',
    //           url: 'https://www.iwrising.org/'
    //          },
    //          {
    //           text: "In Our Own Voice: National Black Women's Reproductive Justice Agenda",
    //           url: 'https://www.blackrj.org/'
    //          },
    //          {
    //           text: "National Asian Pacific American Women's Forum",
    //           url: 'https://www.nawapawf.org/'
    //          },
    //          {
    //           text: 'National Latina Institute for Reproductive Health',
    //           url: 'https://www.latinainstitute.org/'
    //          },
    //          {
    //           text: 'New Voices for Reproductive Justice',
    //           url: 'https://www.newvoicesrj.org/'
    //          },
    //          {
    //           text: 'Our Justice',
    //           url: 'https://www.ourjustice.net/'
    //          },
    //          {
    //           text: 'ReproAction',
    //           url: 'https://www.reproaction.org/'
    //          },
    //          {
    //           text: 'Shero Mississippi',
    //           url: 'https://www.sheroms.org/'
    //          },
    //          {
    //           text: 'SisterLove',
    //           url: 'https://www.sisterlove.org/'
    //          },
    //          {
    //           text: 'Sister Reach',
    //           url: 'https://www.sisterreach-tn.org/'
    //          },
    //          {
    //           text: 'SisterSong: Women of Color Reproductive Justice Collective',
    //           url: 'https://www.sistersong.net/'
    //          },
    //          {
    //           text: 'SPARK: Reproductive Justice NOW',
    //           url: 'https://www.sparkrj.org/'
    //          },
    //         {
    //           text: 'We Testify',
    //           url: 'https://www.wetestify.org/'
    //         },
    //         {
    //           text: 'ACLU',
    //           url: 'https://www.aclu.org/'
    //         },
    //         {
    //           text: 'Center for Reproductive Rights',
    //           url: 'https://www.reproductiverights.org/'
    //         },
    //         {
    //           text: 'If\/When\/How',
    //           url: 'https://www.ifwhenhow.org/'
    //         },
    //         {
    //           text: 'Jane\'s Due Process',
    //           url: 'https://www.janestdueprocess.org/'
    //         },
    //         {
    //           text: 'Pregnancy Justice',
    //           url: 'https://www.pregnancyjusticeus.org/'
    //         },
    //         {
    //           text: 'NARAL',
    //           url: 'https://www.reproductivefreedomforall.org/'
    //         },
    //         {
    //           text: 'Advancing New Standards in Reproductive Health (ANSIRH)',
    //           url: 'https://www.ansirh.org/'
    //         },
    //         {
    //           text: 'Guttmacher Institute',
    //           url: 'https://www.guttmacher.org/'
    //         },
    //         {
    //           text: 'Gynuity Health Projects',
    //           url: 'https://www.gynuity.org/'
    //         },
    //         {
    //           text: 'Ibis Reproductive Health',
    //           url: 'https://www.ibisreproductivehealth.org/'
    //         },
    //         {
    //           text: 'Ipas',
    //           url: 'https://www.ipas.org/'
    //         },
    //         {
    //           text: 'All-Options Talkline',
    //           url: 'https://www.all-options.org/find-support/talkline/'
    //         },
    //         {
    //           text: 'Emotional and Spiritual Resolution After an Abortion',
    //           url: 'http://pregnancyoptions.info/emotional&spiritual.htm'
    //         },
    //         {
    //           text: 'Healthy Coping After an Abortion',
    //           url: 'https://allentownwomenscenter.com/wp-content/uploads/2018/02/Healthy-Coping-After-Abortion.pdf'
    //         },
    //         {
    //           text: 'Ending a Wanted Pregnancy',
    //           url: 'http://endingawantedpregnancy.com/'
    //         },
    //         {
    //           text: 'You Are Not Alone',
    //           url: 'https://www.catholicsforchoice.org/wp-content/uploads/2015/04/2015_YouAreNotAlone.pdf'
    //         },
    //         {
    //           text: 'this list of post-abortion support referrals',
    //           url: 'https://static1.squarespace.com/static/599c9a3d6f4ca3531892d817/t/5a22df5a652deacb4188ced5/1512234843738/OurJustice_Post-Abortion+Support+Resources.pdf'
    //         },
    //         {
    //           text: 'lista de referencias de apoyo post-aborto',
    //           url: 'https://static1.squarespace.com/static/599c9a3d6f4ca3531892d817/t/5a22df5a652deacb4188ced5/1512234843738/OurJustice_Post-Abortion+Support+Resources.pdf'
    //         },
    //         {
    //           text: 'Our Justice',
    //           url: 'https://www.ourjustice.net/'
    //         }
    //         ]
    //       }
    //     }
    //   ]
    // });
  };

  return (
    <View style={styles.container}>
      <HeaderWithBookmark 
        title={i18n.t('nav_info')}
        bookmarkData={{
          title: 'abortion',
          description: '',
          route: 'AbortionSection',
          params: {
            headerTitle: 'abortion',
            mainImage: '@/src/assets/images/abortion_sec_1.png',
            description: ''
          }
        }}
      />

      <ScrollView 
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollContentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <View style={styles.titleContainer}>
            <Text style={styles.title}>{i18n.t('abortion')}</Text>
          </View>

          <View style={{ alignItems: 'center' }}>
            <Pressable style={styles.card} onPress={handleFindCarePress}>
              <Image 
                source={require('@/src/assets/images/abortion_sec_0.png')}
                style={styles.cardImage}
              />
              <Text style={styles.cardTitle}>{i18n.t('carenav_intro_button')}</Text>
            </Pressable>

            <Pressable style={styles.card} onPress={handleInformationPress}>
              <Image 
                source={require('@/src/assets/images/abortion_sec_1.png')}
                style={styles.cardImage}
              />
              <Text style={styles.cardTitle}>{i18n.t('information')}</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6F6',
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContentContainer: {
    flexGrow: 1,
    paddingBottom: 32,
  },
  content: {
    flex: 1,
    padding: 16,
    paddingTop: Platform.OS === 'ios' ? 20 : 40,
  },
  titleContainer: {
    marginTop: Platform.OS === 'ios' ? -10 : -30,
    marginBottom: 15,
    paddingVertical: 0,
  },
  title: {
    fontSize: 20,
    fontFamily: 'SFProText-Regular',
    fontWeight: '400',
    lineHeight: 30,
    color: '#000000',
  },
  card: {
    width: '100%',
    height: 280,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardImage: {
    width: '100%',
    height: 200,
    resizeMode: 'contain',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontFamily: 'System',
    textAlign: 'center',
    color: '#4a3993',
  },
});

export default AbortionSectionPage; 
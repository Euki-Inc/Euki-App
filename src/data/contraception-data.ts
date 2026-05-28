export type ContraceptionKeys = 
  | 'contraception'
  | 'Info-Contraception-Accordions_CoercionTitle'
  | 'contraception_content'
  | 'Info-Contraception-Accordions_CompareMethodsTitle'
  | 'method_information'
  | 'i_had_unprotected_sex'
  | 'preparing_for_clinic'
  | 'Info-Contraception-Accordions_TalkingAboutContraceptionTitle'
  | 'learn_ec'
  | 'Info-Contraception-Accordions_CoercionTitle'
  | 'Info-Contraception-Accordions_WhatIfTitle'
  | 'resources'
  | 'iud'
  | 'copper_uid'
  | 'implant'
  | 'shot'
  | 'patch'
  | 'pill'
  | 'ring'
  | 'other_barriers'
  | 'condom'
  | 'pull_out'
  | 'tubes_tied'
  | 'rhythm'
  | 'practicing_abstinence'
  | 'diaphragm'
  | 'spermicide'
  | 'withdrawal'
  | 'fertility_awareness'
  | 'what_is_it_p'
  | 'how_does_it_work_p'
  | 'advantages_p'
  | 'disadvantages_p'
  | 'what_is_it'
  | 'how_use_it'
  | 'pregnancy_prevention_effectiveness'
  | 'positive_negative_effect'
  | 'how_where_get_it'
  | 'who_shouldnt_use_it_masc'
  | 'more_information'
  | 'iud_content_1'
  | 'iud_content_2'
  | 'iud_content_3'
  | 'iud_content_4'
  | 'iud_content_5'
  | 'iud_content_6'
  | 'iud_content_7'
  | 'bedsider_association'
  | 'copper_uid_content_1'
  | 'copper_uid_content_2'
  | 'copper_uid_content_3'
  | 'copper_uid_content_4'
  | 'copper_uid_content_5'
  | 'copper_uid_content_6'
  | 'copper_uid_content_7'
  | 'implant_content_1'
  | 'implant_content_2'
  | 'implant_content_3'
  | 'implant_content_4'
  | 'implant_content_5'
  | 'implant_content_6'
  | 'implant_content_7'
  | 'shot_content_1'
  | 'shot_content_2'
  | 'shot_content_3'
  | 'shot_content_4'
  | 'shot_content_5'
  | 'shot_content_6'
  | 'practicing_abstinence_content_7'
  | 'practicing_abstinence_content'
  | 'bedsider_association'
  | 'patch_content_1'
  | 'patch_content_2'
  | 'patch_content_3'
  | 'patch_content_4'
  | 'patch_content_5'
  | 'patch_content_6'
  | 'patch_content_7'
  | 'pill_content_1'
  | 'pill_content_2'
  | 'pill_content_3'
  | 'pill_content_4'
  | 'pill_content_5'
  | 'pill_content_6'
  | 'pill_content_7'
  | 'ring_content_1'
  | 'ring_content_2'
  | 'ring_content_3'
  | 'ring_content_4'
  | 'ring_content_5'
  | 'ring_content_6'
  | 'ring_content_7'
  | 'other_barriers_content_1'
  | 'other_barriers_content_2'
  | 'other_barriers_content_3'
  | 'other_barriers_content_4'
  | 'other_barriers_content_5'
  | 'other_barriers_content_6'
  | 'other_barriers_content_7'
  | 'condom_content_1'
  | 'condom_content_2'
  | 'condom_content_3'
  | 'condom_content_4'
  | 'condom_content_5'
  | 'condom_content_6'
  | 'condom_content_7'
  | 'pull_out_content_1'
  | 'pull_out_content_2'
  | 'pull_out_content_3'
  | 'pull_out_content_4'
  | 'pull_out_content_5'
  | 'pull_out_content_6'
  | 'pull_out_content_7'
  | 'tubes_tied_content_1'
  | 'tubes_tied_content_2'
  | 'tubes_tied_content_3'
  | 'tubes_tied_content_4'
  | 'tubes_tied_content_5'
  | 'tubes_tied_content_6'
  | 'tubes_tied_content_7'
  | 'rhythm_content_1'
  | 'rhythm_content_2'
  | 'rhythm_content_3'
  | 'rhythm_content_4'
  | 'rhythm_content_5'
  | 'rhythm_content_6'
  | 'rhythm_content_7'
  | 'emergency_contraception'
  | 'worried_about_sti'
  | 'worried_about_pregnancy'
  | 'concerned_sti_hiv'
  | 'concerned_pregnancy'
  | 'emergency_contraception_content_1'
  | 'sti_hiv_info'
  | 'what_kinds_are_there'
  | 'how_does_it_work'
  | 'are_they_safe'
  | 'learn_ec_content_1'
  | 'learn_ec_content_2'
  | 'learn_ec_content_3'
  | 'learn_ec_content_4'
  | 'learn_ec_content_5'
  | 'learn_ec_content_6'
  | 'when_use_it'
  | 'learn_ec_content_7'
  | 'learn_ec_content_8'
  | 'sti_information'
  | 'preventing_sti'
  | 'getting_tested'
  | 'talking_to_partner'
  | 'Info-STIs-Accordions_STIsFAQsTitle'
  | 'sexuality_resources'
  | 'Info-STIs_STIsContent'
  | 'bacterial_vaginosis'
  | 'chlamydia'
  | 'herpes'
  | 'gonorrhea'
  | 'hiv_aids'
  | 'hpv'
  | 'syphilis'
  | 'trichomoniasis'
  | 'sti_short_info';

  interface Section {
    id: number;
    title: ContraceptionKeys;
    content: any;
    route?: keyof any;
    mainImage?: any;
    details?: {
      title?: ContraceptionKeys;
      sectionTitle?: ContraceptionKeys;
      headerTitle?: ContraceptionKeys;
      image?: any;
      description?: ContraceptionKeys;
      showDescription?: boolean;
      source?: ContraceptionKeys;
      route?: keyof any;
      subSections?: SubSection[];
      links?: Array<{
        id: number;
        title: ContraceptionKeys;
        route: string;
      }>;
      resources?: Array<{
        id: number;
        title: ContraceptionKeys;
        links: Array<{
          text: string;
          url: string;
        }>;
      }>;
      products?: Array<{
        id: number;
        title: ContraceptionKeys;
        image: any;
        details?: {
          subSections?: SubSection[];
          description?: ContraceptionKeys;
          source?: ContraceptionKeys;
          route?: string;
        };
      }>;
    };
  }

  export interface SubSection {
    id: number;
    title: any;
    content: any;
    isExpandable: boolean;
    image?: {
      source: any;
      caption: ContraceptionKeys;
    };
    mainImage?: any;
    description?: any;
    source?: any;
    links?: any;
    route?: keyof any;
    items?: any;
    details?: {
      title?: any;
      headerTitle?: ContraceptionKeys;
      sectionTitle?: ContraceptionKeys;
      image?: any;
      mainImage?: any;
      description?: ContraceptionKeys;
      subSections?: SubSection[];
      route?: keyof any;
      items?: Array<{
        id: number;
        title: ContraceptionKeys;
        image: any;
      }>;
    };
  }
  

export const contraceptionData: {
    headerTitle: ContraceptionKeys;
    title: ContraceptionKeys;
    introduction: {
      text: ContraceptionKeys;
      image: any;
    };
    subheader?: ContraceptionKeys;
    sections: Section[];
  } = {
    headerTitle: 'contraception',
    title: 'contraception',
    introduction: {
      text: 'contraception_content',
      image: '@/src/assets/images/contraceptionIcon.png'
    },
    sections: [
      {
        id: 1,
        title: 'Info-Contraception-Accordions_CompareMethodsTitle',
        content: [{}],
        route: '/(tabs)/info/[categories]/contraception/compare-methods'
      },
      {
        id: 2,
        title: 'method_information',
        content: [{}],
        route: '/(tabs)/info/[categories]/contraception/method-info',
        details: {
          headerTitle: 'contraception',
          sectionTitle: 'method_information',
          image: '@/src/assets/images/contraceptionIcon.png',
          products: [
            {
              id: 1,
              title: 'iud',
              image: '@/src/assets/images/diu.png',
            details: {
                subSections: [
                  {
                    id: 1,
                    title: 'what_is_it',
                    content: 'iud_content_1',
                    isExpandable: true
                  },
                  {
                    id: 2,
                    title: 'how_use_it',
                    content: 'iud_content_2',
                    isExpandable: true
                  },
                  {
                    id: 3,
                    title: 'pregnancy_prevention_effectiveness',
                    content: 'iud_content_3',
                    isExpandable: true
                  },
                  {
                    id: 4,
                    title: 'positive_negative_effect',
                    content: 'iud_content_4',
                    isExpandable: true
                  },
                  {
                    id: 5,
                    title: 'how_where_get_it',
                    content: 'iud_content_5',
                    isExpandable: true
                  },
                  {
                    id: 6,
                    title: 'who_shouldnt_use_it_masc',
                    content: 'iud_content_6',
                    isExpandable: true
                  },
                  {
                    id: 7,
                    title: 'more_information',
                    content: 'iud_content_7',
                    isExpandable: true
                  }
                ],
                source: 'bedsider_association'
              }
            },
            {
              id: 2,
              title: 'copper_uid',
              image: '@/src/assets/images/copper_diu.png',
              details: {
                subSections: [
                  {
                    id: 1,
                    title: 'what_is_it',
                    content: 'copper_uid_content_1',
                    isExpandable: true
                  },
                  {
                    id: 2,
                    title: 'how_use_it',
                    content: 'copper_uid_content_2',
                    isExpandable: true
                  },
                  {
                    id: 3,
                    title: 'pregnancy_prevention_effectiveness',
                    content: 'copper_uid_content_3',
                    isExpandable: true
                  },
                  {
                    id: 4,
                    title: 'positive_negative_effect',
                    content: 'copper_uid_content_4',
                    isExpandable: true
                  },
                  {
                    id: 5,
                    title: 'how_where_get_it',
                    content: 'copper_uid_content_5',
                    isExpandable: true
                  },
                  {
                    id: 6,
                    title: 'who_shouldnt_use_it_masc',
                    content: 'copper_uid_content_6',
                    isExpandable: true
                  },
                  {
                    id: 7,
                    title: 'more_information',
                    content: 'copper_uid_content_7',
                    isExpandable: true
                  }
                ],
                source: 'bedsider_association'
              }
            },
            {
              id: 3,
              title: 'implant',
              image: '@/src/assets/images/implante.png',
              details: {
                subSections: [
                  {
                    id: 1,
                    title: 'what_is_it',
                    content: 'implant_content_1',
                    isExpandable: true 
                  },
                  {
                    id: 2,
                    title: 'how_use_it',
                    content: 'implant_content_2',
                    isExpandable: true
                  },
                  {
                    id: 3,
                    title: 'pregnancy_prevention_effectiveness',
                    content: 'implant_content_3',
                    isExpandable: true
                  },
                  {
                    id: 4,
                    title: 'positive_negative_effect',
                    content: 'implant_content_4',
                    isExpandable: true
                  },
                  {
                    id: 5,
                    title: 'how_where_get_it',
                    content: 'implant_content_5',
                    isExpandable: true
                  },
                  {
                    id: 6,
                    title: 'who_shouldnt_use_it_masc',
                    content: 'implant_content_6',
                    isExpandable: true
                  },
                  {
                    id: 7,
                    title: 'more_information',
                    content: 'implant_content_7',
                    isExpandable: true
                  }
                ],
                source: 'bedsider_association'
              }
            },
            {
              id: 4,
              title: 'shot',
              image: '@/src/assets/images/shot.png',
              details: {
                subSections: [
                  {
                    id: 1,
                    title: 'what_is_it',
                    content: 'shot_content_1',
                    isExpandable: true
                  },
                  {
                    id: 2,
                    title: 'how_use_it',
                    content: 'shot_content_2',
                    isExpandable: true
                  },
                  {
                    id: 3,
                    title: 'pregnancy_prevention_effectiveness',
                    content: 'shot_content_3',
                    isExpandable: true
                  },
                  {
                    id: 4,
                    title: 'positive_negative_effect',
                    content: 'shot_content_4',
                    isExpandable: true
                  },
                  {
                    id: 5,
                    title: 'how_where_get_it',
                    content: 'shot_content_5',
                    isExpandable: true
                  },
                  {
                    id: 6,
                    title: 'who_shouldnt_use_it_masc',
                    content: 'shot_content_6',
                    isExpandable: true
                  }
                ],
                source: 'bedsider_association'
              }
            },
            {
              id: 5,
              title: 'patch',
              image: '@/src/assets/images/path.png',
              details: {
                subSections: [
                  {
                    id: 1,
                    title: 'what_is_it',
                    content: 'patch_content_1',
                    isExpandable: true
                  },
                  {
                    id: 2,
                    title: 'how_use_it',
                    content: 'patch_content_2',
                    isExpandable: true
                  },
                  {
                    id: 3,
                    title: 'pregnancy_prevention_effectiveness',
                    content: 'patch_content_3',
                    isExpandable: true
                  },
                  {
                    id: 4,
                    title: 'positive_negative_effect',
                    content: 'patch_content_4',
                    isExpandable: true
                  },
                  {
                    id: 5,
                    title: 'how_where_get_it',
                    content: 'patch_content_5',
                    isExpandable: true
                  },
                  {
                    id: 6,
                    title: 'who_shouldnt_use_it_masc',
                    content: 'patch_content_6',
                    isExpandable: true
                  },
                  {
                    id: 7,
                    title: 'more_information',
                    content: 'patch_content_7',
                    isExpandable: true
                  }
                ],
                source: 'bedsider_association'
              }
            },
            {
              id: 6,
              title: 'pill',
              image: '@/src/assets/images/pill.png',
              details: {
                subSections: [
                  {
                    id: 1,
                    title: 'what_is_it',
                    content: 'pill_content_1',
                    isExpandable: true
                  },
                  {
                    id: 2,
                    title: 'how_use_it',
                    content: 'pill_content_2',
                    isExpandable: true
                  },
                  {
                    id: 3,
                    title: 'pregnancy_prevention_effectiveness',
                    content: 'pill_content_3',
                    isExpandable: true
                  },
                  {
                    id: 4,
                    title: 'positive_negative_effect',
                    content: 'pill_content_4',
                    isExpandable: true
                  },
                  {
                    id: 5,
                    title: 'how_where_get_it',
                    content: 'pill_content_5',
                    isExpandable: true
                  },
                  {
                    id: 6,
                    title: 'who_shouldnt_use_it_masc',
                    content: 'pill_content_6',
                    isExpandable: true
                  },
                  {
                    id: 7,
                    title: 'more_information',
                    content: 'pill_content_7',
                    isExpandable: true
                  }
                ],
                source: 'bedsider_association'
              }
            },
            {
              id: 7,
              title: 'ring',
              image: '@/src/assets/images/ring.png',
              details: {
                subSections: [
                  {
                    id: 1,
                    title: 'what_is_it',
                    content: 'ring_content_1',
                    isExpandable: true
                  },
                  {
                    id: 2,
                    title: 'how_use_it',
                    content: 'ring_content_2',
                    isExpandable: true
                  },
                  {
                    id: 3,
                    title: 'pregnancy_prevention_effectiveness',
                    content: 'ring_content_3',
                    isExpandable: true
                  },
                  {
                    id: 4,
                    title: 'positive_negative_effect',
                    content: 'ring_content_4',
                    isExpandable: true
                  },
                  {
                    id: 5,
                    title: 'how_where_get_it',
                    content: 'ring_content_5',
                    isExpandable: true
                  },
                  {
                    id: 6,
                    title: 'who_shouldnt_use_it_masc',
                    content: 'ring_content_6',
                    isExpandable: true
                  },
                  {
                    id: 7,
                    title: 'more_information',
                    content: 'ring_content_7',
                    isExpandable: true
                  }
                ],
                source: 'bedsider_association'
              }
            },
            {
              id: 8,
              title: 'other_barriers',
              image: '@/src/assets/images/other_barriers.png',
              details: {
                subSections: [
                  {
                    id: 1,
                    title: 'what_is_it',
                    content: 'other_barriers_content_1',
                    isExpandable: true
                  },
                  {
                    id: 2,
                    title: 'how_use_it',
                    content: 'other_barriers_content_2',
                    isExpandable: true
                  },
                  {
                    id: 3,
                    title: 'pregnancy_prevention_effectiveness',
                    content: 'other_barriers_content_3',
                    isExpandable: true
                  },
                  {
                    id: 4,
                    title: 'positive_negative_effect',
                    content: 'other_barriers_content_4',
                    isExpandable: true
                  },
                  {
                    id: 5,
                    title: 'how_where_get_it',
                    content: 'other_barriers_content_5',
                    isExpandable: true
                  },
                  {
                    id: 6,
                    title: 'who_shouldnt_use_it_masc',
                    content: 'other_barriers_content_6',
                    isExpandable: true
                  },
                  {
                    id: 7,
                    title: 'more_information',
                    content: 'other_barriers_content_7',
                    isExpandable: true
                  }
                ],
                source: 'bedsider_association'
              }
            },
            {
              id: 9,
              title: 'condom',
              image: '@/src/assets/images/condom.png',
              details: {
                subSections: [
                  {
                    id: 1,
                    title: 'what_is_it',
                    content: 'condom_content_1',
                    isExpandable: true
                  },
                  {
                    id: 2,
                    title: 'how_use_it',
                    content: 'condom_content_2',
                    isExpandable: true
                  },
                  {
                    id: 3,
                    title: 'pregnancy_prevention_effectiveness',
                    content: 'condom_content_3',
                    isExpandable: true
                  },
                  {
                    id: 4,
                    title: 'positive_negative_effect',
                    content: 'condom_content_4',
                    isExpandable: true
                  },
                  {
                    id: 5,
                    title: 'how_where_get_it',
                    content: 'condom_content_5',
                    isExpandable: true
                  },
                  {
                    id: 6,
                    title: 'who_shouldnt_use_it_masc',
                    content: 'condom_content_6',
                    isExpandable: true
                  },
                  {
                    id: 7,
                    title: 'more_information',
                    content: 'condom_content_7',
                    isExpandable: true
                  }
                ],
                source: 'bedsider_association'
              }
            },
            {
              id: 10,
              title: 'pull_out',
                image: '@/src/assets/images/pull_out.png',
              details: {
                subSections: [
                  {
                    id: 1,
                    title: 'what_is_it',
                    content: 'pull_out_content_1',
                    isExpandable: true
                  },
                  {
                    id: 2,
                    title: 'how_use_it',
                    content: 'pull_out_content_2',
                    isExpandable: true
                  },
                  {
                    id: 3,
                    title: 'pregnancy_prevention_effectiveness',
                    content: 'pull_out_content_3',
                    isExpandable: true
                  },
                  {
                    id: 4,
                    title: 'positive_negative_effect',
                    content: 'pull_out_content_4',
                    isExpandable: true
                  },
                  {
                    id: 5,
                    title: 'who_shouldnt_use_it_masc',
                    content: 'pull_out_content_5',
                    isExpandable: true
                  },
                  {
                    id: 6,
                    title: 'more_information',
                    content: 'pull_out_content_6',
                    isExpandable: true
                  }
                ],
                source: 'bedsider_association'
              }
            },
            {
              id: 11,
              title: 'tubes_tied',
              image: '@/src/assets/images/trompes.png',
              details: {
                subSections: [
                  {
                    id: 1,
                    title: 'what_is_it',
                    content: 'tubes_tied_content_1',
                    isExpandable: true
                  },
                  {
                    id: 2,
                    title: 'how_use_it',
                    content: 'tubes_tied_content_2',
                    isExpandable: true
                  },
                  {
                    id: 3,
                    title: 'pregnancy_prevention_effectiveness',
                    content: 'tubes_tied_content_3',
                    isExpandable: true
                  },
                  {
                    id: 4,
                    title: 'positive_negative_effect',
                    content: 'tubes_tied_content_4',
                    isExpandable: true
                  },
                  {
                    id: 5,
                    title: 'how_where_get_it',
                    content: 'tubes_tied_content_5',
                    isExpandable: true
                  },
                  {
                    id: 6,
                    title: 'who_shouldnt_use_it_masc',
                    content: 'tubes_tied_content_6',
                    isExpandable: true
                  },
                  {
                    id: 7,
                    title: 'more_information',
                    content: 'tubes_tied_content_7',
                    isExpandable: true
                  }
                ],
                source: 'bedsider_association'
              }
            },
            {
              id: 12,
              title: 'rhythm',
              image: '@/src/assets/images/observation.png',
              details: {
                subSections: [
                  {
                    id: 1,
                    title: 'what_is_it',
                    content: 'rhythm_content_1',
                    isExpandable: true
                  },
                  {
                    id: 2,
                    title: 'how_use_it',
                    content: 'rhythm_content_2',
                    isExpandable: true
                  },
                  {
                    id: 3,
                    title: 'pregnancy_prevention_effectiveness',
                    content: 'rhythm_content_3',
                    isExpandable: true
                  },
                  {
                    id: 4,
                    title: 'positive_negative_effect',
                    content: 'rhythm_content_4',
                    isExpandable: true
                  },
                  
                  {
                    id: 5,
                    title: 'who_shouldnt_use_it_masc',
                    content: 'rhythm_content_5',
                    isExpandable: true
                  },
                  {
                    id: 6,
                    title: 'more_information',
                    content: 'rhythm_content_6',
                    isExpandable: true
                  }
                ],
                source: 'bedsider_association'
              }
            },
            {
              id: 13,
              title: 'practicing_abstinence',
              image: '@/src/assets/images/abstinence.png',
              details: {
                description: 'practicing_abstinence_content',
                source: 'bedsider_association'
              }
            }
          ]
        }
      },
      {
        id: 3,
        title: 'i_had_unprotected_sex',
        content: [{}],
        route: '/(tabs)/info/[categories]/contraception/unprotected-sex',
        image: '@/src/assets/images/contraceptionIcon.png',
        details: {
          title: 'i_had_unprotected_sex',
          headerTitle: 'i_had_unprotected_sex',
          sectionTitle: 'i_had_unprotected_sex',
          image: require('@/src/assets/images/contraceptionIcon.png'),
          subSections: [
            {
              id: 1,
              title: 'learn_ec',
              content: 'emergency_contraception_content_1',
              isExpandable: false,
              route: '/(tabs)/info/[categories]/contraception/emergency-contraception',
              image: {
                source: '@/src/assets/images/contraceptionIcon.png',
                caption: 'learn_ec'
              },
              details: {
                headerTitle: 'contraception',
                sectionTitle: 'learn_ec',
                title: 'learn_ec',
                image: require('@/src/assets/images/contraceptionIcon.png'),
                subSections: [
                  {
                    id: 1,
                    title: 'what_is_it',
                    content: 'learn_ec_content_1',
                    isExpandable: true
                  },
                  {
                    id: 2,
                    title: 'what_kinds_are_there',
                    content: 'learn_ec_content_2',
                    isExpandable: true
                  },
                  {
                    id: 3,
                    title: 'when_use_it',
                    content: 'learn_ec_content_3',
                    isExpandable: true
                  },
                  {
                    id: 4,
                    title: 'how_does_it_work',
                    content: 'learn_ec_content_4',
                    isExpandable: true
                  },
                  {
                    id: 5,
                    title: 'positive_negative_effect',
                    content: 'learn_ec_content_5',
                    isExpandable: true
                  },
                  {
                    id: 6,
                    title: 'how_where_get_it',
                    content: 'learn_ec_content_6',
                    isExpandable: true
                  },
                  {
                    id: 7,
                    title: 'are_they_safe',
                    content: 'learn_ec_content_7',
                    isExpandable: true
                  },
                  {
                    id: 8,
                    title: 'who_shouldnt_use_it_masc',
                    content: 'learn_ec_content_8',
                    isExpandable: true
                  }
                ]
              }
            },
            {
              id: 2,
              title: 'Info-STIs_STIsHeader',
              content: 'sti_short_info',
              isExpandable: false,
              image: {
                source: require('@/src/assets/images/stisIcon.png'),
                caption: 'concerned_sti_hiv'
              },
              route: '/(tabs)/info/[categories]/stis',
              details: {
                title: 'Info-STIs_STIsHeader',
                sectionTitle: 'concerned_sti_hiv',
                image: require('@/src/assets/images/stisIcon.png'),
                description: 'Info-STIs_STIsContent',
                subSections: [
                  {
                    id: 1,
                    title: 'sti_short_info',
                    route: '/(tabs)/info/[categories]/stis/sti-info',
                    content: 'sti_short_info',
                    isExpandable: false
                  },
                  {
                    id: 2,
                    title: 'preventing_sti',
                    content: 'preventing_sti_content',
                    isExpandable: true,
                    mainImage: '@/src/assets/images/stisIcon.png',
                    description: 'preventing_sti_content',
                    source: 'Centers for Disease Control',
                  },
                  {
                    id: 3,
                    title: 'getting_tested',
                    content: 'getting_tested_content',
                    isExpandable: true,
                    links: [
                                {
                                  text: 'el sitio web de CDC',
                                  url: 'https://www.cdc.gov/std/healthcomm/fact_sheets.htm'
                                },
                                {
                                  text: 'Completa este simple test de Planned Parenthood',
                                  url: 'https://tools.plannedparenthood.org/std/intro'
                                },
                                {
                                  text: 'the CDC website',
                                  url: 'https://www.cdc.gov/std/healthcomm/fact_sheets.htm'
                                },
                                {
                                  text: 'Take this simple quiz from Planned Parenthood',
                                  url: 'https://www.aafp.org/afp/2004/0201/p1099.html'
                                },
          
                              ],
                  },
                  {
                    id: 4,
                    title: 'talking_to_partner',
                    content: 'talking_to_partner_content',
                    isExpandable: true,
                    mainImage: '@/assets/images/stisIcon.png',
                    description: 'talking_to_partner_content',
                    source: 'Get Yourself Tested Campaign'
                  },
                  {
                    id: 5,
                    title: 'Info-STIs-Accordions_STIsFAQsTitle',
                    content: 'Info-STIs-Accordions_STIsFAQsContent',
                    isExpandable: true,
                    mainImage: '@/assets/images/stisIcon.png',
                    description: 'Info-STIs-Accordions_STIsFAQsContent',
                    items: [
                                {
                                  id: 1,
                                  title: 'Info-STIs-Accordions_STIsFAQsSubaccordion1',
                                  content: 'Info-STIs-Accordions_STIsFAQsSubaccordion1Content',
                                  isExpandable: true
                                },
                                {
                                  id: 2,
                                  title: 'Info-STIs-Accordions_STIsFAQsSubaccordion2',
                                  content: 'Info-STIs-Accordions_STIsFAQsSubaccordion2Content',
                                  isExpandable: true
                                },
                                {
                                  id: 3,
                                  title: 'Info-STIs-Accordions_STIsFAQsSubaccordion3',
                                  content: 'Info-STIs-Accordions_STIsFAQsSubaccordion3Content',
                                  isExpandable: true
                                },
                                {
                                  id: 4,
                                  title: 'Info-STIs-Accordions_STIsFAQsSubaccordion4',
                                  content: 'Info-STIs-Accordions_STIsFAQsSubaccordion4Content',
                                  isExpandable: true
                                }
                              ]
                  }
                ]
              }
            },
            {
              id: 3,
              title: 'concerned_pregnancy',
              content: 'concerned_pregnancy',
              route: '/(tabs)/info/[categories]/stis',
              isExpandable: false,
              image: {
                source: '@/src/assets/images/svg/contraceptionIcon.png',
                caption: 'concerned_pregnancy'
              },
              details: {
                headerTitle: 'contraception',
                sectionTitle: 'concerned_pregnancy',
                image: '@/src/assets/images/contraceptionIcon.png'
              }
            }
          ]
        }
      },
      {
        id: 4,
        title: 'preparing_for_clinic',
        route: '/(tabs)/info/[categories]/contraception/preparing-for-clinic',
        mainImage: require('@/src/assets/images/contraceptionIcon.png'),
        content: [],
        details: {
          headerTitle: 'preparing_for_clinic',
          sectionTitle: 'preparing_for_clinic',
          image: require('@/src/assets/images/contraceptionIcon.png'),
          subSections: [
          {
            id: 1,
            title: 'prepare_clinic_heading_1',
            content: 'prepare_clinic_content_1',
            isExpandable: true
          },
          {
            id: 2,
            title: 'prepare_clinic_heading_2',
            content: 'prepare_clinic_content_2',
            isExpandable: true
          },
          {
            id: 3,
            title: 'prepare_clinic_heading_3',
            content: 'prepare_clinic_content_3',
            isExpandable: true
          }
        ],
      }
      },
      {
        id: 5,
        title: 'Info-Contraception-Accordions_TalkingAboutContraceptionTitle',
        route: '/(tabs)/info/[categories]/contraception/taking-about-contraception',
        content: 'Info-Contraception-Accordions_TalkingAboutContraceptionContent',
        mainImage: require('@/src/assets/images/contraceptionIcon.png'),
        details: {
          links: [
            {
              text: 'Bedsider',
              url: 'https://www.bedsider.org/features/311-not-awkward-5-tips-for-talking-to-anyone-about-sex-and-birth-control?show_locale_unavailable=true'
            },
            {
              text: 'Your Life',
              url: 'https://www.your-life.com/en/your-questions/lets-talk-about-it'
            },
            {
              text: 'Planned Parenthood',
              url: 'https://www.plannedparenthood.org/learn/teens/stds-birth-control-pregnancy/how-do-i-talk-my-parents-about-birth-control-and-stds'
            }
          ]
        }
      },
      {
        id: 6,
        title: 'Info-Contraception-Accordions_CoercionTitle',
        content: 'Info-Contraception-Accordions_CoercionContent',
        route: '/(tabs)/info/[categories]/contraception/coercion',
        mainImage: require('@/src/assets/images/contraceptionIcon.png'),
      },
      {
        id: 7,
        title: 'Info-Contraception-Accordions_WhatIfTitle',
        route: '/(tabs)/info/[categories]/contraception/what-if-no-method-works',
        mainImage: require('@/src/assets/images/contraceptionIcon.png'),
        content: 'Info-Contraception-Accordions_WhatIfContent',
      },
      {
        id: 8,
        title: 'resources',
        content: 'contraception_resources_content',
        route: '/(tabs)/info/[categories]/contraception/resources',
        mainImage: require('@/src/assets/images/contraceptionIcon.png'),
        details : {
              links: [
                {
                  text: 'Bedsider',
                  url: 'https://www.bedsider.org/es'
                },
                {
                  text: 'Planned Parenthood',
                  url: 'https://www.plannedparenthood.org/'
                },
                {
                  text: 'Scarleteen',
                  url: 'https://www.scarleteen.com/article/sexual_health/birth_control_bingo'
                },
                {
                  text: 'Free the Pill',
                  url: 'https://freethepill.org/resources/where-can-i-get-birth-control-pills-online'
                }
              ]
        }
      }
    ]
  };

interface SearchDataItem {
  id: string;
  titleKey: string;
  descriptionKey: string;
  route?: string;
  params?: Record<string, any>;
  expandedItemId?: string | number;
  timestamp?: number;
}

export const INFO_SECTION_SEARCH_DATA: SearchDataItem[] = [
  {
    "id": "1",
    "titleKey": "menstruation_period",
    "descriptionKey": "menstruation_content",
    "route": "/(tabs)/info/[categories]/menstruation",
    "params": {
      "headerTitle": "menstruation_period",
      "backTitle": "back_button",
      "mainImage": "11",
      "description": "menstruation_content",
      "sections": [
        {
          "id": 1,
          "title": "menstrual_cycle_101",
          "content": [
            {}
          ],
          "route": "/(tabs)/info/[categories]/menstruation/menstrual-cycle",
          "titleKey": "menstrual_cycle_101",
          "contentKey": [
            {}
          ]
        },
        {
          "id": 2,
          "title": "first_period_to_last_period",
          "content": [
            {}
          ],
          "route": "/(tabs)/info/[categories]/menstruation/first-last-period",
          "titleKey": "first_period_to_last_period",
          "contentKey": [
            {}
          ]
        },
        {
          "id": 3,
          "title": "product_quiz",
          "content": [
            {}
          ],
          "titleKey": "product_quiz",
          "contentKey": [
            {}
          ]
        },
        {
          "id": 4,
          "title": "menstrual_products",
          "content": [
            {}
          ],
          "titleKey": "menstrual_products",
          "contentKey": [
            {}
          ]
        },
        {
          "id": 5,
          "title": "symptom_management",
          "content": [
            {}
          ],
          "titleKey": "symptom_management",
          "contentKey": [
            {}
          ]
        },
        {
          "id": 6,
          "title": "menstruation_related_disorders",
          "content": [
            {}
          ],
          "titleKey": "menstruation_related_disorders",
          "contentKey": [
            {}
          ]
        },
        {
          "id": 7,
          "title": "menstruation_faqs_title",
          "content": [
            {}
          ],
          "titleKey": "menstruation_faqs_title",
          "contentKey": [
            {}
          ]
        },
        {
          "id": 8,
          "title": "resources",
          "content": [
            {}
          ],
          "titleKey": "resources",
          "contentKey": [
            {}
          ]
        }
      ]
    },
    "timestamp": 1751738002872
  },
  {
    "id": "2",
    "titleKey": "menstrual_cycle_101",
    "descriptionKey": "menstrual_cycle_101_content",
    "route": "/(tabs)/info/[categories]/menstruation/menstrual-cycle",
    "params": {
      "headerTitle": "menstrual_cycle_101",
      "backTitle": "back_button",
      "mainImage": 20,
      "description": "menstrual_cycle_101_content"
    },
    "timestamp": 1751738007437
  },
  {
    "id": "3",
    "titleKey": "know_your_body",
    "descriptionKey": "know_your_body_content",
    "route": "/(tabs)/info/[categories]/menstruation/menstrual-cycle?expandedItemId=0",
    "params": {
      "headerTitle": "menstrual_cycle_101",
      "backTitle": "back_button",
      "mainImage": 20,
      "description": "menstrual_cycle_101_content"
    },
    "expandedItemId": "0",
    "timestamp": 1751738009739
  },
  {
    "id": "4",
    "titleKey": "ovulation",
    "descriptionKey": "ovulation_content",
    "route": "/(tabs)/info/[categories]/menstruation/menstrual-cycle?expandedItemId=1",
    "params": {
      "headerTitle": "menstrual_cycle_101",
      "backTitle": "back_button",
      "mainImage": 20,
      "description": "menstrual_cycle_101_content"
    },
    "expandedItemId": "1",
    "timestamp": 1751738014262
  },
  {
    "id": "5",
    "titleKey": "menstruation",
    "descriptionKey": "menstruation_period_content",
    "route": "/(tabs)/info/[categories]/menstruation/menstrual-cycle?expandedItemId=2",
    "params": {
      "headerTitle": "menstrual_cycle_101",
      "backTitle": "back_button",
      "mainImage": 20,
      "description": "menstrual_cycle_101_content"
    },
    "expandedItemId": "2",
    "timestamp": 1751738017125
  },
  {
    "id": "6",
    "titleKey": "how_does_birth_control_affect_my_cycle",
    "descriptionKey": "how_does_birth_control_affect_my_cycle_content",
    "route": "/(tabs)/info/[categories]/menstruation/menstrual-cycle?expandedItemId=3",
    "params": {
      "headerTitle": "menstrual_cycle_101",
      "backTitle": "back_button",
      "mainImage": 20,
      "description": "menstrual_cycle_101_content"
    },
    "expandedItemId": "3",
    "timestamp": 1751738020524
  },
  {
    "id": "7",
    "titleKey": "what_is_a_regular_period",
    "descriptionKey": "what_is_a_regular_period_content",
    "route": "/(tabs)/info/[categories]/menstruation/menstrual-cycle?expandedItemId=4",
    "params": {
      "headerTitle": "menstrual_cycle_101",
      "backTitle": "back_button",
      "mainImage": 20,
      "description": "menstrual_cycle_101_content"
    },
    "expandedItemId": "4",
    "timestamp": 1751738026291
  },
  {
    "id": "8",
    "titleKey": "what_happens_during_a_period",
    "descriptionKey": "what_happens_during_a_period_content",
    "route": "/(tabs)/info/[categories]/menstruation/menstrual-cycle?expandedItemId=5",
    "params": {
      "headerTitle": "menstrual_cycle_101",
      "backTitle": "back_button",
      "mainImage": 20,
      "description": "menstrual_cycle_101_content"
    },
    "expandedItemId": "5",
    "timestamp": 1751738028442
  },
  {
    "id": "9",
    "titleKey": "mental_and_emotional_health",
    "descriptionKey": "mental_and_emotional_health_content",
    "route": "/(tabs)/info/[categories]/menstruation/menstrual-cycle?expandedItemId=6",
    "params": {
      "headerTitle": "menstrual_cycle_101",
      "backTitle": "back_button",
      "mainImage": 20,
      "description": "menstrual_cycle_101_content"
    },
    "expandedItemId": "6",
    "timestamp": 1751738030676
  },
  {
    "id": "10",
    "titleKey": "first_period_to_last_period",
    "descriptionKey": "first_period_to_last_period_content",
    "route": "/(tabs)/info/[categories]/menstruation/first-last-period",
    "params": {
      "headerTitle": "first_period_to_last_period",
      "backTitle": "back_button",
      "mainImage": 11,
      "description": "first_period_to_last_period_content"
    },
    "timestamp": 1751738043189
  },
  {
    "id": "11",
    "titleKey": "menarche",
    "descriptionKey": "menarche_content",
    "route": "/(tabs)/info/[categories]/menstruation/menarquia",
    "params": {
      "route": "/(tabs)/info/[categories]/menstruation/menarquia",
      "backTitle": "back_button",
      "headerTitle": "menarche",
      "description": "menarche_content",
      "title": "menarche",
      "mainImage": 60,
      "translationKey": "menarche",
      "descriptionKey": "menarche_content"
    },
    "timestamp": 1751738045494
  },
  {
    "id": "12",
    "titleKey": "how_to_prepare",
    "descriptionKey": "menarche_content_1",
    "route": "/(tabs)/info/[categories]/menstruation/menarquia?expandedItemId=1",
    "params": {
      "route": "/(tabs)/info/[categories]/menstruation/menarquia",
      "backTitle": "back_button",
      "headerTitle": "menarche",
      "description": "menarche_content",
      "title": "menarche",
      "mainImage": 60,
      "translationKey": "menarche",
      "descriptionKey": "menarche_content"
    },
    "expandedItemId": "1",
    "timestamp": 1751738048126
  },
  {
    "id": "13",
    "titleKey": "whats_it_mean",
    "descriptionKey": "menarche_content_2",
    "route": "/(tabs)/info/[categories]/menstruation/menarquia?expandedItemId=2",
    "params": {
      "route": "/(tabs)/info/[categories]/menstruation/menarquia",
      "backTitle": "back_button",
      "headerTitle": "menarche",
      "description": "menarche_content",
      "title": "menarche",
      "mainImage": 60,
      "translationKey": "menarche",
      "descriptionKey": "menarche_content"
    },
    "expandedItemId": "2",
    "timestamp": 1751738052363
  },
  {
    "id": "14",
    "titleKey": "common_misconceptions",
    "descriptionKey": "menarche_content_3",
    "route": "/(tabs)/info/[categories]/menstruation/menarquia?expandedItemId=3",
    "params": {
      "route": "/(tabs)/info/[categories]/menstruation/menarquia",
      "backTitle": "back_button",
      "headerTitle": "menarche",
      "description": "menarche_content",
      "title": "menarche",
      "mainImage": 60,
      "translationKey": "menarche",
      "descriptionKey": "menarche_content"
    },
    "expandedItemId": "3",
    "timestamp": 1751738054631
  },
  {
    "id": "15",
    "titleKey": "how_to_find_support",
    "descriptionKey": "menarche_content_4",
    "route": "/(tabs)/info/[categories]/menstruation/menarquia?expandedItemId=4",
    "params": {
      "route": "/(tabs)/info/[categories]/menstruation/menarquia",
      "backTitle": "back_button",
      "headerTitle": "menarche",
      "description": "menarche_content",
      "title": "menarche",
      "mainImage": 60,
      "translationKey": "menarche",
      "descriptionKey": "menarche_content"
    },
    "expandedItemId": "4",
    "timestamp": 1751738058533
  },
  {
    "id": "16",
    "titleKey": "first_period_stories",
    "descriptionKey": "menarche_content_5",
    "route": "/(tabs)/info/[categories]/menstruation/menarquia?expandedItemId=5",
    "params": {
      "route": "/(tabs)/info/[categories]/menstruation/menarquia",
      "backTitle": "back_button",
      "headerTitle": "menarche",
      "description": "menarche_content",
      "title": "menarche",
      "mainImage": 60,
      "translationKey": "menarche",
      "descriptionKey": "menarche_content"
    },
    "expandedItemId": "5",
    "timestamp": 1751738060877
  },
  {
    "id": "17",
    "titleKey": "menopause",
    "descriptionKey": "menopause_content",
    "route": "/(tabs)/info/[categories]/menstruation/menopause",
    "params": {
      "route": "/(tabs)/info/[categories]/menstruation/menopause",
      "backTitle": "back_button",
      "headerTitle": "menopause",
      "description": "menopause_content",
      "title": "menopause",
      "mainImage": 61,
      "translationKey": "menopause",
      "descriptionKey": "menopause_content"
    },
    "timestamp": 1751738067803
  },
  {
    "id": "18",
    "titleKey": "what_is_it_p",
    "descriptionKey": "menopause_content_1",
    "route": "/(tabs)/info/[categories]/menstruation/menopause?expandedItemId=1",
    "params": {
      "route": "/(tabs)/info/[categories]/menstruation/menopause",
      "backTitle": "back_button",
      "headerTitle": "menopause",
      "description": "menopause_content",
      "title": "menopause",
      "mainImage": 61,
      "translationKey": "menopause",
      "descriptionKey": "menopause_content"
    },
    "expandedItemId": "1",
    "timestamp": 1751738069904
  },
  {
    "id": "19",
    "titleKey": "symptoms_bold_1",
    "descriptionKey": "menopause_content_2",
    "route": "/(tabs)/info/[categories]/menstruation/menopause?expandedItemId=2",
    "params": {
      "route": "/(tabs)/info/[categories]/menstruation/menopause",
      "backTitle": "back_button",
      "headerTitle": "menopause",
      "description": "menopause_content",
      "title": "menopause",
      "mainImage": 61,
      "translationKey": "menopause",
      "descriptionKey": "menopause_content"
    },
    "expandedItemId": "2",
    "timestamp": 1751738074517
  },
  {
    "id": "20",
    "titleKey": "symptom_management",
    "descriptionKey": "menopause_content_3",
    "route": "/(tabs)/info/[categories]/menstruation/menopause?expandedItemId=3",
    "params": {
      "route": "/(tabs)/info/[categories]/menstruation/menopause",
      "backTitle": "back_button",
      "headerTitle": "menopause",
      "description": "menopause_content",
      "title": "menopause",
      "mainImage": 61,
      "translationKey": "menopause",
      "descriptionKey": "menopause_content"
    },
    "expandedItemId": "3",
    "timestamp": 1751738076474
  },
  {
    "id": "21",
    "titleKey": "common_misconceptions",
    "descriptionKey": "menopause_content_4",
    "route": "/(tabs)/info/[categories]/menstruation/menopause?expandedItemId=4",
    "params": {
      "route": "/(tabs)/info/[categories]/menstruation/menopause",
      "backTitle": "back_button",
      "headerTitle": "menopause",
      "description": "menopause_content",
      "title": "menopause",
      "mainImage": 61,
      "translationKey": "menopause",
      "descriptionKey": "menopause_content"
    },
    "expandedItemId": "4",
    "timestamp": 1751738081862
  },
  {
    "id": "22",
    "titleKey": "mental_health_impacts",
    "descriptionKey": "menopause_content_5",
    "route": "/(tabs)/info/[categories]/menstruation/menopause?expandedItemId=5",
    "params": {
      "route": "/(tabs)/info/[categories]/menstruation/menopause",
      "backTitle": "back_button",
      "headerTitle": "menopause",
      "description": "menopause_content",
      "title": "menopause",
      "mainImage": 61,
      "translationKey": "menopause",
      "descriptionKey": "menopause_content"
    },
    "expandedItemId": "5",
    "timestamp": 1751738085989
  },
  {
    "id": "23",
    "titleKey": "menstrual_products",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/menstruation/menstrual-products",
    "params": {
      "headerTitle": "menstrual_products",
      "backTitle": "back_button",
      "description": "",
      "translationKey": "menstrual_products",
      "sections": [
        {
          "id": 1,
          "title": "reusable_pad",
          "content": ""
        },
        {
          "id": 2,
          "title": "disposable_pad",
          "content": ""
        },
        {
          "id": 3,
          "title": "tampon",
          "content": ""
        },
        {
          "id": 4,
          "title": "menstrual_cup",
          "content": ""
        },
        {
          "id": 5,
          "title": "menstrual_disc",
          "content": ""
        },
        {
          "id": 6,
          "title": "period_underwear",
          "content": ""
        },
        {
          "id": 7,
          "title": "liner",
          "content": ""
        }
      ]
    },
    "timestamp": 1751738096974
  },
  {
    "id": "24",
    "titleKey": "reusable_pad",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]",
    "params": {
      "productId": 1,
      "fromSearch": true
    },
    "timestamp": 1751738100246
  },
  {
    "id": "25",
    "titleKey": "what_is_it_p",
    "descriptionKey": "what_is_it_reusable_pad_content_1",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=0",
    "params": {
      "productId": 1,
      "fromSearch": true
    },
    "expandedItemId": "0",
    "timestamp": 1751738103774
  },
  {
    "id": "26",
    "titleKey": "how_is_it_used_plural",
    "descriptionKey": "reusable_pad_content_2",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=1",
    "params": {
      "productId": 1,
      "fromSearch": true
    },
    "expandedItemId": "1",
    "timestamp": 1751738106139
  },
  {
    "id": "27",
    "titleKey": "reusable_pad_content_3",
    "descriptionKey": "reusable_pad_content_3",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=2",
    "params": {
      "productId": 1,
      "fromSearch": true
    },
    "expandedItemId": "2",
    "timestamp": 1751738108095
  },
  {
    "id": "28",
    "titleKey": "what_do_you_do_after_you_use_it_plural_fem",
    "descriptionKey": "reusable_pad_content_4",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=3",
    "params": {
      "productId": 1,
      "fromSearch": true
    },
    "expandedItemId": "3",
    "timestamp": 1751738109760
  },
  {
    "id": "29",
    "titleKey": "how_does_it_feel_plural",
    "descriptionKey": "reusable_pad_content_5",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=4",
    "params": {
      "productId": 1,
      "fromSearch": true
    },
    "expandedItemId": "4",
    "timestamp": 1751738111959
  },
  {
    "id": "30",
    "titleKey": "where_can_you_get_it_plural_fem",
    "descriptionKey": "reusable_pad_content_6",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=5",
    "params": {
      "productId": 1,
      "fromSearch": true
    },
    "expandedItemId": "5",
    "timestamp": 1751738114024
  },
  {
    "id": "31",
    "titleKey": "how_much_does_it_cost_plural",
    "descriptionKey": "reusable_pad_content_7",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=6",
    "params": {
      "productId": 1,
      "fromSearch": true
    },
    "expandedItemId": "6",
    "timestamp": 1751738115839
  },
  {
    "id": "32",
    "titleKey": "disposable_pad",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]",
    "params": {
      "productId": 2,
      "fromSearch": true
    },
    "timestamp": 1751738123798
  },
  {
    "id": "33",
    "titleKey": "what_is_it_p",
    "descriptionKey": "disposable_pad_content_1",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=0",
    "params": {
      "productId": 2,
      "fromSearch": true
    },
    "expandedItemId": "0",
    "timestamp": 1751738125895
  },
  {
    "id": "34",
    "titleKey": "how_is_it_used_plural",
    "descriptionKey": "disposable_pad_content_2",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=1",
    "params": {
      "productId": 2,
      "fromSearch": true
    },
    "expandedItemId": "1",
    "timestamp": 1751738128238
  },
  {
    "id": "35",
    "titleKey": "when_do_you_change_it_plural_fem",
    "descriptionKey": "disposable_pad_content_3",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=2",
    "params": {
      "productId": 2,
      "fromSearch": true
    },
    "expandedItemId": "2",
    "timestamp": 1751738130174
  },
  {
    "id": "36",
    "titleKey": "what_do_you_do_after_you_use_it_plural_fem",
    "descriptionKey": "disposable_pad_content_4",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=3",
    "params": {
      "productId": 2,
      "fromSearch": true
    },
    "expandedItemId": "3",
    "timestamp": 1751738132108
  },
  {
    "id": "37",
    "titleKey": "how_does_it_feel_plural",
    "descriptionKey": "disposable_pad_content_5",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=4",
    "params": {
      "productId": 2,
      "fromSearch": true
    },
    "expandedItemId": "4",
    "timestamp": 1751738134023
  },
  {
    "id": "38",
    "titleKey": "where_can_you_get_it_plural_fem",
    "descriptionKey": "disposable_pad_content_6",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=5",
    "params": {
      "productId": 2,
      "fromSearch": true
    },
    "expandedItemId": "5",
    "timestamp": 1751738136000
  },
  {
    "id": "39",
    "titleKey": "how_much_does_it_cost_plural",
    "descriptionKey": "disposable_pad_content_7",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=6",
    "params": {
      "productId": 2,
      "fromSearch": true
    },
    "expandedItemId": "6",
    "timestamp": 1751738138171
  },
  {
    "id": "40",
    "titleKey": "tampon",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]",
    "params": {
      "productId": 3,
      "fromSearch": true
    },
    "timestamp": 1751738151359
  },
  {
    "id": "41",
    "titleKey": "what_is_it_p",
    "descriptionKey": "tampon_content_1",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=0",
    "params": {
      "productId": 3,
      "fromSearch": true
    },
    "expandedItemId": "0",
    "timestamp": 1751738153323
  },
  {
    "id": "42",
    "titleKey": "how_is_it_used_plural",
    "descriptionKey": "tampon_content_2",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=1",
    "params": {
      "productId": 3,
      "fromSearch": true
    },
    "expandedItemId": "1",
    "timestamp": 1751738155640
  },
  {
    "id": "43",
    "titleKey": "when_do_you_change_it_plural_fem",
    "descriptionKey": "tampon_content_3",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=2",
    "params": {
      "productId": 3,
      "fromSearch": true
    },
    "expandedItemId": "2",
    "timestamp": 1751738160416
  },
  {
    "id": "44",
    "titleKey": "what_do_you_do_after_you_use_it_plural_fem",
    "descriptionKey": "tampon_content_4",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=3",
    "params": {
      "productId": 3,
      "fromSearch": true
    },
    "expandedItemId": "3",
    "timestamp": 1751738165139
  },
  {
    "id": "45",
    "titleKey": "how_does_it_feel_plural",
    "descriptionKey": "tampon_content_5",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=4",
    "params": {
      "productId": 3,
      "fromSearch": true
    },
    "expandedItemId": "4",
    "timestamp": 1751738167048
  },
  {
    "id": "46",
    "titleKey": "where_can_you_get_it_plural_fem",
    "descriptionKey": "tampon_content_6",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=5",
    "params": {
      "productId": 3,
      "fromSearch": true
    },
    "expandedItemId": "5",
    "timestamp": 1751738168768
  },
  {
    "id": "47",
    "titleKey": "how_much_does_it_cost_plural",
    "descriptionKey": "tampon_content_7",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=6",
    "params": {
      "productId": 3,
      "fromSearch": true
    },
    "expandedItemId": "6",
    "timestamp": 1751738170937
  },
  {
    "id": "48",
    "titleKey": "menstrual_cup",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]",
    "params": {
      "productId": 4,
      "fromSearch": true
    },
    "timestamp": 1751738179464
  },
  {
    "id": "49",
    "titleKey": "what_is_it_p",
    "descriptionKey": "menstrual_cup_content_1",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=0",
    "params": {
      "productId": 4,
      "fromSearch": true
    },
    "expandedItemId": "0",
    "timestamp": 1751738181296
  },
  {
    "id": "50",
    "titleKey": "how_is_it_used_plural",
    "descriptionKey": "menstrual_cup_content_2",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=1",
    "params": {
      "productId": 4,
      "fromSearch": true
    },
    "expandedItemId": "1",
    "timestamp": 1751738183522
  },
  {
    "id": "51",
    "titleKey": "when_do_you_change_it_plural_fem",
    "descriptionKey": "menstrual_cup_content_3",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=2",
    "params": {
      "productId": 4,
      "fromSearch": true
    },
    "expandedItemId": "2",
    "timestamp": 1751738185368
  },
  {
    "id": "52",
    "titleKey": "what_do_you_do_after_you_use_it_plural_fem",
    "descriptionKey": "menstrual_cup_content_4",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=3",
    "params": {
      "productId": 4,
      "fromSearch": true
    },
    "expandedItemId": "3",
    "timestamp": 1751738187216
  },
  {
    "id": "53",
    "titleKey": "how_does_it_feel_plural",
    "descriptionKey": "menstrual_cup_content_5",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=4",
    "params": {
      "productId": 4,
      "fromSearch": true
    },
    "expandedItemId": "4",
    "timestamp": 1751738189105
  },
  {
    "id": "54",
    "titleKey": "where_can_you_get_it_plural_fem",
    "descriptionKey": "menstrual_cup_content_6",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=5",
    "params": {
      "productId": 4,
      "fromSearch": true
    },
    "expandedItemId": "5",
    "timestamp": 1751738191187
  },
  {
    "id": "55",
    "titleKey": "how_much_does_it_cost_plural",
    "descriptionKey": "menstrual_cup_content_7",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=6",
    "params": {
      "productId": 4,
      "fromSearch": true
    },
    "expandedItemId": "6",
    "timestamp": 1751738193010
  },
  {
    "id": "56",
    "titleKey": "menstrual_disc",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]",
    "params": {
      "productId": 5,
      "fromSearch": true
    },
    "timestamp": 1751738205649
  },
  {
    "id": "57",
    "titleKey": "what_is_it_p",
    "descriptionKey": "menstrual_disc_content_1",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=0",
    "params": {
      "productId": 5,
      "fromSearch": true
    },
    "expandedItemId": "0",
    "timestamp": 1751738207585
  },
  {
    "id": "58",
    "titleKey": "how_is_it_used_plural",
    "descriptionKey": "menstrual_disc_content_2",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=1",
    "params": {
      "productId": 5,
      "fromSearch": true
    },
    "expandedItemId": "1",
    "timestamp": 1751738209520
  },
  {
    "id": "59",
    "titleKey": "when_do_you_change_it_plural_fem",
    "descriptionKey": "menstrual_disc_content_3",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=2",
    "params": {
      "productId": 5,
      "fromSearch": true
    },
    "expandedItemId": "2",
    "timestamp": 1751738212993
  },
  {
    "id": "60",
    "titleKey": "what_do_you_do_after_you_use_it_plural_fem",
    "descriptionKey": "menstrual_disc_content_4",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=3",
    "params": {
      "productId": 5,
      "fromSearch": true
    },
    "expandedItemId": "3",
    "timestamp": 1751738215337
  },
  {
    "id": "61",
    "titleKey": "how_does_it_feel_plural",
    "descriptionKey": "menstrual_disc_content_5",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=4",
    "params": {
      "productId": 5,
      "fromSearch": true
    },
    "expandedItemId": "4",
    "timestamp": 1751738217291
  },
  {
    "id": "62",
    "titleKey": "where_can_you_get_it_plural_fem",
    "descriptionKey": "menstrual_disc_content_6",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=5",
    "params": {
      "productId": 5,
      "fromSearch": true
    },
    "expandedItemId": "5",
    "timestamp": 1751738219417
  },
  {
    "id": "63",
    "titleKey": "how_much_does_it_cost_plural",
    "descriptionKey": "menstrual_disc_content_7",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=6",
    "params": {
      "productId": 5,
      "fromSearch": true
    },
    "expandedItemId": "6",
    "timestamp": 1751738221419
  },
  {
    "id": "64",
    "titleKey": "period_underwear",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]",
    "params": {
      "productId": 6,
      "fromSearch": true
    },
    "timestamp": 1751738236945
  },
  {
    "id": "65",
    "titleKey": "what_is_it_p",
    "descriptionKey": "period_underwear_content_1",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=0",
    "params": {
      "productId": 6,
      "fromSearch": true
    },
    "expandedItemId": "0",
    "timestamp": 1751738238440
  },
  {
    "id": "66",
    "titleKey": "how_is_it_used_plural",
    "descriptionKey": "period_underwear_content_2",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=1",
    "params": {
      "productId": 6,
      "fromSearch": true
    },
    "expandedItemId": "1",
    "timestamp": 1751738240105
  },
  {
    "id": "67",
    "titleKey": "when_do_you_change_it_plural_fem",
    "descriptionKey": "period_underwear_content_3",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=2",
    "params": {
      "productId": 6,
      "fromSearch": true
    },
    "expandedItemId": "2",
    "timestamp": 1751738241855
  },
  {
    "id": "68",
    "titleKey": "what_do_you_do_after_you_use_it_plural_fem",
    "descriptionKey": "period_underwear_content_4",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=3",
    "params": {
      "productId": 6,
      "fromSearch": true
    },
    "expandedItemId": "3",
    "timestamp": 1751738243888
  },
  {
    "id": "69",
    "titleKey": "how_does_it_feel_plural",
    "descriptionKey": "period_underwear_content_5",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=4",
    "params": {
      "productId": 6,
      "fromSearch": true
    },
    "expandedItemId": "4",
    "timestamp": 1751738245919
  },
  {
    "id": "70",
    "titleKey": "where_can_you_get_it_plural_fem",
    "descriptionKey": "period_underwear_content_6",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=5",
    "params": {
      "productId": 6,
      "fromSearch": true
    },
    "expandedItemId": "5",
    "timestamp": 1751738247939
  },
  {
    "id": "71",
    "titleKey": "how_much_does_it_cost_plural",
    "descriptionKey": "period_underwear_content_7",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=6",
    "params": {
      "productId": 6,
      "fromSearch": true
    },
    "expandedItemId": "6",
    "timestamp": 1751738249891
  },
  {
    "id": "72",
    "titleKey": "liner",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]",
    "params": {
      "productId": 7,
      "fromSearch": true
    },
    "timestamp": 1751738263514
  },
  {
    "id": "73",
    "titleKey": "what_is_it_p",
    "descriptionKey": "liner_content_1",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=0",
    "params": {
      "productId": 7,
      "fromSearch": true
    },
    "expandedItemId": "0",
    "timestamp": 1751738266642
  },
  {
    "id": "74",
    "titleKey": "how_is_it_used_plural",
    "descriptionKey": "liner_content_2",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=1",
    "params": {
      "productId": 7,
      "fromSearch": true
    },
    "expandedItemId": "1",
    "timestamp": 1751738269737
  },
  {
    "id": "75",
    "titleKey": "when_do_you_change_it_plural_fem",
    "descriptionKey": "liner_content_3",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=2",
    "params": {
      "productId": 7,
      "fromSearch": true
    },
    "expandedItemId": "2",
    "timestamp": 1751738271507
  },
  {
    "id": "76",
    "titleKey": "what_do_you_do_after_you_use_it_plural_fem",
    "descriptionKey": "liner_content_4",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=3",
    "params": {
      "productId": 7,
      "fromSearch": true
    },
    "expandedItemId": "3",
    "timestamp": 1751738273332
  },
  {
    "id": "77",
    "titleKey": "how_does_it_feel_plural",
    "descriptionKey": "liner_content_5",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=4",
    "params": {
      "productId": 7,
      "fromSearch": true
    },
    "expandedItemId": "4",
    "timestamp": 1751738275235
  },
  {
    "id": "78",
    "titleKey": "where_can_you_get_it_plural_fem",
    "descriptionKey": "liner_content_6",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=5",
    "params": {
      "productId": 7,
      "fromSearch": true
    },
    "expandedItemId": "5",
    "timestamp": 1751738277029
  },
  {
    "id": "79",
    "titleKey": "how_much_does_it_cost_plural",
    "descriptionKey": "liner_content_7",
    "route": "/(tabs)/info/[categories]/menstruation/products/[productId]?expandedItemId=6",
    "params": {
      "productId": 7,
      "fromSearch": true
    },
    "expandedItemId": "6",
    "timestamp": 1751738280059
  },
  {
    "id": "80",
    "titleKey": "symptom_management",
    "descriptionKey": "symptom_management_content",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management",
    "params": {
      "headerTitle": "symptom_management",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/menstruacionIcon.png",
      "description": "symptom_management_content",
      "items": [
        {
          "id": 1,
          "title": "bleeding_title",
          "content": "bleeding_title_content",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "social_stress_title",
          "content": "social_stress_content",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "cramps_title",
          "content": "cramps_content",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "other_pain_title",
          "content": "other_pain_content",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "bloating_and_other_gi_effects_title",
          "content": "bloating_and_other_gi_effects_content",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "nausea_and_fatigue_title",
          "content": "nausea_and_fatigue_content",
          "isExpandable": true
        },
        {
          "id": 7,
          "title": "mental_health_title",
          "content": "mental_health_content",
          "isExpandable": true
        },
        {
          "id": 8,
          "title": "dysphoria_title",
          "content": "dysphoria_content",
          "isExpandable": true
        }
      ]
    },
    "timestamp": 1751738304233
  },
  {
    "id": "81",
    "titleKey": "bleeding_title",
    "descriptionKey": "bleeding_title_content",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management?expandedItemId=0",
    "params": {
      "headerTitle": "menstruation",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/menstruacionIcon.png",
      "description": "symptom_management_content",
      "items": [
        {
          "id": 1,
          "title": "bleeding_title",
          "content": "bleeding_title_content",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "social_stress_title",
          "content": "social_stress_content",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "cramps_title",
          "content": "cramps_content",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "other_pain_title",
          "content": "other_pain_content",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "bloating_and_other_gi_effects_title",
          "content": "bloating_and_other_gi_effects_content",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "nausea_and_fatigue_title",
          "content": "nausea_and_fatigue_content",
          "isExpandable": true
        },
        {
          "id": 7,
          "title": "mental_health_title",
          "content": "mental_health_content",
          "isExpandable": true
        },
        {
          "id": 8,
          "title": "dysphoria_title",
          "content": "dysphoria_content",
          "isExpandable": true
        }
      ]
    },
    "expandedItemId": "0",
    "timestamp": 1751738305852
  },
  {
    "id": "82",
    "titleKey": "social_stress_title",
    "descriptionKey": "social_stress_content",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management?expandedItemId=1",
    "params": {
      "headerTitle": "menstruation",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/menstruacionIcon.png",
      "description": "symptom_management_content",
      "items": [
        {
          "id": 1,
          "title": "bleeding_title",
          "content": "bleeding_title_content",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "social_stress_title",
          "content": "social_stress_content",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "cramps_title",
          "content": "cramps_content",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "other_pain_title",
          "content": "other_pain_content",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "bloating_and_other_gi_effects_title",
          "content": "bloating_and_other_gi_effects_content",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "nausea_and_fatigue_title",
          "content": "nausea_and_fatigue_content",
          "isExpandable": true
        },
        {
          "id": 7,
          "title": "mental_health_title",
          "content": "mental_health_content",
          "isExpandable": true
        },
        {
          "id": 8,
          "title": "dysphoria_title",
          "content": "dysphoria_content",
          "isExpandable": true
        }
      ]
    },
    "expandedItemId": "1",
    "timestamp": 1751738310121
  },
  {
    "id": "83",
    "titleKey": "cramps_title",
    "descriptionKey": "cramps_content",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management?expandedItemId=2",
    "params": {
      "headerTitle": "menstruation",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/menstruacionIcon.png",
      "description": "symptom_management_content",
      "items": [
        {
          "id": 1,
          "title": "bleeding_title",
          "content": "bleeding_title_content",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "social_stress_title",
          "content": "social_stress_content",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "cramps_title",
          "content": "cramps_content",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "other_pain_title",
          "content": "other_pain_content",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "bloating_and_other_gi_effects_title",
          "content": "bloating_and_other_gi_effects_content",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "nausea_and_fatigue_title",
          "content": "nausea_and_fatigue_content",
          "isExpandable": true
        },
        {
          "id": 7,
          "title": "mental_health_title",
          "content": "mental_health_content",
          "isExpandable": true
        },
        {
          "id": 8,
          "title": "dysphoria_title",
          "content": "dysphoria_content",
          "isExpandable": true
        }
      ]
    },
    "expandedItemId": "2",
    "timestamp": 1751738315991
  },
  {
    "id": "84",
    "titleKey": "other_pain_title",
    "descriptionKey": "other_pain_content",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management?expandedItemId=3",
    "params": {
      "headerTitle": "menstruation",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/menstruacionIcon.png",
      "description": "symptom_management_content",
      "items": [
        {
          "id": 1,
          "title": "bleeding_title",
          "content": "bleeding_title_content",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "social_stress_title",
          "content": "social_stress_content",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "cramps_title",
          "content": "cramps_content",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "other_pain_title",
          "content": "other_pain_content",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "bloating_and_other_gi_effects_title",
          "content": "bloating_and_other_gi_effects_content",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "nausea_and_fatigue_title",
          "content": "nausea_and_fatigue_content",
          "isExpandable": true
        },
        {
          "id": 7,
          "title": "mental_health_title",
          "content": "mental_health_content",
          "isExpandable": true
        },
        {
          "id": 8,
          "title": "dysphoria_title",
          "content": "dysphoria_content",
          "isExpandable": true
        }
      ]
    },
    "expandedItemId": "3",
    "timestamp": 1751738318292
  },
  {
    "id": "85",
    "titleKey": "bloating_and_other_gi_effects_title",
    "descriptionKey": "bloating_and_other_gi_effects_content",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management?expandedItemId=4",
    "params": {
      "headerTitle": "menstruation",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/menstruacionIcon.png",
      "description": "symptom_management_content",
      "items": [
        {
          "id": 1,
          "title": "bleeding_title",
          "content": "bleeding_title_content",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "social_stress_title",
          "content": "social_stress_content",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "cramps_title",
          "content": "cramps_content",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "other_pain_title",
          "content": "other_pain_content",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "bloating_and_other_gi_effects_title",
          "content": "bloating_and_other_gi_effects_content",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "nausea_and_fatigue_title",
          "content": "nausea_and_fatigue_content",
          "isExpandable": true
        },
        {
          "id": 7,
          "title": "mental_health_title",
          "content": "mental_health_content",
          "isExpandable": true
        },
        {
          "id": 8,
          "title": "dysphoria_title",
          "content": "dysphoria_content",
          "isExpandable": true
        }
      ]
    },
    "expandedItemId": "4",
    "timestamp": 1751738320205
  },
  {
    "id": "86",
    "titleKey": "nausea_and_fatigue_title",
    "descriptionKey": "nausea_and_fatigue_content",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management?expandedItemId=5",
    "params": {
      "headerTitle": "menstruation",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/menstruacionIcon.png",
      "description": "symptom_management_content",
      "items": [
        {
          "id": 1,
          "title": "bleeding_title",
          "content": "bleeding_title_content",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "social_stress_title",
          "content": "social_stress_content",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "cramps_title",
          "content": "cramps_content",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "other_pain_title",
          "content": "other_pain_content",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "bloating_and_other_gi_effects_title",
          "content": "bloating_and_other_gi_effects_content",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "nausea_and_fatigue_title",
          "content": "nausea_and_fatigue_content",
          "isExpandable": true
        },
        {
          "id": 7,
          "title": "mental_health_title",
          "content": "mental_health_content",
          "isExpandable": true
        },
        {
          "id": 8,
          "title": "dysphoria_title",
          "content": "dysphoria_content",
          "isExpandable": true
        }
      ]
    },
    "expandedItemId": "5",
    "timestamp": 1751738322125
  },
  {
    "id": "87",
    "titleKey": "mental_health_title",
    "descriptionKey": "mental_health_content",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management?expandedItemId=6",
    "params": {
      "headerTitle": "menstruation",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/menstruacionIcon.png",
      "description": "symptom_management_content",
      "items": [
        {
          "id": 1,
          "title": "bleeding_title",
          "content": "bleeding_title_content",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "social_stress_title",
          "content": "social_stress_content",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "cramps_title",
          "content": "cramps_content",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "other_pain_title",
          "content": "other_pain_content",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "bloating_and_other_gi_effects_title",
          "content": "bloating_and_other_gi_effects_content",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "nausea_and_fatigue_title",
          "content": "nausea_and_fatigue_content",
          "isExpandable": true
        },
        {
          "id": 7,
          "title": "mental_health_title",
          "content": "mental_health_content",
          "isExpandable": true
        },
        {
          "id": 8,
          "title": "dysphoria_title",
          "content": "dysphoria_content",
          "isExpandable": true
        }
      ]
    },
    "expandedItemId": "6",
    "timestamp": 1751738325303
  },
  {
    "id": "88",
    "titleKey": "dysphoria_title",
    "descriptionKey": "dysphoria_content",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management?expandedItemId=7",
    "params": {
      "headerTitle": "menstruation",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/menstruacionIcon.png",
      "description": "symptom_management_content",
      "items": [
        {
          "id": 1,
          "title": "bleeding_title",
          "content": "bleeding_title_content",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "social_stress_title",
          "content": "social_stress_content",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "cramps_title",
          "content": "cramps_content",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "other_pain_title",
          "content": "other_pain_content",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "bloating_and_other_gi_effects_title",
          "content": "bloating_and_other_gi_effects_content",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "nausea_and_fatigue_title",
          "content": "nausea_and_fatigue_content",
          "isExpandable": true
        },
        {
          "id": 7,
          "title": "mental_health_title",
          "content": "mental_health_content",
          "isExpandable": true
        },
        {
          "id": 8,
          "title": "dysphoria_title",
          "content": "dysphoria_content",
          "isExpandable": true
        }
      ]
    },
    "expandedItemId": "7",
    "timestamp": 1751738329071
  },
  {
    "id": "89",
    "titleKey": "menstruation_related_disorders",
    "descriptionKey": "menstruation_related_disorders_content",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management",
    "params": {
      "headerTitle": "menstruation_related_disorders",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/menstruacionIcon.png",
      "description": "menstruation_related_disorders_content",
      "items": [
        {
          "id": 1,
          "title": "polycystic_ovary_syndrome_pcos_title",
          "content": "polycystic_ovary_syndrome_pcos_content",
          "isExpandable": true,
          "titleKey": "polycystic_ovary_syndrome_pcos_title",
          "contentKey": "polycystic_ovary_syndrome_pcos_content"
        },
        {
          "id": 2,
          "title": "inherited_bleeding_disorders_title",
          "content": "inherited_bleeding_disorders_content",
          "isExpandable": true,
          "titleKey": "inherited_bleeding_disorders_title",
          "contentKey": "inherited_bleeding_disorders_content"
        },
        {
          "id": 3,
          "title": "endometriosis_title",
          "content": "endometriosis_content",
          "isExpandable": true,
          "titleKey": "endometriosis_title",
          "contentKey": "endometriosis_content"
        },
        {
          "id": 4,
          "title": "pelvic_inflammatory_disease_pid_title",
          "content": "pelvic_inflammatory_disease_pid_content",
          "isExpandable": true,
          "titleKey": "pelvic_inflammatory_disease_pid_title",
          "contentKey": "pelvic_inflammatory_disease_pid_content"
        }
      ]
    },
    "timestamp": 1751738335413
  },
  {
    "id": "90",
    "titleKey": "polycystic_ovary_syndrome_pcos_title",
    "descriptionKey": "polycystic_ovary_syndrome_pcos_content",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management?expandedItemId=0",
    "params": {
      "headerTitle": "menstruation",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/menstruacionIcon.png",
      "description": "menstruation_related_disorders_content",
      "items": [
        {
          "id": 1,
          "title": "polycystic_ovary_syndrome_pcos_title",
          "content": "polycystic_ovary_syndrome_pcos_content",
          "isExpandable": true,
          "titleKey": "polycystic_ovary_syndrome_pcos_title",
          "contentKey": "polycystic_ovary_syndrome_pcos_content"
        },
        {
          "id": 2,
          "title": "inherited_bleeding_disorders_title",
          "content": "inherited_bleeding_disorders_content",
          "isExpandable": true,
          "titleKey": "inherited_bleeding_disorders_title",
          "contentKey": "inherited_bleeding_disorders_content"
        },
        {
          "id": 3,
          "title": "endometriosis_title",
          "content": "endometriosis_content",
          "isExpandable": true,
          "titleKey": "endometriosis_title",
          "contentKey": "endometriosis_content"
        },
        {
          "id": 4,
          "title": "pelvic_inflammatory_disease_pid_title",
          "content": "pelvic_inflammatory_disease_pid_content",
          "isExpandable": true,
          "titleKey": "pelvic_inflammatory_disease_pid_title",
          "contentKey": "pelvic_inflammatory_disease_pid_content"
        }
      ]
    },
    "expandedItemId": "0",
    "timestamp": 1751738337493
  },
  {
    "id": "91",
    "titleKey": "inherited_bleeding_disorders_title",
    "descriptionKey": "inherited_bleeding_disorders_content",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management?expandedItemId=1",
    "params": {
      "headerTitle": "menstruation",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/menstruacionIcon.png",
      "description": "menstruation_related_disorders_content",
      "items": [
        {
          "id": 1,
          "title": "polycystic_ovary_syndrome_pcos_title",
          "content": "polycystic_ovary_syndrome_pcos_content",
          "isExpandable": true,
          "titleKey": "polycystic_ovary_syndrome_pcos_title",
          "contentKey": "polycystic_ovary_syndrome_pcos_content"
        },
        {
          "id": 2,
          "title": "inherited_bleeding_disorders_title",
          "content": "inherited_bleeding_disorders_content",
          "isExpandable": true,
          "titleKey": "inherited_bleeding_disorders_title",
          "contentKey": "inherited_bleeding_disorders_content"
        },
        {
          "id": 3,
          "title": "endometriosis_title",
          "content": "endometriosis_content",
          "isExpandable": true,
          "titleKey": "endometriosis_title",
          "contentKey": "endometriosis_content"
        },
        {
          "id": 4,
          "title": "pelvic_inflammatory_disease_pid_title",
          "content": "pelvic_inflammatory_disease_pid_content",
          "isExpandable": true,
          "titleKey": "pelvic_inflammatory_disease_pid_title",
          "contentKey": "pelvic_inflammatory_disease_pid_content"
        }
      ]
    },
    "expandedItemId": "1",
    "timestamp": 1751738342133
  },
  {
    "id": "92",
    "titleKey": "endometriosis_title",
    "descriptionKey": "endometriosis_content",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management?expandedItemId=2",
    "params": {
      "headerTitle": "menstruation",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/menstruacionIcon.png",
      "description": "menstruation_related_disorders_content",
      "items": [
        {
          "id": 1,
          "title": "polycystic_ovary_syndrome_pcos_title",
          "content": "polycystic_ovary_syndrome_pcos_content",
          "isExpandable": true,
          "titleKey": "polycystic_ovary_syndrome_pcos_title",
          "contentKey": "polycystic_ovary_syndrome_pcos_content"
        },
        {
          "id": 2,
          "title": "inherited_bleeding_disorders_title",
          "content": "inherited_bleeding_disorders_content",
          "isExpandable": true,
          "titleKey": "inherited_bleeding_disorders_title",
          "contentKey": "inherited_bleeding_disorders_content"
        },
        {
          "id": 3,
          "title": "endometriosis_title",
          "content": "endometriosis_content",
          "isExpandable": true,
          "titleKey": "endometriosis_title",
          "contentKey": "endometriosis_content"
        },
        {
          "id": 4,
          "title": "pelvic_inflammatory_disease_pid_title",
          "content": "pelvic_inflammatory_disease_pid_content",
          "isExpandable": true,
          "titleKey": "pelvic_inflammatory_disease_pid_title",
          "contentKey": "pelvic_inflammatory_disease_pid_content"
        }
      ]
    },
    "expandedItemId": "2",
    "timestamp": 1751738343863
  },
  {
    "id": "93",
    "titleKey": "pelvic_inflammatory_disease_pid_title",
    "descriptionKey": "pelvic_inflammatory_disease_pid_content",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management?expandedItemId=3",
    "params": {
      "headerTitle": "menstruation",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/menstruacionIcon.png",
      "description": "menstruation_related_disorders_content",
      "items": [
        {
          "id": 1,
          "title": "polycystic_ovary_syndrome_pcos_title",
          "content": "polycystic_ovary_syndrome_pcos_content",
          "isExpandable": true,
          "titleKey": "polycystic_ovary_syndrome_pcos_title",
          "contentKey": "polycystic_ovary_syndrome_pcos_content"
        },
        {
          "id": 2,
          "title": "inherited_bleeding_disorders_title",
          "content": "inherited_bleeding_disorders_content",
          "isExpandable": true,
          "titleKey": "inherited_bleeding_disorders_title",
          "contentKey": "inherited_bleeding_disorders_content"
        },
        {
          "id": 3,
          "title": "endometriosis_title",
          "content": "endometriosis_content",
          "isExpandable": true,
          "titleKey": "endometriosis_title",
          "contentKey": "endometriosis_content"
        },
        {
          "id": 4,
          "title": "pelvic_inflammatory_disease_pid_title",
          "content": "pelvic_inflammatory_disease_pid_content",
          "isExpandable": true,
          "titleKey": "pelvic_inflammatory_disease_pid_title",
          "contentKey": "pelvic_inflammatory_disease_pid_content"
        }
      ]
    },
    "expandedItemId": "3",
    "timestamp": 1751738347453
  },
  {
    "id": "94",
    "titleKey": "menstruation_faqs",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management",
    "params": {
      "headerTitle": "menstruation_faqs",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/menstruacionIcon.png",
      "description": "",
      "items": [
        {
          "id": 1,
          "title": "menstruation_faqs_question_1",
          "content": "menstruation_faqs_answer_1",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_1",
          "contentKey": "menstruation_faqs_answer_1"
        },
        {
          "id": 2,
          "title": "menstruation_faqs_question_2",
          "content": "menstruation_faqs_answer_2",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_2",
          "contentKey": "menstruation_faqs_answer_2"
        },
        {
          "id": 3,
          "title": "menstruation_faqs_question_3",
          "content": "menstruation_faqs_answer_3",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_3",
          "contentKey": "menstruation_faqs_answer_3"
        },
        {
          "id": 4,
          "title": "menstruation_faqs_question_4",
          "content": "menstruation_faqs_answer_4",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_4",
          "contentKey": "menstruation_faqs_answer_4"
        },
        {
          "id": 5,
          "title": "menstruation_faqs_question_5",
          "content": "menstruation_faqs_answer_5",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_5",
          "contentKey": "menstruation_faqs_answer_5"
        },
        {
          "id": 6,
          "title": "menstruation_faqs_question_6",
          "content": "menstruation_faqs_answer_6",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_6",
          "contentKey": "menstruation_faqs_answer_6"
        },
        {
          "id": 7,
          "title": "menstruation_faqs_question_7",
          "content": "menstruation_faqs_answer_7",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_7",
          "contentKey": "menstruation_faqs_answer_7"
        },
        {
          "id": 8,
          "title": "menstruation_faqs_question_8",
          "content": "menstruation_faqs_answer_8",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_8",
          "contentKey": "menstruation_faqs_answer_8"
        },
        {
          "id": 9,
          "title": "menstruation_faqs_question_9",
          "content": "menstruation_faqs_answer_9",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_9",
          "contentKey": "menstruation_faqs_answer_9"
        }
      ]
    },
    "timestamp": 1751738357775
  },
  {
    "id": "95",
    "titleKey": "menstruation_faqs_question_1",
    "descriptionKey": "menstruation_faqs_answer_1",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management?expandedItemId=0",
    "params": {
      "headerTitle": "menstruation",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/menstruacionIcon.png",
      "description": "",
      "items": [
        {
          "id": 1,
          "title": "menstruation_faqs_question_1",
          "content": "menstruation_faqs_answer_1",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_1",
          "contentKey": "menstruation_faqs_answer_1"
        },
        {
          "id": 2,
          "title": "menstruation_faqs_question_2",
          "content": "menstruation_faqs_answer_2",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_2",
          "contentKey": "menstruation_faqs_answer_2"
        },
        {
          "id": 3,
          "title": "menstruation_faqs_question_3",
          "content": "menstruation_faqs_answer_3",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_3",
          "contentKey": "menstruation_faqs_answer_3"
        },
        {
          "id": 4,
          "title": "menstruation_faqs_question_4",
          "content": "menstruation_faqs_answer_4",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_4",
          "contentKey": "menstruation_faqs_answer_4"
        },
        {
          "id": 5,
          "title": "menstruation_faqs_question_5",
          "content": "menstruation_faqs_answer_5",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_5",
          "contentKey": "menstruation_faqs_answer_5"
        },
        {
          "id": 6,
          "title": "menstruation_faqs_question_6",
          "content": "menstruation_faqs_answer_6",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_6",
          "contentKey": "menstruation_faqs_answer_6"
        },
        {
          "id": 7,
          "title": "menstruation_faqs_question_7",
          "content": "menstruation_faqs_answer_7",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_7",
          "contentKey": "menstruation_faqs_answer_7"
        },
        {
          "id": 8,
          "title": "menstruation_faqs_question_8",
          "content": "menstruation_faqs_answer_8",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_8",
          "contentKey": "menstruation_faqs_answer_8"
        },
        {
          "id": 9,
          "title": "menstruation_faqs_question_9",
          "content": "menstruation_faqs_answer_9",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_9",
          "contentKey": "menstruation_faqs_answer_9"
        }
      ]
    },
    "expandedItemId": "0",
    "timestamp": 1751738359405
  },
  {
    "id": "96",
    "titleKey": "menstruation_faqs_question_2",
    "descriptionKey": "menstruation_faqs_answer_2",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management?expandedItemId=1",
    "params": {
      "headerTitle": "menstruation",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/menstruacionIcon.png",
      "description": "",
      "items": [
        {
          "id": 1,
          "title": "menstruation_faqs_question_1",
          "content": "menstruation_faqs_answer_1",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_1",
          "contentKey": "menstruation_faqs_answer_1"
        },
        {
          "id": 2,
          "title": "menstruation_faqs_question_2",
          "content": "menstruation_faqs_answer_2",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_2",
          "contentKey": "menstruation_faqs_answer_2"
        },
        {
          "id": 3,
          "title": "menstruation_faqs_question_3",
          "content": "menstruation_faqs_answer_3",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_3",
          "contentKey": "menstruation_faqs_answer_3"
        },
        {
          "id": 4,
          "title": "menstruation_faqs_question_4",
          "content": "menstruation_faqs_answer_4",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_4",
          "contentKey": "menstruation_faqs_answer_4"
        },
        {
          "id": 5,
          "title": "menstruation_faqs_question_5",
          "content": "menstruation_faqs_answer_5",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_5",
          "contentKey": "menstruation_faqs_answer_5"
        },
        {
          "id": 6,
          "title": "menstruation_faqs_question_6",
          "content": "menstruation_faqs_answer_6",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_6",
          "contentKey": "menstruation_faqs_answer_6"
        },
        {
          "id": 7,
          "title": "menstruation_faqs_question_7",
          "content": "menstruation_faqs_answer_7",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_7",
          "contentKey": "menstruation_faqs_answer_7"
        },
        {
          "id": 8,
          "title": "menstruation_faqs_question_8",
          "content": "menstruation_faqs_answer_8",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_8",
          "contentKey": "menstruation_faqs_answer_8"
        },
        {
          "id": 9,
          "title": "menstruation_faqs_question_9",
          "content": "menstruation_faqs_answer_9",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_9",
          "contentKey": "menstruation_faqs_answer_9"
        }
      ]
    },
    "expandedItemId": "1",
    "timestamp": 1751738361175
  },
  {
    "id": "97",
    "titleKey": "menstruation_faqs_question_3",
    "descriptionKey": "menstruation_faqs_answer_3",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management?expandedItemId=2",
    "params": {
      "headerTitle": "menstruation",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/menstruacionIcon.png",
      "description": "",
      "items": [
        {
          "id": 1,
          "title": "menstruation_faqs_question_1",
          "content": "menstruation_faqs_answer_1",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_1",
          "contentKey": "menstruation_faqs_answer_1"
        },
        {
          "id": 2,
          "title": "menstruation_faqs_question_2",
          "content": "menstruation_faqs_answer_2",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_2",
          "contentKey": "menstruation_faqs_answer_2"
        },
        {
          "id": 3,
          "title": "menstruation_faqs_question_3",
          "content": "menstruation_faqs_answer_3",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_3",
          "contentKey": "menstruation_faqs_answer_3"
        },
        {
          "id": 4,
          "title": "menstruation_faqs_question_4",
          "content": "menstruation_faqs_answer_4",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_4",
          "contentKey": "menstruation_faqs_answer_4"
        },
        {
          "id": 5,
          "title": "menstruation_faqs_question_5",
          "content": "menstruation_faqs_answer_5",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_5",
          "contentKey": "menstruation_faqs_answer_5"
        },
        {
          "id": 6,
          "title": "menstruation_faqs_question_6",
          "content": "menstruation_faqs_answer_6",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_6",
          "contentKey": "menstruation_faqs_answer_6"
        },
        {
          "id": 7,
          "title": "menstruation_faqs_question_7",
          "content": "menstruation_faqs_answer_7",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_7",
          "contentKey": "menstruation_faqs_answer_7"
        },
        {
          "id": 8,
          "title": "menstruation_faqs_question_8",
          "content": "menstruation_faqs_answer_8",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_8",
          "contentKey": "menstruation_faqs_answer_8"
        },
        {
          "id": 9,
          "title": "menstruation_faqs_question_9",
          "content": "menstruation_faqs_answer_9",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_9",
          "contentKey": "menstruation_faqs_answer_9"
        }
      ]
    },
    "expandedItemId": "2",
    "timestamp": 1751738365975
  },
  {
    "id": "98",
    "titleKey": "menstruation_faqs_question_4",
    "descriptionKey": "menstruation_faqs_answer_4",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management?expandedItemId=3",
    "params": {
      "headerTitle": "menstruation",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/menstruacionIcon.png",
      "description": "",
      "items": [
        {
          "id": 1,
          "title": "menstruation_faqs_question_1",
          "content": "menstruation_faqs_answer_1",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_1",
          "contentKey": "menstruation_faqs_answer_1"
        },
        {
          "id": 2,
          "title": "menstruation_faqs_question_2",
          "content": "menstruation_faqs_answer_2",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_2",
          "contentKey": "menstruation_faqs_answer_2"
        },
        {
          "id": 3,
          "title": "menstruation_faqs_question_3",
          "content": "menstruation_faqs_answer_3",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_3",
          "contentKey": "menstruation_faqs_answer_3"
        },
        {
          "id": 4,
          "title": "menstruation_faqs_question_4",
          "content": "menstruation_faqs_answer_4",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_4",
          "contentKey": "menstruation_faqs_answer_4"
        },
        {
          "id": 5,
          "title": "menstruation_faqs_question_5",
          "content": "menstruation_faqs_answer_5",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_5",
          "contentKey": "menstruation_faqs_answer_5"
        },
        {
          "id": 6,
          "title": "menstruation_faqs_question_6",
          "content": "menstruation_faqs_answer_6",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_6",
          "contentKey": "menstruation_faqs_answer_6"
        },
        {
          "id": 7,
          "title": "menstruation_faqs_question_7",
          "content": "menstruation_faqs_answer_7",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_7",
          "contentKey": "menstruation_faqs_answer_7"
        },
        {
          "id": 8,
          "title": "menstruation_faqs_question_8",
          "content": "menstruation_faqs_answer_8",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_8",
          "contentKey": "menstruation_faqs_answer_8"
        },
        {
          "id": 9,
          "title": "menstruation_faqs_question_9",
          "content": "menstruation_faqs_answer_9",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_9",
          "contentKey": "menstruation_faqs_answer_9"
        }
      ]
    },
    "expandedItemId": "3",
    "timestamp": 1751738367981
  },
  {
    "id": "99",
    "titleKey": "menstruation_faqs_question_5",
    "descriptionKey": "menstruation_faqs_answer_5",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management?expandedItemId=4",
    "params": {
      "headerTitle": "menstruation",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/menstruacionIcon.png",
      "description": "",
      "items": [
        {
          "id": 1,
          "title": "menstruation_faqs_question_1",
          "content": "menstruation_faqs_answer_1",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_1",
          "contentKey": "menstruation_faqs_answer_1"
        },
        {
          "id": 2,
          "title": "menstruation_faqs_question_2",
          "content": "menstruation_faqs_answer_2",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_2",
          "contentKey": "menstruation_faqs_answer_2"
        },
        {
          "id": 3,
          "title": "menstruation_faqs_question_3",
          "content": "menstruation_faqs_answer_3",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_3",
          "contentKey": "menstruation_faqs_answer_3"
        },
        {
          "id": 4,
          "title": "menstruation_faqs_question_4",
          "content": "menstruation_faqs_answer_4",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_4",
          "contentKey": "menstruation_faqs_answer_4"
        },
        {
          "id": 5,
          "title": "menstruation_faqs_question_5",
          "content": "menstruation_faqs_answer_5",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_5",
          "contentKey": "menstruation_faqs_answer_5"
        },
        {
          "id": 6,
          "title": "menstruation_faqs_question_6",
          "content": "menstruation_faqs_answer_6",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_6",
          "contentKey": "menstruation_faqs_answer_6"
        },
        {
          "id": 7,
          "title": "menstruation_faqs_question_7",
          "content": "menstruation_faqs_answer_7",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_7",
          "contentKey": "menstruation_faqs_answer_7"
        },
        {
          "id": 8,
          "title": "menstruation_faqs_question_8",
          "content": "menstruation_faqs_answer_8",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_8",
          "contentKey": "menstruation_faqs_answer_8"
        },
        {
          "id": 9,
          "title": "menstruation_faqs_question_9",
          "content": "menstruation_faqs_answer_9",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_9",
          "contentKey": "menstruation_faqs_answer_9"
        }
      ]
    },
    "expandedItemId": "4",
    "timestamp": 1751738370312
  },
  {
    "id": "100",
    "titleKey": "menstruation_faqs_question_6",
    "descriptionKey": "menstruation_faqs_answer_6",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management?expandedItemId=5",
    "params": {
      "headerTitle": "menstruation",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/menstruacionIcon.png",
      "description": "",
      "items": [
        {
          "id": 1,
          "title": "menstruation_faqs_question_1",
          "content": "menstruation_faqs_answer_1",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_1",
          "contentKey": "menstruation_faqs_answer_1"
        },
        {
          "id": 2,
          "title": "menstruation_faqs_question_2",
          "content": "menstruation_faqs_answer_2",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_2",
          "contentKey": "menstruation_faqs_answer_2"
        },
        {
          "id": 3,
          "title": "menstruation_faqs_question_3",
          "content": "menstruation_faqs_answer_3",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_3",
          "contentKey": "menstruation_faqs_answer_3"
        },
        {
          "id": 4,
          "title": "menstruation_faqs_question_4",
          "content": "menstruation_faqs_answer_4",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_4",
          "contentKey": "menstruation_faqs_answer_4"
        },
        {
          "id": 5,
          "title": "menstruation_faqs_question_5",
          "content": "menstruation_faqs_answer_5",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_5",
          "contentKey": "menstruation_faqs_answer_5"
        },
        {
          "id": 6,
          "title": "menstruation_faqs_question_6",
          "content": "menstruation_faqs_answer_6",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_6",
          "contentKey": "menstruation_faqs_answer_6"
        },
        {
          "id": 7,
          "title": "menstruation_faqs_question_7",
          "content": "menstruation_faqs_answer_7",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_7",
          "contentKey": "menstruation_faqs_answer_7"
        },
        {
          "id": 8,
          "title": "menstruation_faqs_question_8",
          "content": "menstruation_faqs_answer_8",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_8",
          "contentKey": "menstruation_faqs_answer_8"
        },
        {
          "id": 9,
          "title": "menstruation_faqs_question_9",
          "content": "menstruation_faqs_answer_9",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_9",
          "contentKey": "menstruation_faqs_answer_9"
        }
      ]
    },
    "expandedItemId": "5",
    "timestamp": 1751738372152
  },
  {
    "id": "101",
    "titleKey": "menstruation_faqs_question_7",
    "descriptionKey": "menstruation_faqs_answer_7",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management?expandedItemId=6",
    "params": {
      "headerTitle": "menstruation_",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/menstruacionIcon.png",
      "description": "",
      "items": [
        {
          "id": 1,
          "title": "menstruation_faqs_question_1",
          "content": "menstruation_faqs_answer_1",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_1",
          "contentKey": "menstruation_faqs_answer_1"
        },
        {
          "id": 2,
          "title": "menstruation_faqs_question_2",
          "content": "menstruation_faqs_answer_2",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_2",
          "contentKey": "menstruation_faqs_answer_2"
        },
        {
          "id": 3,
          "title": "menstruation_faqs_question_3",
          "content": "menstruation_faqs_answer_3",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_3",
          "contentKey": "menstruation_faqs_answer_3"
        },
        {
          "id": 4,
          "title": "menstruation_faqs_question_4",
          "content": "menstruation_faqs_answer_4",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_4",
          "contentKey": "menstruation_faqs_answer_4"
        },
        {
          "id": 5,
          "title": "menstruation_faqs_question_5",
          "content": "menstruation_faqs_answer_5",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_5",
          "contentKey": "menstruation_faqs_answer_5"
        },
        {
          "id": 6,
          "title": "menstruation_faqs_question_6",
          "content": "menstruation_faqs_answer_6",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_6",
          "contentKey": "menstruation_faqs_answer_6"
        },
        {
          "id": 7,
          "title": "menstruation_faqs_question_7",
          "content": "menstruation_faqs_answer_7",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_7",
          "contentKey": "menstruation_faqs_answer_7"
        },
        {
          "id": 8,
          "title": "menstruation_faqs_question_8",
          "content": "menstruation_faqs_answer_8",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_8",
          "contentKey": "menstruation_faqs_answer_8"
        },
        {
          "id": 9,
          "title": "menstruation_faqs_question_9",
          "content": "menstruation_faqs_answer_9",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_9",
          "contentKey": "menstruation_faqs_answer_9"
        }
      ]
    },
    "expandedItemId": "6",
    "timestamp": 1751738374186
  },
  {
    "id": "102",
    "titleKey": "menstruation_faqs_question_8",
    "descriptionKey": "menstruation_faqs_answer_8",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management?expandedItemId=7",
    "params": {
      "headerTitle": "menstruation",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/menstruacionIcon.png",
      "description": "",
      "items": [
        {
          "id": 1,
          "title": "menstruation_faqs_question_1",
          "content": "menstruation_faqs_answer_1",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_1",
          "contentKey": "menstruation_faqs_answer_1"
        },
        {
          "id": 2,
          "title": "menstruation_faqs_question_2",
          "content": "menstruation_faqs_answer_2",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_2",
          "contentKey": "menstruation_faqs_answer_2"
        },
        {
          "id": 3,
          "title": "menstruation_faqs_question_3",
          "content": "menstruation_faqs_answer_3",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_3",
          "contentKey": "menstruation_faqs_answer_3"
        },
        {
          "id": 4,
          "title": "menstruation_faqs_question_4",
          "content": "menstruation_faqs_answer_4",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_4",
          "contentKey": "menstruation_faqs_answer_4"
        },
        {
          "id": 5,
          "title": "menstruation_faqs_question_5",
          "content": "menstruation_faqs_answer_5",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_5",
          "contentKey": "menstruation_faqs_answer_5"
        },
        {
          "id": 6,
          "title": "menstruation_faqs_question_6",
          "content": "menstruation_faqs_answer_6",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_6",
          "contentKey": "menstruation_faqs_answer_6"
        },
        {
          "id": 7,
          "title": "menstruation_faqs_question_7",
          "content": "menstruation_faqs_answer_7",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_7",
          "contentKey": "menstruation_faqs_answer_7"
        },
        {
          "id": 8,
          "title": "menstruation_faqs_question_8",
          "content": "menstruation_faqs_answer_8",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_8",
          "contentKey": "menstruation_faqs_answer_8"
        },
        {
          "id": 9,
          "title": "menstruation_faqs_question_9",
          "content": "menstruation_faqs_answer_9",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_9",
          "contentKey": "menstruation_faqs_answer_9"
        }
      ]
    },
    "expandedItemId": "7",
    "timestamp": 1751738377175
  },
  {
    "id": "103",
    "titleKey": "menstruation_faqs_question_9",
    "descriptionKey": "menstruation_faqs_answer_9",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management?expandedItemId=8",
    "params": {
      "headerTitle": "menstruation",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/menstruacionIcon.png",
      "description": "",
      "items": [
        {
          "id": 1,
          "title": "menstruation_faqs_question_1",
          "content": "menstruation_faqs_answer_1",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_1",
          "contentKey": "menstruation_faqs_answer_1"
        },
        {
          "id": 2,
          "title": "menstruation_faqs_question_2",
          "content": "menstruation_faqs_answer_2",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_2",
          "contentKey": "menstruation_faqs_answer_2"
        },
        {
          "id": 3,
          "title": "menstruation_faqs_question_3",
          "content": "menstruation_faqs_answer_3",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_3",
          "contentKey": "menstruation_faqs_answer_3"
        },
        {
          "id": 4,
          "title": "menstruation_faqs_question_4",
          "content": "menstruation_faqs_answer_4",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_4",
          "contentKey": "menstruation_faqs_answer_4"
        },
        {
          "id": 5,
          "title": "menstruation_faqs_question_5",
          "content": "menstruation_faqs_answer_5",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_5",
          "contentKey": "menstruation_faqs_answer_5"
        },
        {
          "id": 6,
          "title": "menstruation_faqs_question_6",
          "content": "menstruation_faqs_answer_6",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_6",
          "contentKey": "menstruation_faqs_answer_6"
        },
        {
          "id": 7,
          "title": "menstruation_faqs_question_7",
          "content": "menstruation_faqs_answer_7",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_7",
          "contentKey": "menstruation_faqs_answer_7"
        },
        {
          "id": 8,
          "title": "menstruation_faqs_question_8",
          "content": "menstruation_faqs_answer_8",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_8",
          "contentKey": "menstruation_faqs_answer_8"
        },
        {
          "id": 9,
          "title": "menstruation_faqs_question_9",
          "content": "menstruation_faqs_answer_9",
          "isExpandable": true,
          "titleKey": "menstruation_faqs_question_9",
          "contentKey": "menstruation_faqs_answer_9"
        }
      ]
    },
    "expandedItemId": "8",
    "timestamp": 1751738384632
  },
  {
    "id": "104",
    "titleKey": "resources",
    "descriptionKey": "menstruation_resources_content",
    "route": "/(tabs)/info/[categories]/menstruation/resources",
    "params": {
      "headerTitle": "resources",
      "backTitle": "back_button",
      "description": "menstruation_resources_content",
      "links": [
        {
          "text": "Alliance for Period Supplies",
          "url": "https://www.allianceforperiodsupplies.org/"
        },
        {
          "text": "Good Rx",
          "url": "https://www.goodrx.com/"
        },
        {
          "text": "Planned Parenthood",
          "url": "https://www.plannedparenthood.org/"
        },
        {
          "text": "AMAZE",
          "url": "https://www.amaze.com/"
        }
      ],
      "boldTexts": [],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751738399289
  },
  {
    "id": "105",
    "titleKey": "abortion",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/abortion",
    "params": {
      "headerTitle": "abortion",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": ""
    },
    "timestamp": 1751738539738
  },
  {
    "id": "106",
    "titleKey": "abortion",
    "descriptionKey": "knowledge_base_content",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management",
    "params": {
      "headerTitle": "knowledge_base_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "knowledge_base_content",
      "items": [
        {
          "id": 1,
          "title": "abortion_types",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/abortion/abortion-types",
          "routeParams": {
            "headerTitle": "abortion_types",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/abortion_sec_1.png",
            "description": "abortion_types_content",
            "source": "Centers for Disease Control"
          }
        },
        {
          "id": 2,
          "title": "abortion_faqs",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/menstruation/resources",
          "routeParams": {
            "headerTitle": "abortion_faqs",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/abortion_sec_1.png",
            "description": "abortion_faqs_content",
            "source": "Federación Nacional del Aborto",
            "links": [
              {
                "text": "recursos",
                "internalRoute": {
                  "route": "/(tabs)/info/[categories]/menstruation/resources",
                  "params": {
                    "headerTitle": "sexuality_resources",
                    "backTitle": "back_button",
                    "mainImage": "@/assets/images/menstruacionIcon.png",
                    "description": "menstruation_resources_content",
                    "links": [
                      {
                        "text": "Alliance for Period Supplies",
                        "url": "https://allianceforperiodsupplies.org/allied-programs/"
                      },
                      {
                        "text": "Good Rx",
                        "url": "https://www.goodrx.com/"
                      },
                      {
                        "text": "Planned Parenthood",
                        "url": "https://www.plannedparenthood.org/learn/health-and-wellness/menstruation/how-to-use-menstrual-hygiene-products"
                      },
                      {
                        "text": "AMAZE",
                        "url": "https://www.amaze.org/"
                      }
                    ]
                  }
                }
              }
            ],
            "items": [
              {
                "id": 1,
                "title": "abortion_faqs_subheading_1",
                "content": "abortion_faqs_content_1",
                "isExpandable": true
              },
              {
                "id": 2,
                "title": "abortion_faqs_subheading_2",
                "content": "abortion_faqs_content_2",
                "isExpandable": true
              },
              {
                "id": 3,
                "title": "abortion_faqs_subheading_3",
                "content": "abortion_faqs_content_3",
                "isExpandable": true
              },
              {
                "id": 4,
                "title": "abortion_faqs_subheading_4",
                "content": "abortion_faqs_content_4",
                "isExpandable": true
              },
              {
                "id": 5,
                "title": "abortion_faqs_subheading_5",
                "content": "abortion_faqs_content_5",
                "isExpandable": true
              },
              {
                "id": 6,
                "title": "abortion_faqs_subheading_6",
                "content": "abortion_faqs_content_6",
                "isExpandable": true
              }
            ]
          }
        },
        {
          "id": 3,
          "title": "getting_care_clinic_title",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/menstruation/resources",
          "routeParams": {
            "headerTitle": "getting_care_clinic_title",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/abortion_sec_1.png",
            "items": [
              {
                "id": 1,
                "title": "getting_care_clinic_subheading_1",
                "content": "getting_care_clinic_content_1",
                "isExpandable": true
              },
              {
                "id": 2,
                "title": "getting_care_clinic_subheading_2",
                "content": "getting_care_clinic_content_2",
                "isExpandable": true
              },
              {
                "id": 3,
                "title": "getting_care_clinic_subheading_3",
                "content": "getting_care_clinic_content_3",
                "isExpandable": true
              },
              {
                "id": 4,
                "title": "getting_care_clinic_subheading_4",
                "content": "getting_care_clinic_content_4",
                "isExpandable": true
              },
              {
                "id": 5,
                "title": "getting_care_clinic_subheading_5",
                "content": "getting_care_clinic_content_5",
                "isExpandable": true
              }
            ],
            "links": [
              {
                "text": "National Abortion Federation",
                "url": "https://prochoice.org/"
              },
              {
                "text": "Federación Nacional del Aborto",
                "url": "https://prochoice.org/"
              },
              {
                "text": "Planned Parenthood",
                "url": "https://www.plannedparenthood.org/"
              },
              {
                "text": "Abortion Care Network",
                "url": "https://www.abortioncarenetwork.org/"
              },
              {
                "text": "I Need an A",
                "url": "https://www.ineedana.org/"
              }
            ]
          }
        },
        {
          "id": 4,
          "title": "telehealth",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/menstruation/resources",
          "routeParams": {
            "headerTitle": "telehealth",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/abortion_sec_1.png",
            "description": "telehealth_content"
          }
        },
        {
          "id": 5,
          "title": "self_managed_abortion_title",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/menstruation/resources",
          "routeParams": {
            "headerTitle": "self_managed_abortion_title",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/abortion_sec_1.png",
            "description": "self_managed_abortion_content",
            "links": [
              {
                "text": "línea directa de Repro Legal",
                "url": "https://www.reprolegalhelpline.org/sma-contact-the-helpline/"
              },
              {
                "text": "Repro Legal Helpline",
                "url": "https://www.reprolegalhelpline.org/sma-contact-the-helpline/"
              },
              {
                "text": "Abortion On Our Own Terms",
                "url": "https://abortiononourownterms.org/"
              },
              {
                "text": "Aborto en nuestros propios términos",
                "url": "https://abortiononourownterms.org/"
              }
            ]
          }
        },
        {
          "id": 6,
          "title": "abortion_stories_title",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/menstruation/resources",
          "routeParams": {
            "headerTitle": "abortion_stories_title",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/abortion_sec_1.png",
            "description": "abortion_stories_content",
            "items": [
              {
                "id": 1,
                "title": "abortion_story_1_title",
                "content": "abortion_story_1_content",
                "isExpandable": true
              },
              {
                "id": 2,
                "title": "abortion_story_2_title",
                "content": "abortion_story_2_content",
                "isExpandable": true
              },
              {
                "id": 3,
                "title": "abortion_story_3_title",
                "content": "abortion_story_3_content",
                "isExpandable": true
              },
              {
                "id": 4,
                "title": "abortion_story_4_title",
                "content": "abortion_story_4_content",
                "isExpandable": true
              },
              {
                "id": 5,
                "title": "abortion_story_5_title",
                "content": "abortion_story_5_content",
                "isExpandable": true
              },
              {
                "id": 6,
                "title": "abortion_story_6_title",
                "content": "abortion_story_6_content",
                "isExpandable": true
              }
            ],
            "links": [
              {
                "text": "internet",
                "url": "https://wetestify.org/"
              },
              {
                "text": "online",
                "url": "https://wetestify.org/"
              },
              {
                "text": "Aimee.",
                "url": "https://wetestify.org/storytellers/aimee"
              },
              {
                "text": "Jack.",
                "url": "https://wetestify.org/storytellers/jack-quemi"
              },
              {
                "text": "We Testify",
                "url": "https://wetestify.org/"
              },
              {
                "text": "Podcast Los Diarios del Aborto",
                "url": "http://theabortiondiary.com/"
              },
              {
                "text": "Podcast Los Diarios del Aborto",
                "url": "http://theabortiondiary.com/"
              },
              {
                "text": "Podcast Los Diarios del Aborto",
                "url": "https://www.theabortiondiary.com/el-diario-del-aborto"
              },
              {
                "text": "Project Voice",
                "url": "http://www.projectvoice.org/"
              },
              {
                "text": "1 in 3 campaign",
                "url": "http://www.1in3campaign.org/"
              },
              {
                "text": "Ending a Wanted Pregnancy",
                "url": "https://endingawantedpregnancy.com/"
              },
              {
                "text": "Shout Your Abortion",
                "url": "https://shoutyourabortion.com/abortion-stories/"
              }
            ]
          }
        },
        {
          "id": 7,
          "title": "payment_abortion",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/menstruation/resources",
          "routeParams": {
            "headerTitle": "payment_abortion",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/abortion_sec_1.png",
            "items": [
              {
                "id": 1,
                "title": "payment_subheading_1",
                "content": "payment_content_1",
                "isExpandable": true
              },
              {
                "id": 2,
                "title": "payment_subheading_2",
                "content": "payment_content_2",
                "isExpandable": true
              },
              {
                "id": 3,
                "title": "payment_subheading_3",
                "content": "payment_content_3",
                "isExpandable": true
              }
            ],
            "links": [
              {
                "text": "abortion fund",
                "url": "https://abortionfunds.org/"
              },
              {
                "text": "fondos de aborto",
                "url": "https://abortionfunds.org/"
              },
              {
                "text": "abortion fund",
                "url": "https://abortionfunds.org/"
              },
              {
                "text": "fondo para abortos",
                "url": "https://abortionfunds.org/"
              },
              {
                "text": "National Abortion Federation",
                "url": "https://prochoice.org/"
              },
              {
                "text": "National Network of Abortion Funds",
                "url": "https://www.abortionfunds.org/"
              },
              {
                "text": "La Red Nacional de Fondos de Aborto",
                "url": "https://www.abortionfunds.org/"
              }
            ]
          }
        },
        {
          "id": 8,
          "title": "post_abortion_care",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/menstruation/resources",
          "routeParams": {
            "headerTitle": "post_abortion_care",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/abortion_sec_1.png",
            "items": [
              {
                "id": 1,
                "title": "post_abortion_subheading_1",
                "content": "post_abortion_content_1",
                "isExpandable": true
              },
              {
                "id": 2,
                "title": "post_abortion_subheading_2",
                "content": "post_abortion_content_2",
                "isExpandable": true
              },
              {
                "id": 3,
                "title": "post_abortion_subheading_3",
                "content": "post_abortion_content_3",
                "isExpandable": true
              },
              {
                "id": 4,
                "title": "post_abortion_subheading_4",
                "content": "post_abortion_content_4",
                "isExpandable": true
              },
              {
                "id": 5,
                "title": "post_abortion_subheading_5",
                "content": "post_abortion_content_5",
                "isExpandable": true
              },
              {
                "id": 6,
                "title": "post_abortion_subheading_6",
                "content": "post_abortion_content_6",
                "isExpandable": true
              }
            ],
            "links": [
              {
                "text": "línea directa de abortos espontáneos",
                "url": "https://mahotline.org/"
              },
              {
                "text": "Miscarriage and Abortion hotline",
                "url": "https://mahotline.org/"
              },
              {
                "text": "línea directa de Repro Legal",
                "url": "https://www.reprolegalhelpline.org/sma-contact-the-helpline/"
              },
              {
                "text": "Repro Legal Helpline",
                "url": "https://www.reprolegalhelpline.org/sma-contact-the-helpline/"
              },
              {
                "text": "Leer historias",
                "url": "https://wetestify.org/"
              },
              {
                "text": "Reading stories",
                "url": "https://wetestify.org/"
              },
              {
                "text": "National Abortion Federation",
                "url": "https://prochoice.org/"
              },
              {
                "text": "All-Options",
                "url": "https://www.all-options.org/"
              },
              {
                "text": "We Testify",
                "url": "https://wetestify.org/"
              },
              {
                "text": "1 in 3 campaign",
                "url": "http://www.1in3campaign.org/"
              }
            ]
          }
        },
        {
          "id": 9,
          "title": "abortion_laws",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/menstruation/resources",
          "routeParams": {
            "headerTitle": "abortion_laws",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/abortion_sec_1.png",
            "description": "abortion_laws_content",
            "source": "If/When/How",
            "items": [
              {
                "id": 1,
                "title": "counseling requirements_dropdown",
                "content": "counseling requirements_copy",
                "isExpandable": true
              },
              {
                "id": 2,
                "title": "judicial bypass_dropdown",
                "content": "judicial bypass_copy",
                "isExpandable": true
              },
              {
                "id": 3,
                "title": "legal risk_dropdown",
                "content": "Legal risk_copy",
                "isExpandable": true
              },
              {
                "id": 4,
                "title": "Parental involvement laws_dropdown",
                "content": "Parental involvement laws_copy",
                "isExpandable": true
              },
              {
                "id": 5,
                "title": "waiting periods_dropdown",
                "content": "waiting periods_copy",
                "isExpandable": true
              },
              {
                "id": 6,
                "title": "shield laws_dropdown",
                "content": "shield laws_copy",
                "isExpandable": true
              }
            ],
            "links": [
              {
                "text": "Center for Reproductive Rights",
                "url": "https://reproductiverights.org/maps/abortion-laws-by-state/"
              },
              {
                "text": "Pregnancy Justice",
                "url": "https://www.nationaladvocatesforpregnantwomen.org/"
              },
              {
                "text": "Repro Legal Hotline",
                "url": "https://www.reprolegalhelpline.org/"
              },
              {
                "text": "línea directa de Repro Legal",
                "url": "https://www.reprolegalhelpline.org/"
              },
              {
                "text": "Repro Legal Defense Fund",
                "url": "https://reprolegaldefensefund.org/"
              },
              {
                "text": "Repro Legal Helpline",
                "url": "https://www.reprolegalhelpline.org/"
              },
              {
                "text": "parental involvement laws",
                "url": "https://www.reprolegalhelpline.org/abortion-laws-by-state/"
              },
              {
                "text": "leyes de intervención de los padres",
                "url": "https://www.reprolegalhelpline.org/abortion-laws-by-state/"
              }
            ]
          }
        },
        {
          "id": 10,
          "title": "resources_title",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/menstruation/resources",
          "routeParams": {
            "headerTitle": "resources_title",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/abortion_sec_1.png",
            "description": "resources_description",
            "items": [
              {
                "id": 1,
                "title": "resources_subheading_1",
                "content": "resources_content_1",
                "isExpandable": true
              },
              {
                "id": 2,
                "title": "resources_subheading_2",
                "content": "resources_content_2",
                "isExpandable": true
              },
              {
                "id": 3,
                "title": "resources_subheading_3",
                "content": "resources_content_3",
                "isExpandable": true
              },
              {
                "id": 4,
                "title": "resources_subheading_4",
                "content": "resources_content_4",
                "isExpandable": true
              },
              {
                "id": 5,
                "title": "resources_subheading_5",
                "content": "resources_content_5",
                "isExpandable": true
              },
              {
                "id": 6,
                "title": "resources_subheading_6",
                "content": "resources_content_6",
                "isExpandable": true
              }
            ],
            "links": [
              {
                "text": "I Need an A",
                "url": "https://www.ineedana.org/"
              },
              {
                "text": "I Need an A",
                "url": "https://www.ineedana.org/"
              },
              {
                "text": "SASS",
                "url": "https://abortionpillinfo.org/"
              },
              {
                "text": "How to Use the Abortion Pill",
                "url": "https://abortionpillinfo.org/"
              },
              {
                "text": "Women Help Women",
                "url": "https://www.womenhelp.org/"
              },
              {
                "text": "Women on Web",
                "url": "https://www.womenonwaves.org/"
              },
              {
                "text": "Aid Access",
                "url": "https://www.aidaccess.org/"
              },
              {
                "text": "Repro Legal Helpline",
                "url": "https://www.reprolegalhelpline.org/"
              },
              {
                "text": "Miscarriage and Abortion Hotline",
                "url": "https://mahotline.org/"
              },
              {
                "text": "World Health Organization",
                "url": "https://www.who.int/"
              },
              {
                "text": "Reddit's abortion forum",
                "url": "https://www.reddit.com/r/Abortion/"
              },
              {
                "text": "Online Abortion Resource Support",
                "url": "https://www.abortionsquad.org/"
              },
              {
                "text": "Abortion on Demand",
                "url": "https://www.abortionondemand.org/"
              },
              {
                "text": "Abortion Care Network",
                "url": "https://www.abortioncarenetwork.org/"
              },
              {
                "text": "National Abortion Federation",
                "url": "https://www.prochoice.org/"
              },
              {
                "text": "National Network of Abortion Funds",
                "url": "https://www.abortionfunds.org/"
              },
              {
                "text": "Planned Parenthood",
                "url": "https://www.plannedparenthood.org/"
              },
              {
                "text": "Nurses for Sexual and Reproductive Health",
                "url": "https://www.nsrh.org/"
              },
              {
                "text": "Physicians for Reproductive Health",
                "url": "https://www.prh.org/"
              },
              {
                "text": "Reproductive Health Access Project",
                "url": "https://www.reproductiveaccess.org/"
              },
              {
                "text": "AVOW Texas",
                "url": "https://www.avowtexas.org/"
              },
              {
                "text": "Black Women for Wellness",
                "url": "https://www.bwwla.org/"
              },
              {
                "text": "Black Women's Health Imperative",
                "url": "https://www.bwhi.org/"
              },
              {
                "text": "Bold Futures",
                "url": "https://www.boldfutures.org/"
              },
              {
                "text": "California Latinas for Reproductive Justice",
                "url": "https://www.californialatinas.org/"
              },
              {
                "text": "Colorado Organization for Latina Opportunity and Reproductive Rights",
                "url": "https://www.coloradolatina.org/"
              },
              {
                "text": "Forward Together",
                "url": "https://www.forwardtogether.org/"
              },
              {
                "text": "Holler Health Justice",
                "url": "https://www.hollerhealthjustice.org/"
              },
              {
                "text": "Illinois Caucus for Adolescent Health (ICAH)",
                "url": "https://www.ICAH.org/"
              },
              {
                "text": "Indigenous Women Rising",
                "url": "https://www.iwrising.org/"
              },
              {
                "text": "In Our Own Voice: National Black Women's Reproductive Justice Agenda",
                "url": "https://www.blackrj.org/"
              },
              {
                "text": "National Asian Pacific American Women's Forum",
                "url": "https://www.nawapawf.org/"
              },
              {
                "text": "National Latina Institute for Reproductive Health",
                "url": "https://www.latinainstitute.org/"
              },
              {
                "text": "New Voices for Reproductive Justice",
                "url": "https://www.newvoicesrj.org/"
              },
              {
                "text": "Our Justice",
                "url": "https://www.ourjustice.net/"
              },
              {
                "text": "ReproAction",
                "url": "https://www.reproaction.org/"
              },
              {
                "text": "Shero Mississippi",
                "url": "https://www.sheroms.org/"
              },
              {
                "text": "SisterLove",
                "url": "https://www.sisterlove.org/"
              },
              {
                "text": "Sister Reach",
                "url": "https://www.sisterreach-tn.org/"
              },
              {
                "text": "SisterSong: Women of Color Reproductive Justice Collective",
                "url": "https://www.sistersong.net/"
              },
              {
                "text": "SPARK: Reproductive Justice NOW",
                "url": "https://www.sparkrj.org/"
              },
              {
                "text": "We Testify",
                "url": "https://www.wetestify.org/"
              },
              {
                "text": "ACLU",
                "url": "https://www.aclu.org/"
              },
              {
                "text": "Center for Reproductive Rights",
                "url": "https://www.reproductiverights.org/"
              },
              {
                "text": "If/When/How",
                "url": "https://www.ifwhenhow.org/"
              },
              {
                "text": "Jane's Due Process",
                "url": "https://www.janestdueprocess.org/"
              },
              {
                "text": "Pregnancy Justice",
                "url": "https://www.pregnancyjusticeus.org/"
              },
              {
                "text": "NARAL",
                "url": "https://www.reproductivefreedomforall.org/"
              },
              {
                "text": "Advancing New Standards in Reproductive Health (ANSIRH)",
                "url": "https://www.ansirh.org/"
              },
              {
                "text": "Guttmacher Institute",
                "url": "https://www.guttmacher.org/"
              },
              {
                "text": "Gynuity Health Projects",
                "url": "https://www.gynuity.org/"
              },
              {
                "text": "Ibis Reproductive Health",
                "url": "https://www.ibisreproductivehealth.org/"
              },
              {
                "text": "Ipas",
                "url": "https://www.ipas.org/"
              },
              {
                "text": "All-Options Talkline",
                "url": "https://www.all-options.org/find-support/talkline/"
              },
              {
                "text": "Emotional and Spiritual Resolution After an Abortion",
                "url": "http://pregnancyoptions.info/emotional&spiritual.htm"
              },
              {
                "text": "Healthy Coping After an Abortion",
                "url": "https://allentownwomenscenter.com/wp-content/uploads/2018/02/Healthy-Coping-After-Abortion.pdf"
              },
              {
                "text": "Ending a Wanted Pregnancy",
                "url": "http://endingawantedpregnancy.com/"
              },
              {
                "text": "You Are Not Alone",
                "url": "https://www.catholicsforchoice.org/wp-content/uploads/2015/04/2015_YouAreNotAlone.pdf"
              },
              {
                "text": "this list of post-abortion support referrals",
                "url": "https://static1.squarespace.com/static/599c9a3d6f4ca3531892d817/t/5a22df5a652deacb4188ced5/1512234843738/OurJustice_Post-Abortion+Support+Resources.pdf"
              },
              {
                "text": "lista de referencias de apoyo post-aborto",
                "url": "https://static1.squarespace.com/static/599c9a3d6f4ca3531892d817/t/5a22df5a652deacb4188ced5/1512234843738/OurJustice_Post-Abortion+Support+Resources.pdf"
              },
              {
                "text": "Our Justice",
                "url": "https://www.ourjustice.net/"
              }
            ]
          }
        }
      ]
    },
    "timestamp": 1751738559148
  },
  {
    "id": "107",
    "titleKey": "abortion_types",
    "descriptionKey": "abortion_types_content",
    "route": "/(tabs)/info/[categories]/abortion/abortion-types",
    "params": {
      "headerTitle": "abortion_types",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "abortion_types_content"
    },
    "timestamp": 1751738562916
  },
  {
    "id": "108",
    "titleKey": "medication_abortion_101_title",
    "descriptionKey": "medication_abortion_101_content",
    "route": "/(tabs)/info/[categories]/menstruation/resources",
    "params": {
      "headerTitle": "medication_abortion_101_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/medication_abortion.png",
      "description": "medication_abortion_101_content",
      "links": [
        {
          "text": "Drugs.com",
          "url": "https://www.drugs.com/"
        },
        {
          "text": "Women Help Women",
          "url": "https://abortionpillinfo.org/"
        },
        {
          "text": "Women on Waves",
          "url": "https://www.womenonwaves.org/"
        },
        {
          "text": "Miscarriage and Abortion hotline",
          "url": "https://www.naf.org/"
        },
        {
          "text": "Repro Legal Hotline",
          "url": "https://www.naf.org/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "what_pills_look_like",
          "isExpandable": true,
          "content": "what_pills_look_like_content"
        },
        {
          "id": 2,
          "title": "what_will_be_like",
          "isExpandable": true,
          "content": "what_to_expect_content"
        },
        {
          "id": 3,
          "title": "when_seek_medical_help",
          "isExpandable": true,
          "content": "when_seek_care_content"
        }
      ],
      "cards": true,
      "cardsTwo": false
    },
    "timestamp": 1751738565248
  },
  {
    "id": "109",
    "titleKey": "mife_miso_12_weeks",
    "descriptionKey": "mife_miso_12_text_1",
    "route": "/(tabs)/info/[categories]/abortion/mife-miso",
    "params": {
      "title": "mife_miso_12_weeks",
      "text1": "mife_miso_12_text_1",
      "text2": "mife_miso_12_text_2",
      "text3": "mife_miso_12_text_3",
      "text4": "mife_miso_12_text_4",
      "text5": "mife_miso_12_text_5",
      "text6": "mife_miso_12_text_6",
      "text7": "mife_miso_12_text_7",
      "source": "Fuente: OMS",
      "image1": "@/assets/images/miso1.png",
      "image2": "@/assets/images/miso2.png",
      "image3": "@/assets/images/miso3.png",
      "image4": "@/assets/images/miso4.png",
      "image5": "@/assets/images/miso5.png",
      "image6": "@/assets/images/miso6.png",
      "buttonText": "Establecer recordatorios"
    },
    "timestamp": 1751738571351
  },
  {
    "id": "110",
    "titleKey": "misoprostol_12_weeks",
    "descriptionKey": "misoprostol_12_text_1",
    "route": "/(tabs)/info/[categories]/abortion/misoprostol",
    "params": {
      "title": "misoprostol_12_weeks",
      "text1": "misoprostol_12_text_1",
      "text2": "misoprostol_12_text_2",
      "text3": "misoprostol_12_text_3",
      "text4": "misoprostol_12_text_4",
      "text5": "misoprostol_12_text_5",
      "text6": "misoprostol_12_text_6",
      "source": "Fuente: OMS",
      "image1": "@/assets/images/miso3.png",
      "image2": "@/assets/images/miso4.png",
      "image3": "@/assets/images/miso3.png",
      "image4": "@/assets/images/miso5.png",
      "image5": "@/assets/images/miso6.png",
      "buttonText": "Establecer recordatorios"
    },
    "timestamp": 1751738577239
  },
  {
    "id": "111",
    "titleKey": "what_pills_look_like",
    "descriptionKey": "what_pills_look_like_content",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=0",
    "params": {
      "headerTitle": "medication_abortion_101_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/medication_abortion.png",
      "description": "medication_abortion_101_content",
      "links": [
        {
          "text": "Drugs.com",
          "url": "https://www.drugs.com/"
        },
        {
          "text": "Women Help Women",
          "url": "https://abortionpillinfo.org/"
        },
        {
          "text": "Women on Waves",
          "url": "https://www.womenonwaves.org/"
        },
        {
          "text": "Miscarriage and Abortion hotline",
          "url": "https://www.naf.org/"
        },
        {
          "text": "Repro Legal Hotline",
          "url": "https://www.naf.org/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "what_pills_look_like",
          "isExpandable": true,
          "content": "what_pills_look_like_content"
        },
        {
          "id": 2,
          "title": "what_will_be_like",
          "isExpandable": true,
          "content": "what_to_expect_content"
        },
        {
          "id": 3,
          "title": "when_seek_medical_help",
          "isExpandable": true,
          "content": "when_seek_care_content"
        }
      ],
      "cards": true,
      "cardsTwo": false
    },
    "expandedItemId": "0",
    "timestamp": 1751738583765
  },
  {
    "id": "112",
    "titleKey": "what_will_be_like",
    "descriptionKey": "what_to_expect_content",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=1",
    "params": {
      "headerTitle": "medication_abortion_101_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/medication_abortion.png",
      "description": "medication_abortion_101_content",
      "links": [
        {
          "text": "Drugs.com",
          "url": "https://www.drugs.com/"
        },
        {
          "text": "Women Help Women",
          "url": "https://abortionpillinfo.org/"
        },
        {
          "text": "Women on Waves",
          "url": "https://www.womenonwaves.org/"
        },
        {
          "text": "Miscarriage and Abortion hotline",
          "url": "https://www.naf.org/"
        },
        {
          "text": "Repro Legal Hotline",
          "url": "https://www.naf.org/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "what_pills_look_like",
          "isExpandable": true,
          "content": "what_pills_look_like_content"
        },
        {
          "id": 2,
          "title": "what_will_be_like",
          "isExpandable": true,
          "content": "what_to_expect_content"
        },
        {
          "id": 3,
          "title": "when_seek_medical_help",
          "isExpandable": true,
          "content": "when_seek_care_content"
        }
      ],
      "cards": true,
      "cardsTwo": false
    },
    "expandedItemId": "1",
    "timestamp": 1751738586643
  },
  {
    "id": "113",
    "titleKey": "when_seek_medical_help",
    "descriptionKey": "when_seek_care_content",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=2",
    "params": {
      "headerTitle": "medication_abortion_101_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/medication_abortion.png",
      "description": "medication_abortion_101_content",
      "links": [
        {
          "text": "Drugs.com",
          "url": "https://www.drugs.com/"
        },
        {
          "text": "Women Help Women",
          "url": "https://abortionpillinfo.org/"
        },
        {
          "text": "Women on Waves",
          "url": "https://www.womenonwaves.org/"
        },
        {
          "text": "Miscarriage and Abortion hotline",
          "url": "https://www.naf.org/"
        },
        {
          "text": "Repro Legal Hotline",
          "url": "https://www.naf.org/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "what_pills_look_like",
          "isExpandable": true,
          "content": "what_pills_look_like_content"
        },
        {
          "id": 2,
          "title": "what_will_be_like",
          "isExpandable": true,
          "content": "what_to_expect_content"
        },
        {
          "id": 3,
          "title": "when_seek_medical_help",
          "isExpandable": true,
          "content": "when_seek_care_content"
        }
      ],
      "cards": true,
      "cardsTwo": false
    },
    "expandedItemId": "2",
    "timestamp": 1751738590167
  },
  {
    "id": "114",
    "titleKey": "suction_abortion_title",
    "descriptionKey": "suction_abortion_content",
    "route": "/(tabs)/info/[categories]/menstruation/resources",
    "params": {
      "headerTitle": "suction_abortion_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/procedural_abortion.png",
      "description": "suction_abortion_content",
      "source": "NATIONAL ABORTION FEDERATION",
      "links": [
        {
          "text": "There are many reasons people seek abortions",
          "url": "https://laterabortion.org/sites/default/files/lai_procedure_revised.pdf"
        },
        {
          "text": "muchas razones por las que algunas personas solicitan servicios de aborto",
          "url": "https://laterabortion.org/sites/default/files/lai_procedure_revised.pdf"
        },
        {
          "text": "Abortions after 12 weeks",
          "url": "https://laterabortion.org/sites/default/files/lai_procedure_revised.pdf"
        },
        {
          "text": "Los abortos después de la semana 12",
          "url": "https://laterabortion.org/sites/default/files/lai_procedure_revised.pdf"
        },
        {
          "text": "National Abortion Federation",
          "url": "https://prochoice.org/patients/find-a-provider/"
        },
        {
          "text": "Federación Nacional del Aborto",
          "url": "https://prochoice.org/patients/find-a-provider/"
        },
        {
          "text": "fondos para abortos",
          "url": "https://abortionfunds.org/"
        },
        {
          "text": "abortion funds",
          "url": "https://abortionfunds.org/"
        },
        {
          "text": "Later Abortion Initiative.",
          "url": "https://abortionfunds.org/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "what_will_be_like",
          "isExpandable": true,
          "content": "procedural_abortion_what will it be like_new combined"
        },
        {
          "id": 2,
          "title": "suction_abortion_subheading_3",
          "isExpandable": true,
          "content": "suction_abortion_content_3"
        }
      ],
      "cards": false,
      "cardsTwo": true
    },
    "timestamp": 1751738595382
  },
  {
    "id": "115",
    "titleKey": "suction_or_vacuum",
    "descriptionKey": "suction_or_vacuum_text_1",
    "route": "/(tabs)/info/[categories]/abortion/procedural-abortion",
    "params": {
      "title": "suction_or_vacuum",
      "text1": "suction_or_vacuum_text_1",
      "text2": "suction_or_vacuum_text_2",
      "text3": "suction_or_vacuum_text_3",
      "text4": "suction_or_vacuum_text_4",
      "source": "Fuente: OMS",
      "image1": "@/assets/images/exam.png",
      "image2": "@/assets/images/speculum.png",
      "image3": "@/assets/images/2030Min.png",
      "image4": "@/assets/images/aftercare.png",
      "buttonText": "set_reminder"
    },
    "timestamp": 1751738598998
  },
  {
    "id": "116",
    "titleKey": "what_will_be_like",
    "descriptionKey": "procedural_abortion_what will it be like_new combined",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=0",
    "params": {
      "headerTitle": "suction_abortion_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/procedural_abortion.png",
      "description": "suction_abortion_content",
      "source": "NATIONAL ABORTION FEDERATION",
      "links": [
        {
          "text": "There are many reasons people seek abortions",
          "url": "https://laterabortion.org/sites/default/files/lai_procedure_revised.pdf"
        },
        {
          "text": "muchas razones por las que algunas personas solicitan servicios de aborto",
          "url": "https://laterabortion.org/sites/default/files/lai_procedure_revised.pdf"
        },
        {
          "text": "Abortions after 12 weeks",
          "url": "https://laterabortion.org/sites/default/files/lai_procedure_revised.pdf"
        },
        {
          "text": "Los abortos después de la semana 12",
          "url": "https://laterabortion.org/sites/default/files/lai_procedure_revised.pdf"
        },
        {
          "text": "National Abortion Federation",
          "url": "https://prochoice.org/patients/find-a-provider/"
        },
        {
          "text": "Federación Nacional del Aborto",
          "url": "https://prochoice.org/patients/find-a-provider/"
        },
        {
          "text": "fondos para abortos",
          "url": "https://abortionfunds.org/"
        },
        {
          "text": "abortion funds",
          "url": "https://abortionfunds.org/"
        },
        {
          "text": "Later Abortion Initiative.",
          "url": "https://abortionfunds.org/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "what_will_be_like",
          "isExpandable": true,
          "content": "procedural_abortion_what will it be like_new combined"
        },
        {
          "id": 2,
          "title": "suction_abortion_subheading_3",
          "isExpandable": true,
          "content": "suction_abortion_content_3"
        }
      ],
      "cards": false,
      "cardsTwo": true
    },
    "expandedItemId": "0",
    "timestamp": 1751738604638
  },
  {
    "id": "117",
    "titleKey": "suction_abortion_subheading_3",
    "descriptionKey": "suction_abortion_content_3",
    "route": "/(tabs)/info/[categories]/menstruation/resources",
    "params": {
      "headerTitle": "suction_abortion_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/procedural_abortion.png",
      "description": "suction_abortion_content",
      "source": "NATIONAL ABORTION FEDERATION",
      "links": [
        {
          "text": "There are many reasons people seek abortions",
          "url": "https://laterabortion.org/sites/default/files/lai_procedure_revised.pdf"
        },
        {
          "text": "muchas razones por las que algunas personas solicitan servicios de aborto",
          "url": "https://laterabortion.org/sites/default/files/lai_procedure_revised.pdf"
        },
        {
          "text": "Abortions after 12 weeks",
          "url": "https://laterabortion.org/sites/default/files/lai_procedure_revised.pdf"
        },
        {
          "text": "Los abortos después de la semana 12",
          "url": "https://laterabortion.org/sites/default/files/lai_procedure_revised.pdf"
        },
        {
          "text": "National Abortion Federation",
          "url": "https://prochoice.org/patients/find-a-provider/"
        },
        {
          "text": "Federación Nacional del Aborto",
          "url": "https://prochoice.org/patients/find-a-provider/"
        },
        {
          "text": "fondos para abortos",
          "url": "https://abortionfunds.org/"
        },
        {
          "text": "abortion funds",
          "url": "https://abortionfunds.org/"
        },
        {
          "text": "Later Abortion Initiative.",
          "url": "https://abortionfunds.org/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "what_will_be_like",
          "isExpandable": true,
          "content": "procedural_abortion_what will it be like_new combined"
        },
        {
          "id": 2,
          "title": "suction_abortion_subheading_3",
          "isExpandable": true,
          "content": "suction_abortion_content_3"
        }
      ],
      "cards": false,
      "cardsTwo": true
    },
    "expandedItemId": "1",
    "timestamp": 1751738611625
  },
  {
    "id": "118",
    "titleKey": "suction_abortion_subheading_2",
    "descriptionKey": "dilation_evacuation_text_1",
    "route": "/(tabs)/info/[categories]/abortion/procedural-abortion",
    "params": {
      "title": "suction_abortion_subheading_2",
      "text1": "dilation_evacuation_text_1",
      "text2": "dilation_evacuation_text_2",
      "text3": "dilation_evacuation_text_3",
      "text4": "dilation_evacuation_text_4",
      "source": "Fuente: OMS",
      "image1": "@/assets/images/exam.png",
      "image2": "@/assets/images/speculum.png",
      "image3": "@/assets/images/2030Min.png",
      "image4": "@/assets/images/aftercare.png",
      "buttonText": "set_reminder"
    },
    "timestamp": 1751738618256
  },
  {
    "id": "119",
    "titleKey": "abortion_faqs",
    "descriptionKey": "abortion_faqs_content",
    "route": "/(tabs)/info/[categories]/menstruation/resources",
    "params": {
      "headerTitle": "abortion_faqs",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "abortion_faqs_content",
      "source": "Federación Nacional del Aborto",
      "links": [
        {
          "text": "recursos",
          "internalRoute": {
            "route": "/(tabs)/info/[categories]/menstruation/resources",
            "params": {
              "headerTitle": "sexuality_resources",
              "backTitle": "back_button",
              "mainImage": "@/assets/images/menstruacionIcon.png",
              "description": "menstruation_resources_content",
              "links": [
                {
                  "text": "Alliance for Period Supplies",
                  "url": "https://allianceforperiodsupplies.org/allied-programs/"
                },
                {
                  "text": "Good Rx",
                  "url": "https://www.goodrx.com/"
                },
                {
                  "text": "Planned Parenthood",
                  "url": "https://www.plannedparenthood.org/learn/health-and-wellness/menstruation/how-to-use-menstrual-hygiene-products"
                },
                {
                  "text": "AMAZE",
                  "url": "https://www.amaze.org/"
                }
              ]
            }
          }
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "abortion_faqs_subheading_1",
          "content": "abortion_faqs_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "abortion_faqs_subheading_2",
          "content": "abortion_faqs_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "abortion_faqs_subheading_3",
          "content": "abortion_faqs_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "abortion_faqs_subheading_4",
          "content": "abortion_faqs_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "abortion_faqs_subheading_5",
          "content": "abortion_faqs_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "abortion_faqs_subheading_6",
          "content": "abortion_faqs_content_6",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751738631178
  },
  {
    "id": "120",
    "titleKey": "abortion_faqs_subheading_1",
    "descriptionKey": "abortion_faqs_content_1",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=1",
    "params": {
      "headerTitle": "abortion_faqs",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "abortion_faqs_content",
      "source": "Federación Nacional del Aborto",
      "links": [
        {
          "text": "recursos",
          "internalRoute": {
            "route": "/(tabs)/info/[categories]/menstruation/resources",
            "params": {
              "headerTitle": "sexuality_resources",
              "backTitle": "back_button",
              "mainImage": "@/assets/images/menstruacionIcon.png",
              "description": "menstruation_resources_content",
              "links": [
                {
                  "text": "Alliance for Period Supplies",
                  "url": "https://allianceforperiodsupplies.org/allied-programs/"
                },
                {
                  "text": "Good Rx",
                  "url": "https://www.goodrx.com/"
                },
                {
                  "text": "Planned Parenthood",
                  "url": "https://www.plannedparenthood.org/learn/health-and-wellness/menstruation/how-to-use-menstrual-hygiene-products"
                },
                {
                  "text": "AMAZE",
                  "url": "https://www.amaze.org/"
                }
              ]
            }
          }
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "abortion_faqs_subheading_1",
          "content": "abortion_faqs_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "abortion_faqs_subheading_2",
          "content": "abortion_faqs_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "abortion_faqs_subheading_3",
          "content": "abortion_faqs_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "abortion_faqs_subheading_4",
          "content": "abortion_faqs_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "abortion_faqs_subheading_5",
          "content": "abortion_faqs_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "abortion_faqs_subheading_6",
          "content": "abortion_faqs_content_6",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "0",
    "timestamp": 1751738634893
  },
  {
    "id": "121",
    "titleKey": "abortion_faqs_subheading_2",
    "descriptionKey": "abortion_faqs_content_2",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=1",
    "params": {
      "headerTitle": "abortion_faqs",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "abortion_faqs_content",
      "source": "Federación Nacional del Aborto",
      "links": [
        {
          "text": "recursos",
          "internalRoute": {
            "route": "/(tabs)/info/[categories]/menstruation/resources",
            "params": {
              "headerTitle": "sexuality_resources",
              "backTitle": "back_button",
              "mainImage": "@/assets/images/menstruacionIcon.png",
              "description": "menstruation_resources_content",
              "links": [
                {
                  "text": "Alliance for Period Supplies",
                  "url": "https://allianceforperiodsupplies.org/allied-programs/"
                },
                {
                  "text": "Good Rx",
                  "url": "https://www.goodrx.com/"
                },
                {
                  "text": "Planned Parenthood",
                  "url": "https://www.plannedparenthood.org/learn/health-and-wellness/menstruation/how-to-use-menstrual-hygiene-products"
                },
                {
                  "text": "AMAZE",
                  "url": "https://www.amaze.org/"
                }
              ]
            }
          }
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "abortion_faqs_subheading_1",
          "content": "abortion_faqs_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "abortion_faqs_subheading_2",
          "content": "abortion_faqs_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "abortion_faqs_subheading_3",
          "content": "abortion_faqs_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "abortion_faqs_subheading_4",
          "content": "abortion_faqs_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "abortion_faqs_subheading_5",
          "content": "abortion_faqs_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "abortion_faqs_subheading_6",
          "content": "abortion_faqs_content_6",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "1",
    "timestamp": 1751738636601
  },
  {
    "id": "122",
    "titleKey": "abortion_faqs_subheading_3",
    "descriptionKey": "abortion_faqs_content_3",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=2",
    "params": {
      "headerTitle": "abortion_faqs",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "abortion_faqs_content",
      "source": "Federación Nacional del Aborto",
      "links": [
        {
          "text": "recursos",
          "internalRoute": {
            "route": "/(tabs)/info/[categories]/menstruation/resources",
            "params": {
              "headerTitle": "sexuality_resources",
              "backTitle": "back_button",
              "mainImage": "@/assets/images/menstruacionIcon.png",
              "description": "menstruation_resources_content",
              "links": [
                {
                  "text": "Alliance for Period Supplies",
                  "url": "https://allianceforperiodsupplies.org/allied-programs/"
                },
                {
                  "text": "Good Rx",
                  "url": "https://www.goodrx.com/"
                },
                {
                  "text": "Planned Parenthood",
                  "url": "https://www.plannedparenthood.org/learn/health-and-wellness/menstruation/how-to-use-menstrual-hygiene-products"
                },
                {
                  "text": "AMAZE",
                  "url": "https://www.amaze.org/"
                }
              ]
            }
          }
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "abortion_faqs_subheading_1",
          "content": "abortion_faqs_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "abortion_faqs_subheading_2",
          "content": "abortion_faqs_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "abortion_faqs_subheading_3",
          "content": "abortion_faqs_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "abortion_faqs_subheading_4",
          "content": "abortion_faqs_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "abortion_faqs_subheading_5",
          "content": "abortion_faqs_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "abortion_faqs_subheading_6",
          "content": "abortion_faqs_content_6",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "2",
    "timestamp": 1751738639632
  },
  {
    "id": "123",
    "titleKey": "abortion_faqs_subheading_4",
    "descriptionKey": "abortion_faqs_content_4",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=3",
    "params": {
      "headerTitle": "abortion_faqs",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "abortion_faqs_content",
      "source": "Federación Nacional del Aborto",
      "links": [
        {
          "text": "recursos",
          "internalRoute": {
            "route": "/(tabs)/info/[categories]/menstruation/resources",
            "params": {
              "headerTitle": "sexuality_resources",
              "backTitle": "back_button",
              "mainImage": "@/assets/images/menstruacionIcon.png",
              "description": "menstruation_resources_content",
              "links": [
                {
                  "text": "Alliance for Period Supplies",
                  "url": "https://allianceforperiodsupplies.org/allied-programs/"
                },
                {
                  "text": "Good Rx",
                  "url": "https://www.goodrx.com/"
                },
                {
                  "text": "Planned Parenthood",
                  "url": "https://www.plannedparenthood.org/learn/health-and-wellness/menstruation/how-to-use-menstrual-hygiene-products"
                },
                {
                  "text": "AMAZE",
                  "url": "https://www.amaze.org/"
                }
              ]
            }
          }
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "abortion_faqs_subheading_1",
          "content": "abortion_faqs_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "abortion_faqs_subheading_2",
          "content": "abortion_faqs_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "abortion_faqs_subheading_3",
          "content": "abortion_faqs_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "abortion_faqs_subheading_4",
          "content": "abortion_faqs_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "abortion_faqs_subheading_5",
          "content": "abortion_faqs_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "abortion_faqs_subheading_6",
          "content": "abortion_faqs_content_6",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "3",
    "timestamp": 1751738641321
  },
  {
    "id": "124",
    "titleKey": "abortion_faqs_subheading_5",
    "descriptionKey": "abortion_faqs_content_5",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=4",
    "params": {
      "headerTitle": "abortion_faqs",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "abortion_faqs_content",
      "source": "Federación Nacional del Aborto",
      "links": [
        {
          "text": "recursos",
          "internalRoute": {
            "route": "/(tabs)/info/[categories]/menstruation/resources",
            "params": {
              "headerTitle": "sexuality_resources",
              "backTitle": "back_button",
              "mainImage": "@/assets/images/menstruacionIcon.png",
              "description": "menstruation_resources_content",
              "links": [
                {
                  "text": "Alliance for Period Supplies",
                  "url": "https://allianceforperiodsupplies.org/allied-programs/"
                },
                {
                  "text": "Good Rx",
                  "url": "https://www.goodrx.com/"
                },
                {
                  "text": "Planned Parenthood",
                  "url": "https://www.plannedparenthood.org/learn/health-and-wellness/menstruation/how-to-use-menstrual-hygiene-products"
                },
                {
                  "text": "AMAZE",
                  "url": "https://www.amaze.org/"
                }
              ]
            }
          }
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "abortion_faqs_subheading_1",
          "content": "abortion_faqs_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "abortion_faqs_subheading_2",
          "content": "abortion_faqs_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "abortion_faqs_subheading_3",
          "content": "abortion_faqs_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "abortion_faqs_subheading_4",
          "content": "abortion_faqs_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "abortion_faqs_subheading_5",
          "content": "abortion_faqs_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "abortion_faqs_subheading_6",
          "content": "abortion_faqs_content_6",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "4",
    "timestamp": 1751738642983
  },
  {
    "id": "125",
    "titleKey": "abortion_faqs_subheading_6",
    "descriptionKey": "abortion_faqs_content_6",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=5",
    "params": {
      "headerTitle": "abortion_faqs",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "abortion_faqs_content",
      "source": "Federación Nacional del Aborto",
      "links": [
        {
          "text": "recursos",
          "internalRoute": {
            "route": "/(tabs)/info/[categories]/menstruation/resources",
            "params": {
              "headerTitle": "sexuality_resources",
              "backTitle": "back_button",
              "mainImage": "@/assets/images/menstruacionIcon.png",
              "description": "menstruation_resources_content",
              "links": [
                {
                  "text": "Alliance for Period Supplies",
                  "url": "https://allianceforperiodsupplies.org/allied-programs/"
                },
                {
                  "text": "Good Rx",
                  "url": "https://www.goodrx.com/"
                },
                {
                  "text": "Planned Parenthood",
                  "url": "https://www.plannedparenthood.org/learn/health-and-wellness/menstruation/how-to-use-menstrual-hygiene-products"
                },
                {
                  "text": "AMAZE",
                  "url": "https://www.amaze.org/"
                }
              ]
            }
          }
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "abortion_faqs_subheading_1",
          "content": "abortion_faqs_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "abortion_faqs_subheading_2",
          "content": "abortion_faqs_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "abortion_faqs_subheading_3",
          "content": "abortion_faqs_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "abortion_faqs_subheading_4",
          "content": "abortion_faqs_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "abortion_faqs_subheading_5",
          "content": "abortion_faqs_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "abortion_faqs_subheading_6",
          "content": "abortion_faqs_content_6",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "5",
    "timestamp": 1751738646369
  },
  {
    "id": "126",
    "titleKey": "getting_care_clinic_title",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/menstruation/resources",
    "params": {
      "headerTitle": "getting_care_clinic_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "links": [
        {
          "text": "National Abortion Federation",
          "url": "https://prochoice.org/"
        },
        {
          "text": "Federación Nacional del Aborto",
          "url": "https://prochoice.org/"
        },
        {
          "text": "Planned Parenthood",
          "url": "https://www.plannedparenthood.org/"
        },
        {
          "text": "Abortion Care Network",
          "url": "https://www.abortioncarenetwork.org/"
        },
        {
          "text": "I Need an A",
          "url": "https://www.ineedana.org/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "getting_care_clinic_subheading_1",
          "content": "getting_care_clinic_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "getting_care_clinic_subheading_2",
          "content": "getting_care_clinic_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "getting_care_clinic_subheading_3",
          "content": "getting_care_clinic_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "getting_care_clinic_subheading_4",
          "content": "getting_care_clinic_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "getting_care_clinic_subheading_5",
          "content": "getting_care_clinic_content_5",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751738651577
  },
  {
    "id": "127",
    "titleKey": "getting_care_clinic_subheading_1",
    "descriptionKey": "getting_care_clinic_content_1",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=0",
    "params": {
      "headerTitle": "getting_care_clinic_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "links": [
        {
          "text": "National Abortion Federation",
          "url": "https://prochoice.org/"
        },
        {
          "text": "Federación Nacional del Aborto",
          "url": "https://prochoice.org/"
        },
        {
          "text": "Planned Parenthood",
          "url": "https://www.plannedparenthood.org/"
        },
        {
          "text": "Abortion Care Network",
          "url": "https://www.abortioncarenetwork.org/"
        },
        {
          "text": "I Need an A",
          "url": "https://www.ineedana.org/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "getting_care_clinic_subheading_1",
          "content": "getting_care_clinic_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "getting_care_clinic_subheading_2",
          "content": "getting_care_clinic_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "getting_care_clinic_subheading_3",
          "content": "getting_care_clinic_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "getting_care_clinic_subheading_4",
          "content": "getting_care_clinic_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "getting_care_clinic_subheading_5",
          "content": "getting_care_clinic_content_5",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "0",
    "timestamp": 1751738652875
  },
  {
    "id": "128",
    "titleKey": "getting_care_clinic_subheading_2",
    "descriptionKey": "getting_care_clinic_content_2",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=1",
    "params": {
      "headerTitle": "getting_care_clinic_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "links": [
        {
          "text": "National Abortion Federation",
          "url": "https://prochoice.org/"
        },
        {
          "text": "Federación Nacional del Aborto",
          "url": "https://prochoice.org/"
        },
        {
          "text": "Planned Parenthood",
          "url": "https://www.plannedparenthood.org/"
        },
        {
          "text": "Abortion Care Network",
          "url": "https://www.abortioncarenetwork.org/"
        },
        {
          "text": "I Need an A",
          "url": "https://www.ineedana.org/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "getting_care_clinic_subheading_1",
          "content": "getting_care_clinic_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "getting_care_clinic_subheading_2",
          "content": "getting_care_clinic_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "getting_care_clinic_subheading_3",
          "content": "getting_care_clinic_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "getting_care_clinic_subheading_4",
          "content": "getting_care_clinic_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "getting_care_clinic_subheading_5",
          "content": "getting_care_clinic_content_5",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "1",
    "timestamp": 1751738658108
  },
  {
    "id": "129",
    "titleKey": "getting_care_clinic_subheading_3",
    "descriptionKey": "getting_care_clinic_content_3",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=2",
    "params": {
      "headerTitle": "getting_care_clinic_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "links": [
        {
          "text": "National Abortion Federation",
          "url": "https://prochoice.org/"
        },
        {
          "text": "Federación Nacional del Aborto",
          "url": "https://prochoice.org/"
        },
        {
          "text": "Planned Parenthood",
          "url": "https://www.plannedparenthood.org/"
        },
        {
          "text": "Abortion Care Network",
          "url": "https://www.abortioncarenetwork.org/"
        },
        {
          "text": "I Need an A",
          "url": "https://www.ineedana.org/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "getting_care_clinic_subheading_1",
          "content": "getting_care_clinic_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "getting_care_clinic_subheading_2",
          "content": "getting_care_clinic_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "getting_care_clinic_subheading_3",
          "content": "getting_care_clinic_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "getting_care_clinic_subheading_4",
          "content": "getting_care_clinic_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "getting_care_clinic_subheading_5",
          "content": "getting_care_clinic_content_5",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "2",
    "timestamp": 1751738665737
  },
  {
    "id": "130",
    "titleKey": "getting_care_clinic_subheading_4",
    "descriptionKey": "getting_care_clinic_content_4",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=3",
    "params": {
      "headerTitle": "getting_care_clinic_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "links": [
        {
          "text": "National Abortion Federation",
          "url": "https://prochoice.org/"
        },
        {
          "text": "Federación Nacional del Aborto",
          "url": "https://prochoice.org/"
        },
        {
          "text": "Planned Parenthood",
          "url": "https://www.plannedparenthood.org/"
        },
        {
          "text": "Abortion Care Network",
          "url": "https://www.abortioncarenetwork.org/"
        },
        {
          "text": "I Need an A",
          "url": "https://www.ineedana.org/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "getting_care_clinic_subheading_1",
          "content": "getting_care_clinic_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "getting_care_clinic_subheading_2",
          "content": "getting_care_clinic_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "getting_care_clinic_subheading_3",
          "content": "getting_care_clinic_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "getting_care_clinic_subheading_4",
          "content": "getting_care_clinic_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "getting_care_clinic_subheading_5",
          "content": "getting_care_clinic_content_5",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "3",
    "timestamp": 1751738672555
  },
  {
    "id": "131",
    "titleKey": "getting_care_clinic_subheading_5",
    "descriptionKey": "getting_care_clinic_content_5",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=4",
    "params": {
      "headerTitle": "getting_care_clinic_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "links": [
        {
          "text": "National Abortion Federation",
          "url": "https://prochoice.org/"
        },
        {
          "text": "Federación Nacional del Aborto",
          "url": "https://prochoice.org/"
        },
        {
          "text": "Planned Parenthood",
          "url": "https://www.plannedparenthood.org/"
        },
        {
          "text": "Abortion Care Network",
          "url": "https://www.abortioncarenetwork.org/"
        },
        {
          "text": "I Need an A",
          "url": "https://www.ineedana.org/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "getting_care_clinic_subheading_1",
          "content": "getting_care_clinic_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "getting_care_clinic_subheading_2",
          "content": "getting_care_clinic_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "getting_care_clinic_subheading_3",
          "content": "getting_care_clinic_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "getting_care_clinic_subheading_4",
          "content": "getting_care_clinic_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "getting_care_clinic_subheading_5",
          "content": "getting_care_clinic_content_5",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "4",
    "timestamp": 1751738681930
  },
  {
    "id": "132",
    "titleKey": "telehealth",
    "descriptionKey": "telehealth_content",
    "route": "/(tabs)/info/[categories]/menstruation/resources",
    "params": {
      "headerTitle": "telehealth",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "telehealth_content",
      "boldTexts": [],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751738698639
  },
  {
    "id": "133",
    "titleKey": "self_managed_abortion_title",
    "descriptionKey": "self_managed_abortion_content",
    "route": "/(tabs)/info/[categories]/menstruation/resources",
    "params": {
      "headerTitle": "self_managed_abortion_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "self_managed_abortion_content",
      "links": [
        {
          "text": "línea directa de Repro Legal",
          "url": "https://www.reprolegalhelpline.org/sma-contact-the-helpline/"
        },
        {
          "text": "Repro Legal Helpline",
          "url": "https://www.reprolegalhelpline.org/sma-contact-the-helpline/"
        },
        {
          "text": "Abortion On Our Own Terms",
          "url": "https://abortiononourownterms.org/"
        },
        {
          "text": "Aborto en nuestros propios términos",
          "url": "https://abortiononourownterms.org/"
        }
      ],
      "boldTexts": [],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751738705556
  },
  {
    "id": "134",
    "titleKey": "abortion_stories_title",
    "descriptionKey": "abortion_stories_content",
    "route": "/(tabs)/info/[categories]/menstruation/resources",
    "params": {
      "headerTitle": "abortion_stories_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "abortion_stories_content",
      "links": [
        {
          "text": "internet",
          "url": "https://wetestify.org/"
        },
        {
          "text": "online",
          "url": "https://wetestify.org/"
        },
        {
          "text": "Aimee.",
          "url": "https://wetestify.org/storytellers/aimee"
        },
        {
          "text": "Jack.",
          "url": "https://wetestify.org/storytellers/jack-quemi"
        },
        {
          "text": "We Testify",
          "url": "https://wetestify.org/"
        },
        {
          "text": "Podcast Los Diarios del Aborto",
          "url": "http://theabortiondiary.com/"
        },
        {
          "text": "Podcast Los Diarios del Aborto",
          "url": "http://theabortiondiary.com/"
        },
        {
          "text": "Podcast Los Diarios del Aborto",
          "url": "https://www.theabortiondiary.com/el-diario-del-aborto"
        },
        {
          "text": "Project Voice",
          "url": "http://www.projectvoice.org/"
        },
        {
          "text": "1 in 3 campaign",
          "url": "http://www.1in3campaign.org/"
        },
        {
          "text": "Ending a Wanted Pregnancy",
          "url": "https://endingawantedpregnancy.com/"
        },
        {
          "text": "Shout Your Abortion",
          "url": "https://shoutyourabortion.com/abortion-stories/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "abortion_story_1_title",
          "content": "abortion_story_1_content",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "abortion_story_2_title",
          "content": "abortion_story_2_content",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "abortion_story_3_title",
          "content": "abortion_story_3_content",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "abortion_story_4_title",
          "content": "abortion_story_4_content",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "abortion_story_5_title",
          "content": "abortion_story_5_content",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "abortion_story_6_title",
          "content": "abortion_story_6_content",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751738711560
  },
  {
    "id": "135",
    "titleKey": "abortion_story_1_title",
    "descriptionKey": "abortion_story_1_content",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=0",
    "params": {
      "headerTitle": "abortion_stories_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "abortion_stories_content",
      "links": [
        {
          "text": "internet",
          "url": "https://wetestify.org/"
        },
        {
          "text": "online",
          "url": "https://wetestify.org/"
        },
        {
          "text": "Aimee.",
          "url": "https://wetestify.org/storytellers/aimee"
        },
        {
          "text": "Jack.",
          "url": "https://wetestify.org/storytellers/jack-quemi"
        },
        {
          "text": "We Testify",
          "url": "https://wetestify.org/"
        },
        {
          "text": "Podcast Los Diarios del Aborto",
          "url": "http://theabortiondiary.com/"
        },
        {
          "text": "Podcast Los Diarios del Aborto",
          "url": "http://theabortiondiary.com/"
        },
        {
          "text": "Podcast Los Diarios del Aborto",
          "url": "https://www.theabortiondiary.com/el-diario-del-aborto"
        },
        {
          "text": "Project Voice",
          "url": "http://www.projectvoice.org/"
        },
        {
          "text": "1 in 3 campaign",
          "url": "http://www.1in3campaign.org/"
        },
        {
          "text": "Ending a Wanted Pregnancy",
          "url": "https://endingawantedpregnancy.com/"
        },
        {
          "text": "Shout Your Abortion",
          "url": "https://shoutyourabortion.com/abortion-stories/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "abortion_story_1_title",
          "content": "abortion_story_1_content",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "abortion_story_2_title",
          "content": "abortion_story_2_content",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "abortion_story_3_title",
          "content": "abortion_story_3_content",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "abortion_story_4_title",
          "content": "abortion_story_4_content",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "abortion_story_5_title",
          "content": "abortion_story_5_content",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "abortion_story_6_title",
          "content": "abortion_story_6_content",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "0",
    "timestamp": 1751738713987
  },
  {
    "id": "136",
    "titleKey": "abortion_story_3_title",
    "descriptionKey": "abortion_story_3_content",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=2",
    "params": {
      "headerTitle": "abortion_stories_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "abortion_stories_content",
      "links": [
        {
          "text": "internet",
          "url": "https://wetestify.org/"
        },
        {
          "text": "online",
          "url": "https://wetestify.org/"
        },
        {
          "text": "Aimee.",
          "url": "https://wetestify.org/storytellers/aimee"
        },
        {
          "text": "Jack.",
          "url": "https://wetestify.org/storytellers/jack-quemi"
        },
        {
          "text": "We Testify",
          "url": "https://wetestify.org/"
        },
        {
          "text": "Podcast Los Diarios del Aborto",
          "url": "http://theabortiondiary.com/"
        },
        {
          "text": "Podcast Los Diarios del Aborto",
          "url": "http://theabortiondiary.com/"
        },
        {
          "text": "Podcast Los Diarios del Aborto",
          "url": "https://www.theabortiondiary.com/el-diario-del-aborto"
        },
        {
          "text": "Project Voice",
          "url": "http://www.projectvoice.org/"
        },
        {
          "text": "1 in 3 campaign",
          "url": "http://www.1in3campaign.org/"
        },
        {
          "text": "Ending a Wanted Pregnancy",
          "url": "https://endingawantedpregnancy.com/"
        },
        {
          "text": "Shout Your Abortion",
          "url": "https://shoutyourabortion.com/abortion-stories/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "abortion_story_1_title",
          "content": "abortion_story_1_content",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "abortion_story_2_title",
          "content": "abortion_story_2_content",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "abortion_story_3_title",
          "content": "abortion_story_3_content",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "abortion_story_4_title",
          "content": "abortion_story_4_content",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "abortion_story_5_title",
          "content": "abortion_story_5_content",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "abortion_story_6_title",
          "content": "abortion_story_6_content",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "2",
    "timestamp": 1751738717476
  },
  {
    "id": "137",
    "titleKey": "abortion_story_2_title",
    "descriptionKey": "abortion_story_2_content",
    "route": "/(tabs)/info/[categories]/menstruation/resources",
    "params": {
      "headerTitle": "abortion_stories_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "abortion_stories_content",
      "links": [
        {
          "text": "internet",
          "url": "https://wetestify.org/"
        },
        {
          "text": "online",
          "url": "https://wetestify.org/"
        },
        {
          "text": "Aimee.",
          "url": "https://wetestify.org/storytellers/aimee"
        },
        {
          "text": "Jack.",
          "url": "https://wetestify.org/storytellers/jack-quemi"
        },
        {
          "text": "We Testify",
          "url": "https://wetestify.org/"
        },
        {
          "text": "Podcast Los Diarios del Aborto",
          "url": "http://theabortiondiary.com/"
        },
        {
          "text": "Podcast Los Diarios del Aborto",
          "url": "http://theabortiondiary.com/"
        },
        {
          "text": "Podcast Los Diarios del Aborto",
          "url": "https://www.theabortiondiary.com/el-diario-del-aborto"
        },
        {
          "text": "Project Voice",
          "url": "http://www.projectvoice.org/"
        },
        {
          "text": "1 in 3 campaign",
          "url": "http://www.1in3campaign.org/"
        },
        {
          "text": "Ending a Wanted Pregnancy",
          "url": "https://endingawantedpregnancy.com/"
        },
        {
          "text": "Shout Your Abortion",
          "url": "https://shoutyourabortion.com/abortion-stories/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "abortion_story_1_title",
          "content": "abortion_story_1_content",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "abortion_story_2_title",
          "content": "abortion_story_2_content",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "abortion_story_3_title",
          "content": "abortion_story_3_content",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "abortion_story_4_title",
          "content": "abortion_story_4_content",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "abortion_story_5_title",
          "content": "abortion_story_5_content",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "abortion_story_6_title",
          "content": "abortion_story_6_content",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "1",
    "timestamp": 1751738718826
  },
  {
    "id": "138",
    "titleKey": "abortion_story_4_title",
    "descriptionKey": "abortion_story_4_content",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=3",
    "params": {
      "headerTitle": "abortion_stories_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "abortion_stories_content",
      "links": [
        {
          "text": "internet",
          "url": "https://wetestify.org/"
        },
        {
          "text": "online",
          "url": "https://wetestify.org/"
        },
        {
          "text": "Aimee.",
          "url": "https://wetestify.org/storytellers/aimee"
        },
        {
          "text": "Jack.",
          "url": "https://wetestify.org/storytellers/jack-quemi"
        },
        {
          "text": "We Testify",
          "url": "https://wetestify.org/"
        },
        {
          "text": "Podcast Los Diarios del Aborto",
          "url": "http://theabortiondiary.com/"
        },
        {
          "text": "Podcast Los Diarios del Aborto",
          "url": "http://theabortiondiary.com/"
        },
        {
          "text": "Podcast Los Diarios del Aborto",
          "url": "https://www.theabortiondiary.com/el-diario-del-aborto"
        },
        {
          "text": "Project Voice",
          "url": "http://www.projectvoice.org/"
        },
        {
          "text": "1 in 3 campaign",
          "url": "http://www.1in3campaign.org/"
        },
        {
          "text": "Ending a Wanted Pregnancy",
          "url": "https://endingawantedpregnancy.com/"
        },
        {
          "text": "Shout Your Abortion",
          "url": "https://shoutyourabortion.com/abortion-stories/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "abortion_story_1_title",
          "content": "abortion_story_1_content",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "abortion_story_2_title",
          "content": "abortion_story_2_content",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "abortion_story_3_title",
          "content": "abortion_story_3_content",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "abortion_story_4_title",
          "content": "abortion_story_4_content",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "abortion_story_5_title",
          "content": "abortion_story_5_content",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "abortion_story_6_title",
          "content": "abortion_story_6_content",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "3",
    "timestamp": 1751738720588
  },
  {
    "id": "139",
    "titleKey": "abortion_story_5_title",
    "descriptionKey": "abortion_story_5_content",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=4",
    "params": {
      "headerTitle": "abortion_stories_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "abortion_stories_content",
      "links": [
        {
          "text": "internet",
          "url": "https://wetestify.org/"
        },
        {
          "text": "online",
          "url": "https://wetestify.org/"
        },
        {
          "text": "Aimee.",
          "url": "https://wetestify.org/storytellers/aimee"
        },
        {
          "text": "Jack.",
          "url": "https://wetestify.org/storytellers/jack-quemi"
        },
        {
          "text": "We Testify",
          "url": "https://wetestify.org/"
        },
        {
          "text": "Podcast Los Diarios del Aborto",
          "url": "http://theabortiondiary.com/"
        },
        {
          "text": "Podcast Los Diarios del Aborto",
          "url": "http://theabortiondiary.com/"
        },
        {
          "text": "Podcast Los Diarios del Aborto",
          "url": "https://www.theabortiondiary.com/el-diario-del-aborto"
        },
        {
          "text": "Project Voice",
          "url": "http://www.projectvoice.org/"
        },
        {
          "text": "1 in 3 campaign",
          "url": "http://www.1in3campaign.org/"
        },
        {
          "text": "Ending a Wanted Pregnancy",
          "url": "https://endingawantedpregnancy.com/"
        },
        {
          "text": "Shout Your Abortion",
          "url": "https://shoutyourabortion.com/abortion-stories/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "abortion_story_1_title",
          "content": "abortion_story_1_content",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "abortion_story_2_title",
          "content": "abortion_story_2_content",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "abortion_story_3_title",
          "content": "abortion_story_3_content",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "abortion_story_4_title",
          "content": "abortion_story_4_content",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "abortion_story_5_title",
          "content": "abortion_story_5_content",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "abortion_story_6_title",
          "content": "abortion_story_6_content",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "4",
    "timestamp": 1751738724220
  },
  {
    "id": "140",
    "titleKey": "abortion_story_6_title",
    "descriptionKey": "abortion_story_6_content",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=5",
    "params": {
      "headerTitle": "abortion_stories_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "abortion_stories_content",
      "links": [
        {
          "text": "internet",
          "url": "https://wetestify.org/"
        },
        {
          "text": "online",
          "url": "https://wetestify.org/"
        },
        {
          "text": "Aimee.",
          "url": "https://wetestify.org/storytellers/aimee"
        },
        {
          "text": "Jack.",
          "url": "https://wetestify.org/storytellers/jack-quemi"
        },
        {
          "text": "We Testify",
          "url": "https://wetestify.org/"
        },
        {
          "text": "Podcast Los Diarios del Aborto",
          "url": "http://theabortiondiary.com/"
        },
        {
          "text": "Podcast Los Diarios del Aborto",
          "url": "http://theabortiondiary.com/"
        },
        {
          "text": "Podcast Los Diarios del Aborto",
          "url": "https://www.theabortiondiary.com/el-diario-del-aborto"
        },
        {
          "text": "Project Voice",
          "url": "http://www.projectvoice.org/"
        },
        {
          "text": "1 in 3 campaign",
          "url": "http://www.1in3campaign.org/"
        },
        {
          "text": "Ending a Wanted Pregnancy",
          "url": "https://endingawantedpregnancy.com/"
        },
        {
          "text": "Shout Your Abortion",
          "url": "https://shoutyourabortion.com/abortion-stories/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "abortion_story_1_title",
          "content": "abortion_story_1_content",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "abortion_story_2_title",
          "content": "abortion_story_2_content",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "abortion_story_3_title",
          "content": "abortion_story_3_content",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "abortion_story_4_title",
          "content": "abortion_story_4_content",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "abortion_story_5_title",
          "content": "abortion_story_5_content",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "abortion_story_6_title",
          "content": "abortion_story_6_content",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "5",
    "timestamp": 1751738728476
  },
  {
    "id": "141",
    "titleKey": "payment_abortion",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/menstruation/resources",
    "params": {
      "headerTitle": "payment_abortion",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "links": [
        {
          "text": "abortion fund",
          "url": "https://abortionfunds.org/"
        },
        {
          "text": "fondos de aborto",
          "url": "https://abortionfunds.org/"
        },
        {
          "text": "abortion fund",
          "url": "https://abortionfunds.org/"
        },
        {
          "text": "fondo para abortos",
          "url": "https://abortionfunds.org/"
        },
        {
          "text": "National Abortion Federation",
          "url": "https://prochoice.org/"
        },
        {
          "text": "National Network of Abortion Funds",
          "url": "https://www.abortionfunds.org/"
        },
        {
          "text": "La Red Nacional de Fondos de Aborto",
          "url": "https://www.abortionfunds.org/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "payment_subheading_1",
          "content": "payment_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "payment_subheading_2",
          "content": "payment_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "payment_subheading_3",
          "content": "payment_content_3",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751738735554
  },
  {
    "id": "142",
    "titleKey": "payment_subheading_1",
    "descriptionKey": "payment_content_1",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=0",
    "params": {
      "headerTitle": "payment_abortion",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "links": [
        {
          "text": "abortion fund",
          "url": "https://abortionfunds.org/"
        },
        {
          "text": "fondos de aborto",
          "url": "https://abortionfunds.org/"
        },
        {
          "text": "abortion fund",
          "url": "https://abortionfunds.org/"
        },
        {
          "text": "fondo para abortos",
          "url": "https://abortionfunds.org/"
        },
        {
          "text": "National Abortion Federation",
          "url": "https://prochoice.org/"
        },
        {
          "text": "National Network of Abortion Funds",
          "url": "https://www.abortionfunds.org/"
        },
        {
          "text": "La Red Nacional de Fondos de Aborto",
          "url": "https://www.abortionfunds.org/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "payment_subheading_1",
          "content": "payment_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "payment_subheading_2",
          "content": "payment_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "payment_subheading_3",
          "content": "payment_content_3",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "0",
    "timestamp": 1751738737156
  },
  {
    "id": "143",
    "titleKey": "payment_subheading_2",
    "descriptionKey": "payment_content_2",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=1",
    "params": {
      "headerTitle": "payment_abortion",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "links": [
        {
          "text": "abortion fund",
          "url": "https://abortionfunds.org/"
        },
        {
          "text": "fondos de aborto",
          "url": "https://abortionfunds.org/"
        },
        {
          "text": "abortion fund",
          "url": "https://abortionfunds.org/"
        },
        {
          "text": "fondo para abortos",
          "url": "https://abortionfunds.org/"
        },
        {
          "text": "National Abortion Federation",
          "url": "https://prochoice.org/"
        },
        {
          "text": "National Network of Abortion Funds",
          "url": "https://www.abortionfunds.org/"
        },
        {
          "text": "La Red Nacional de Fondos de Aborto",
          "url": "https://www.abortionfunds.org/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "payment_subheading_1",
          "content": "payment_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "payment_subheading_2",
          "content": "payment_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "payment_subheading_3",
          "content": "payment_content_3",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "1",
    "timestamp": 1751738742475
  },
  {
    "id": "144",
    "titleKey": "payment_subheading_3",
    "descriptionKey": "payment_content_3",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=2",
    "params": {
      "headerTitle": "payment_abortion",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "links": [
        {
          "text": "abortion fund",
          "url": "https://abortionfunds.org/"
        },
        {
          "text": "fondos de aborto",
          "url": "https://abortionfunds.org/"
        },
        {
          "text": "abortion fund",
          "url": "https://abortionfunds.org/"
        },
        {
          "text": "fondo para abortos",
          "url": "https://abortionfunds.org/"
        },
        {
          "text": "National Abortion Federation",
          "url": "https://prochoice.org/"
        },
        {
          "text": "National Network of Abortion Funds",
          "url": "https://www.abortionfunds.org/"
        },
        {
          "text": "La Red Nacional de Fondos de Aborto",
          "url": "https://www.abortionfunds.org/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "payment_subheading_1",
          "content": "payment_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "payment_subheading_2",
          "content": "payment_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "payment_subheading_3",
          "content": "payment_content_3",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "2",
    "timestamp": 1751738745528
  },
  {
    "id": "145",
    "titleKey": "post_abortion_care",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/menstruation/resources",
    "params": {
      "headerTitle": "post_abortion_care",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "links": [
        {
          "text": "línea directa de abortos espontáneos",
          "url": "https://mahotline.org/"
        },
        {
          "text": "Miscarriage and Abortion hotline",
          "url": "https://mahotline.org/"
        },
        {
          "text": "línea directa de Repro Legal",
          "url": "https://www.reprolegalhelpline.org/sma-contact-the-helpline/"
        },
        {
          "text": "Repro Legal Helpline",
          "url": "https://www.reprolegalhelpline.org/sma-contact-the-helpline/"
        },
        {
          "text": "Leer historias",
          "url": "https://wetestify.org/"
        },
        {
          "text": "Reading stories",
          "url": "https://wetestify.org/"
        },
        {
          "text": "National Abortion Federation",
          "url": "https://prochoice.org/"
        },
        {
          "text": "All-Options",
          "url": "https://www.all-options.org/"
        },
        {
          "text": "We Testify",
          "url": "https://wetestify.org/"
        },
        {
          "text": "1 in 3 campaign",
          "url": "http://www.1in3campaign.org/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "post_abortion_subheading_1",
          "content": "post_abortion_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "post_abortion_subheading_2",
          "content": "post_abortion_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "post_abortion_subheading_3",
          "content": "post_abortion_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "post_abortion_subheading_4",
          "content": "post_abortion_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "post_abortion_subheading_5",
          "content": "post_abortion_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "post_abortion_subheading_6",
          "content": "post_abortion_content_6",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751738750404
  },
  {
    "id": "146",
    "titleKey": "post_abortion_subheading_1",
    "descriptionKey": "post_abortion_content_1",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=0",
    "params": {
      "headerTitle": "post_abortion_care",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "links": [
        {
          "text": "línea directa de abortos espontáneos",
          "url": "https://mahotline.org/"
        },
        {
          "text": "Miscarriage and Abortion hotline",
          "url": "https://mahotline.org/"
        },
        {
          "text": "línea directa de Repro Legal",
          "url": "https://www.reprolegalhelpline.org/sma-contact-the-helpline/"
        },
        {
          "text": "Repro Legal Helpline",
          "url": "https://www.reprolegalhelpline.org/sma-contact-the-helpline/"
        },
        {
          "text": "Leer historias",
          "url": "https://wetestify.org/"
        },
        {
          "text": "Reading stories",
          "url": "https://wetestify.org/"
        },
        {
          "text": "National Abortion Federation",
          "url": "https://prochoice.org/"
        },
        {
          "text": "All-Options",
          "url": "https://www.all-options.org/"
        },
        {
          "text": "We Testify",
          "url": "https://wetestify.org/"
        },
        {
          "text": "1 in 3 campaign",
          "url": "http://www.1in3campaign.org/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "post_abortion_subheading_1",
          "content": "post_abortion_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "post_abortion_subheading_2",
          "content": "post_abortion_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "post_abortion_subheading_3",
          "content": "post_abortion_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "post_abortion_subheading_4",
          "content": "post_abortion_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "post_abortion_subheading_5",
          "content": "post_abortion_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "post_abortion_subheading_6",
          "content": "post_abortion_content_6",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "0",
    "timestamp": 1751738752082
  },
  {
    "id": "147",
    "titleKey": "post_abortion_subheading_2",
    "descriptionKey": "post_abortion_content_2",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=1",
    "params": {
      "headerTitle": "post_abortion_care",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "links": [
        {
          "text": "línea directa de abortos espontáneos",
          "url": "https://mahotline.org/"
        },
        {
          "text": "Miscarriage and Abortion hotline",
          "url": "https://mahotline.org/"
        },
        {
          "text": "línea directa de Repro Legal",
          "url": "https://www.reprolegalhelpline.org/sma-contact-the-helpline/"
        },
        {
          "text": "Repro Legal Helpline",
          "url": "https://www.reprolegalhelpline.org/sma-contact-the-helpline/"
        },
        {
          "text": "Leer historias",
          "url": "https://wetestify.org/"
        },
        {
          "text": "Reading stories",
          "url": "https://wetestify.org/"
        },
        {
          "text": "National Abortion Federation",
          "url": "https://prochoice.org/"
        },
        {
          "text": "All-Options",
          "url": "https://www.all-options.org/"
        },
        {
          "text": "We Testify",
          "url": "https://wetestify.org/"
        },
        {
          "text": "1 in 3 campaign",
          "url": "http://www.1in3campaign.org/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "post_abortion_subheading_1",
          "content": "post_abortion_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "post_abortion_subheading_2",
          "content": "post_abortion_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "post_abortion_subheading_3",
          "content": "post_abortion_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "post_abortion_subheading_4",
          "content": "post_abortion_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "post_abortion_subheading_5",
          "content": "post_abortion_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "post_abortion_subheading_6",
          "content": "post_abortion_content_6",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "1",
    "timestamp": 1751738757645
  },
  {
    "id": "148",
    "titleKey": "post_abortion_subheading_3",
    "descriptionKey": "post_abortion_content_3",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=2",
    "params": {
      "headerTitle": "post_abortion_care",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "links": [
        {
          "text": "línea directa de abortos espontáneos",
          "url": "https://mahotline.org/"
        },
        {
          "text": "Miscarriage and Abortion hotline",
          "url": "https://mahotline.org/"
        },
        {
          "text": "línea directa de Repro Legal",
          "url": "https://www.reprolegalhelpline.org/sma-contact-the-helpline/"
        },
        {
          "text": "Repro Legal Helpline",
          "url": "https://www.reprolegalhelpline.org/sma-contact-the-helpline/"
        },
        {
          "text": "Leer historias",
          "url": "https://wetestify.org/"
        },
        {
          "text": "Reading stories",
          "url": "https://wetestify.org/"
        },
        {
          "text": "National Abortion Federation",
          "url": "https://prochoice.org/"
        },
        {
          "text": "All-Options",
          "url": "https://www.all-options.org/"
        },
        {
          "text": "We Testify",
          "url": "https://wetestify.org/"
        },
        {
          "text": "1 in 3 campaign",
          "url": "http://www.1in3campaign.org/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "post_abortion_subheading_1",
          "content": "post_abortion_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "post_abortion_subheading_2",
          "content": "post_abortion_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "post_abortion_subheading_3",
          "content": "post_abortion_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "post_abortion_subheading_4",
          "content": "post_abortion_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "post_abortion_subheading_5",
          "content": "post_abortion_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "post_abortion_subheading_6",
          "content": "post_abortion_content_6",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "2",
    "timestamp": 1751738762364
  },
  {
    "id": "149",
    "titleKey": "post_abortion_subheading_4",
    "descriptionKey": "post_abortion_content_4",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=3",
    "params": {
      "headerTitle": "post_abortion_care",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "links": [
        {
          "text": "línea directa de abortos espontáneos",
          "url": "https://mahotline.org/"
        },
        {
          "text": "Miscarriage and Abortion hotline",
          "url": "https://mahotline.org/"
        },
        {
          "text": "línea directa de Repro Legal",
          "url": "https://www.reprolegalhelpline.org/sma-contact-the-helpline/"
        },
        {
          "text": "Repro Legal Helpline",
          "url": "https://www.reprolegalhelpline.org/sma-contact-the-helpline/"
        },
        {
          "text": "Leer historias",
          "url": "https://wetestify.org/"
        },
        {
          "text": "Reading stories",
          "url": "https://wetestify.org/"
        },
        {
          "text": "National Abortion Federation",
          "url": "https://prochoice.org/"
        },
        {
          "text": "All-Options",
          "url": "https://www.all-options.org/"
        },
        {
          "text": "We Testify",
          "url": "https://wetestify.org/"
        },
        {
          "text": "1 in 3 campaign",
          "url": "http://www.1in3campaign.org/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "post_abortion_subheading_1",
          "content": "post_abortion_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "post_abortion_subheading_2",
          "content": "post_abortion_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "post_abortion_subheading_3",
          "content": "post_abortion_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "post_abortion_subheading_4",
          "content": "post_abortion_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "post_abortion_subheading_5",
          "content": "post_abortion_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "post_abortion_subheading_6",
          "content": "post_abortion_content_6",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "3",
    "timestamp": 1751738767524
  },
  {
    "id": "150",
    "titleKey": "post_abortion_subheading_5",
    "descriptionKey": "post_abortion_content_5",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=4",
    "params": {
      "headerTitle": "post_abortion_care",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "links": [
        {
          "text": "línea directa de abortos espontáneos",
          "url": "https://mahotline.org/"
        },
        {
          "text": "Miscarriage and Abortion hotline",
          "url": "https://mahotline.org/"
        },
        {
          "text": "línea directa de Repro Legal",
          "url": "https://www.reprolegalhelpline.org/sma-contact-the-helpline/"
        },
        {
          "text": "Repro Legal Helpline",
          "url": "https://www.reprolegalhelpline.org/sma-contact-the-helpline/"
        },
        {
          "text": "Leer historias",
          "url": "https://wetestify.org/"
        },
        {
          "text": "Reading stories",
          "url": "https://wetestify.org/"
        },
        {
          "text": "National Abortion Federation",
          "url": "https://prochoice.org/"
        },
        {
          "text": "All-Options",
          "url": "https://www.all-options.org/"
        },
        {
          "text": "We Testify",
          "url": "https://wetestify.org/"
        },
        {
          "text": "1 in 3 campaign",
          "url": "http://www.1in3campaign.org/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "post_abortion_subheading_1",
          "content": "post_abortion_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "post_abortion_subheading_2",
          "content": "post_abortion_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "post_abortion_subheading_3",
          "content": "post_abortion_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "post_abortion_subheading_4",
          "content": "post_abortion_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "post_abortion_subheading_5",
          "content": "post_abortion_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "post_abortion_subheading_6",
          "content": "post_abortion_content_6",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "4",
    "timestamp": 1751738772096
  },
  {
    "id": "151",
    "titleKey": "post_abortion_subheading_6",
    "descriptionKey": "post_abortion_content_6",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=5",
    "params": {
      "headerTitle": "post_abortion_care",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "links": [
        {
          "text": "línea directa de abortos espontáneos",
          "url": "https://mahotline.org/"
        },
        {
          "text": "Miscarriage and Abortion hotline",
          "url": "https://mahotline.org/"
        },
        {
          "text": "línea directa de Repro Legal",
          "url": "https://www.reprolegalhelpline.org/sma-contact-the-helpline/"
        },
        {
          "text": "Repro Legal Helpline",
          "url": "https://www.reprolegalhelpline.org/sma-contact-the-helpline/"
        },
        {
          "text": "Leer historias",
          "url": "https://wetestify.org/"
        },
        {
          "text": "Reading stories",
          "url": "https://wetestify.org/"
        },
        {
          "text": "National Abortion Federation",
          "url": "https://prochoice.org/"
        },
        {
          "text": "All-Options",
          "url": "https://www.all-options.org/"
        },
        {
          "text": "We Testify",
          "url": "https://wetestify.org/"
        },
        {
          "text": "1 in 3 campaign",
          "url": "http://www.1in3campaign.org/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "post_abortion_subheading_1",
          "content": "post_abortion_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "post_abortion_subheading_2",
          "content": "post_abortion_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "post_abortion_subheading_3",
          "content": "post_abortion_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "post_abortion_subheading_4",
          "content": "post_abortion_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "post_abortion_subheading_5",
          "content": "post_abortion_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "post_abortion_subheading_6",
          "content": "post_abortion_content_6",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "5",
    "timestamp": 1751738775320
  },
  {
    "id": "152",
    "titleKey": "abortion_laws",
    "descriptionKey": "abortion_laws_content",
    "route": "/(tabs)/info/[categories]/menstruation/resources",
    "params": {
      "headerTitle": "abortion_laws",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "abortion_laws_content",
      "source": "If/When/How",
      "links": [
        {
          "text": "Center for Reproductive Rights",
          "url": "https://reproductiverights.org/maps/abortion-laws-by-state/"
        },
        {
          "text": "Pregnancy Justice",
          "url": "https://www.nationaladvocatesforpregnantwomen.org/"
        },
        {
          "text": "Repro Legal Hotline",
          "url": "https://www.reprolegalhelpline.org/"
        },
        {
          "text": "línea directa de Repro Legal",
          "url": "https://www.reprolegalhelpline.org/"
        },
        {
          "text": "Repro Legal Defense Fund",
          "url": "https://reprolegaldefensefund.org/"
        },
        {
          "text": "Repro Legal Helpline",
          "url": "https://www.reprolegalhelpline.org/"
        },
        {
          "text": "parental involvement laws",
          "url": "https://www.reprolegalhelpline.org/abortion-laws-by-state/"
        },
        {
          "text": "leyes de intervención de los padres",
          "url": "https://www.reprolegalhelpline.org/abortion-laws-by-state/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "counseling requirements_dropdown",
          "content": "counseling requirements_copy",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "judicial bypass_dropdown",
          "content": "judicial bypass_copy",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "legal risk_dropdown",
          "content": "Legal risk_copy",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "Parental involvement laws_dropdown",
          "content": "Parental involvement laws_copy",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "waiting periods_dropdown",
          "content": "waiting periods_copy",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "shield laws_dropdown",
          "content": "shield laws_copy",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751738786702
  },
  {
    "id": "153",
    "titleKey": "counseling requirements_dropdown",
    "descriptionKey": "counseling requirements_copy",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=0",
    "params": {
      "headerTitle": "abortion_laws",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "abortion_laws_content",
      "source": "If/When/How",
      "links": [
        {
          "text": "Center for Reproductive Rights",
          "url": "https://reproductiverights.org/maps/abortion-laws-by-state/"
        },
        {
          "text": "Pregnancy Justice",
          "url": "https://www.nationaladvocatesforpregnantwomen.org/"
        },
        {
          "text": "Repro Legal Hotline",
          "url": "https://www.reprolegalhelpline.org/"
        },
        {
          "text": "línea directa de Repro Legal",
          "url": "https://www.reprolegalhelpline.org/"
        },
        {
          "text": "Repro Legal Defense Fund",
          "url": "https://reprolegaldefensefund.org/"
        },
        {
          "text": "Repro Legal Helpline",
          "url": "https://www.reprolegalhelpline.org/"
        },
        {
          "text": "parental involvement laws",
          "url": "https://www.reprolegalhelpline.org/abortion-laws-by-state/"
        },
        {
          "text": "leyes de intervención de los padres",
          "url": "https://www.reprolegalhelpline.org/abortion-laws-by-state/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "counseling requirements_dropdown",
          "content": "counseling requirements_copy",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "judicial bypass_dropdown",
          "content": "judicial bypass_copy",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "legal risk_dropdown",
          "content": "Legal risk_copy",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "Parental involvement laws_dropdown",
          "content": "Parental involvement laws_copy",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "waiting periods_dropdown",
          "content": "waiting periods_copy",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "shield laws_dropdown",
          "content": "shield laws_copy",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "0",
    "timestamp": 1751738790725
  },
  {
    "id": "154",
    "titleKey": "judicial bypass_dropdown",
    "descriptionKey": "judicial bypass_copy",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=1",
    "params": {
      "headerTitle": "abortion_laws",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "abortion_laws_content",
      "source": "If/When/How",
      "links": [
        {
          "text": "Center for Reproductive Rights",
          "url": "https://reproductiverights.org/maps/abortion-laws-by-state/"
        },
        {
          "text": "Pregnancy Justice",
          "url": "https://www.nationaladvocatesforpregnantwomen.org/"
        },
        {
          "text": "Repro Legal Hotline",
          "url": "https://www.reprolegalhelpline.org/"
        },
        {
          "text": "línea directa de Repro Legal",
          "url": "https://www.reprolegalhelpline.org/"
        },
        {
          "text": "Repro Legal Defense Fund",
          "url": "https://reprolegaldefensefund.org/"
        },
        {
          "text": "Repro Legal Helpline",
          "url": "https://www.reprolegalhelpline.org/"
        },
        {
          "text": "parental involvement laws",
          "url": "https://www.reprolegalhelpline.org/abortion-laws-by-state/"
        },
        {
          "text": "leyes de intervención de los padres",
          "url": "https://www.reprolegalhelpline.org/abortion-laws-by-state/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "counseling requirements_dropdown",
          "content": "counseling requirements_copy",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "judicial bypass_dropdown",
          "content": "judicial bypass_copy",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "legal risk_dropdown",
          "content": "Legal risk_copy",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "Parental involvement laws_dropdown",
          "content": "Parental involvement laws_copy",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "waiting periods_dropdown",
          "content": "waiting periods_copy",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "shield laws_dropdown",
          "content": "shield laws_copy",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "1",
    "timestamp": 1751738792633
  },
  {
    "id": "155",
    "titleKey": "legal risk_dropdown",
    "descriptionKey": "Legal risk_copy",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=2",
    "params": {
      "headerTitle": "abortion_laws",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "abortion_laws_content",
      "source": "If/When/How",
      "links": [
        {
          "text": "Center for Reproductive Rights",
          "url": "https://reproductiverights.org/maps/abortion-laws-by-state/"
        },
        {
          "text": "Pregnancy Justice",
          "url": "https://www.nationaladvocatesforpregnantwomen.org/"
        },
        {
          "text": "Repro Legal Hotline",
          "url": "https://www.reprolegalhelpline.org/"
        },
        {
          "text": "línea directa de Repro Legal",
          "url": "https://www.reprolegalhelpline.org/"
        },
        {
          "text": "Repro Legal Defense Fund",
          "url": "https://reprolegaldefensefund.org/"
        },
        {
          "text": "Repro Legal Helpline",
          "url": "https://www.reprolegalhelpline.org/"
        },
        {
          "text": "parental involvement laws",
          "url": "https://www.reprolegalhelpline.org/abortion-laws-by-state/"
        },
        {
          "text": "leyes de intervención de los padres",
          "url": "https://www.reprolegalhelpline.org/abortion-laws-by-state/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "counseling requirements_dropdown",
          "content": "counseling requirements_copy",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "judicial bypass_dropdown",
          "content": "judicial bypass_copy",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "legal risk_dropdown",
          "content": "Legal risk_copy",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "Parental involvement laws_dropdown",
          "content": "Parental involvement laws_copy",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "waiting periods_dropdown",
          "content": "waiting periods_copy",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "shield laws_dropdown",
          "content": "shield laws_copy",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "2",
    "timestamp": 1751738795623
  },
  {
    "id": "156",
    "titleKey": "Parental involvement laws_dropdown",
    "descriptionKey": "Parental involvement laws_copy",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=3",
    "params": {
      "headerTitle": "abortion_laws",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "abortion_laws_content",
      "source": "If/When/How",
      "links": [
        {
          "text": "Center for Reproductive Rights",
          "url": "https://reproductiverights.org/maps/abortion-laws-by-state/"
        },
        {
          "text": "Pregnancy Justice",
          "url": "https://www.nationaladvocatesforpregnantwomen.org/"
        },
        {
          "text": "Repro Legal Hotline",
          "url": "https://www.reprolegalhelpline.org/"
        },
        {
          "text": "línea directa de Repro Legal",
          "url": "https://www.reprolegalhelpline.org/"
        },
        {
          "text": "Repro Legal Defense Fund",
          "url": "https://reprolegaldefensefund.org/"
        },
        {
          "text": "Repro Legal Helpline",
          "url": "https://www.reprolegalhelpline.org/"
        },
        {
          "text": "parental involvement laws",
          "url": "https://www.reprolegalhelpline.org/abortion-laws-by-state/"
        },
        {
          "text": "leyes de intervención de los padres",
          "url": "https://www.reprolegalhelpline.org/abortion-laws-by-state/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "counseling requirements_dropdown",
          "content": "counseling requirements_copy",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "judicial bypass_dropdown",
          "content": "judicial bypass_copy",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "legal risk_dropdown",
          "content": "Legal risk_copy",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "Parental involvement laws_dropdown",
          "content": "Parental involvement laws_copy",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "waiting periods_dropdown",
          "content": "waiting periods_copy",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "shield laws_dropdown",
          "content": "shield laws_copy",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "3",
    "timestamp": 1751738797397
  },
  {
    "id": "157",
    "titleKey": "waiting periods_dropdown",
    "descriptionKey": "waiting periods_copy",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=4",
    "params": {
      "headerTitle": "abortion_laws",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "abortion_laws_content",
      "source": "If/When/How",
      "links": [
        {
          "text": "Center for Reproductive Rights",
          "url": "https://reproductiverights.org/maps/abortion-laws-by-state/"
        },
        {
          "text": "Pregnancy Justice",
          "url": "https://www.nationaladvocatesforpregnantwomen.org/"
        },
        {
          "text": "Repro Legal Hotline",
          "url": "https://www.reprolegalhelpline.org/"
        },
        {
          "text": "línea directa de Repro Legal",
          "url": "https://www.reprolegalhelpline.org/"
        },
        {
          "text": "Repro Legal Defense Fund",
          "url": "https://reprolegaldefensefund.org/"
        },
        {
          "text": "Repro Legal Helpline",
          "url": "https://www.reprolegalhelpline.org/"
        },
        {
          "text": "parental involvement laws",
          "url": "https://www.reprolegalhelpline.org/abortion-laws-by-state/"
        },
        {
          "text": "leyes de intervención de los padres",
          "url": "https://www.reprolegalhelpline.org/abortion-laws-by-state/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "counseling requirements_dropdown",
          "content": "counseling requirements_copy",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "judicial bypass_dropdown",
          "content": "judicial bypass_copy",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "legal risk_dropdown",
          "content": "Legal risk_copy",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "Parental involvement laws_dropdown",
          "content": "Parental involvement laws_copy",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "waiting periods_dropdown",
          "content": "waiting periods_copy",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "shield laws_dropdown",
          "content": "shield laws_copy",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "4",
    "timestamp": 1751738799413
  },
  {
    "id": "158",
    "titleKey": "shield laws_dropdown",
    "descriptionKey": "shield laws_copy",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=5",
    "params": {
      "headerTitle": "abortion_laws",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "abortion_laws_content",
      "source": "If/When/How",
      "links": [
        {
          "text": "Center for Reproductive Rights",
          "url": "https://reproductiverights.org/maps/abortion-laws-by-state/"
        },
        {
          "text": "Pregnancy Justice",
          "url": "https://www.nationaladvocatesforpregnantwomen.org/"
        },
        {
          "text": "Repro Legal Hotline",
          "url": "https://www.reprolegalhelpline.org/"
        },
        {
          "text": "línea directa de Repro Legal",
          "url": "https://www.reprolegalhelpline.org/"
        },
        {
          "text": "Repro Legal Defense Fund",
          "url": "https://reprolegaldefensefund.org/"
        },
        {
          "text": "Repro Legal Helpline",
          "url": "https://www.reprolegalhelpline.org/"
        },
        {
          "text": "parental involvement laws",
          "url": "https://www.reprolegalhelpline.org/abortion-laws-by-state/"
        },
        {
          "text": "leyes de intervención de los padres",
          "url": "https://www.reprolegalhelpline.org/abortion-laws-by-state/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "counseling requirements_dropdown",
          "content": "counseling requirements_copy",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "judicial bypass_dropdown",
          "content": "judicial bypass_copy",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "legal risk_dropdown",
          "content": "Legal risk_copy",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "Parental involvement laws_dropdown",
          "content": "Parental involvement laws_copy",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "waiting periods_dropdown",
          "content": "waiting periods_copy",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "shield laws_dropdown",
          "content": "shield laws_copy",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "5",
    "timestamp": 1751738802585
  },
  {
    "id": "159",
    "titleKey": "resources_title",
    "descriptionKey": "resources_description",
    "route": "/(tabs)/info/[categories]/menstruation/resources",
    "params": {
      "headerTitle": "resources_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "resources_description",
      "links": [
        {
          "text": "I Need an A",
          "url": "https://www.ineedana.org/"
        },
        {
          "text": "I Need an A",
          "url": "https://www.ineedana.org/"
        },
        {
          "text": "SASS",
          "url": "https://abortionpillinfo.org/"
        },
        {
          "text": "How to Use the Abortion Pill",
          "url": "https://abortionpillinfo.org/"
        },
        {
          "text": "Women Help Women",
          "url": "https://www.womenhelp.org/"
        },
        {
          "text": "Women on Web",
          "url": "https://www.womenonwaves.org/"
        },
        {
          "text": "Aid Access",
          "url": "https://www.aidaccess.org/"
        },
        {
          "text": "Repro Legal Helpline",
          "url": "https://www.reprolegalhelpline.org/"
        },
        {
          "text": "Miscarriage and Abortion Hotline",
          "url": "https://mahotline.org/"
        },
        {
          "text": "World Health Organization",
          "url": "https://www.who.int/"
        },
        {
          "text": "Reddit's abortion forum",
          "url": "https://www.reddit.com/r/Abortion/"
        },
        {
          "text": "Online Abortion Resource Support",
          "url": "https://www.abortionsquad.org/"
        },
        {
          "text": "Abortion on Demand",
          "url": "https://www.abortionondemand.org/"
        },
        {
          "text": "Abortion Care Network",
          "url": "https://www.abortioncarenetwork.org/"
        },
        {
          "text": "National Abortion Federation",
          "url": "https://www.prochoice.org/"
        },
        {
          "text": "National Network of Abortion Funds",
          "url": "https://www.abortionfunds.org/"
        },
        {
          "text": "Planned Parenthood",
          "url": "https://www.plannedparenthood.org/"
        },
        {
          "text": "Nurses for Sexual and Reproductive Health",
          "url": "https://www.nsrh.org/"
        },
        {
          "text": "Physicians for Reproductive Health",
          "url": "https://www.prh.org/"
        },
        {
          "text": "Reproductive Health Access Project",
          "url": "https://www.reproductiveaccess.org/"
        },
        {
          "text": "AVOW Texas",
          "url": "https://www.avowtexas.org/"
        },
        {
          "text": "Black Women for Wellness",
          "url": "https://www.bwwla.org/"
        },
        {
          "text": "Black Women's Health Imperative",
          "url": "https://www.bwhi.org/"
        },
        {
          "text": "Bold Futures",
          "url": "https://www.boldfutures.org/"
        },
        {
          "text": "California Latinas for Reproductive Justice",
          "url": "https://www.californialatinas.org/"
        },
        {
          "text": "Colorado Organization for Latina Opportunity and Reproductive Rights",
          "url": "https://www.coloradolatina.org/"
        },
        {
          "text": "Forward Together",
          "url": "https://www.forwardtogether.org/"
        },
        {
          "text": "Holler Health Justice",
          "url": "https://www.hollerhealthjustice.org/"
        },
        {
          "text": "Illinois Caucus for Adolescent Health (ICAH)",
          "url": "https://www.ICAH.org/"
        },
        {
          "text": "Indigenous Women Rising",
          "url": "https://www.iwrising.org/"
        },
        {
          "text": "In Our Own Voice: National Black Women's Reproductive Justice Agenda",
          "url": "https://www.blackrj.org/"
        },
        {
          "text": "National Asian Pacific American Women's Forum",
          "url": "https://www.nawapawf.org/"
        },
        {
          "text": "National Latina Institute for Reproductive Health",
          "url": "https://www.latinainstitute.org/"
        },
        {
          "text": "New Voices for Reproductive Justice",
          "url": "https://www.newvoicesrj.org/"
        },
        {
          "text": "Our Justice",
          "url": "https://www.ourjustice.net/"
        },
        {
          "text": "ReproAction",
          "url": "https://www.reproaction.org/"
        },
        {
          "text": "Shero Mississippi",
          "url": "https://www.sheroms.org/"
        },
        {
          "text": "SisterLove",
          "url": "https://www.sisterlove.org/"
        },
        {
          "text": "Sister Reach",
          "url": "https://www.sisterreach-tn.org/"
        },
        {
          "text": "SisterSong: Women of Color Reproductive Justice Collective",
          "url": "https://www.sistersong.net/"
        },
        {
          "text": "SPARK: Reproductive Justice NOW",
          "url": "https://www.sparkrj.org/"
        },
        {
          "text": "We Testify",
          "url": "https://www.wetestify.org/"
        },
        {
          "text": "ACLU",
          "url": "https://www.aclu.org/"
        },
        {
          "text": "Center for Reproductive Rights",
          "url": "https://www.reproductiverights.org/"
        },
        {
          "text": "If/When/How",
          "url": "https://www.ifwhenhow.org/"
        },
        {
          "text": "Jane's Due Process",
          "url": "https://www.janestdueprocess.org/"
        },
        {
          "text": "Pregnancy Justice",
          "url": "https://www.pregnancyjusticeus.org/"
        },
        {
          "text": "NARAL",
          "url": "https://www.reproductivefreedomforall.org/"
        },
        {
          "text": "Advancing New Standards in Reproductive Health (ANSIRH)",
          "url": "https://www.ansirh.org/"
        },
        {
          "text": "Guttmacher Institute",
          "url": "https://www.guttmacher.org/"
        },
        {
          "text": "Gynuity Health Projects",
          "url": "https://www.gynuity.org/"
        },
        {
          "text": "Ibis Reproductive Health",
          "url": "https://www.ibisreproductivehealth.org/"
        },
        {
          "text": "Ipas",
          "url": "https://www.ipas.org/"
        },
        {
          "text": "All-Options Talkline",
          "url": "https://www.all-options.org/find-support/talkline/"
        },
        {
          "text": "Emotional and Spiritual Resolution After an Abortion",
          "url": "http://pregnancyoptions.info/emotional&spiritual.htm"
        },
        {
          "text": "Healthy Coping After an Abortion",
          "url": "https://allentownwomenscenter.com/wp-content/uploads/2018/02/Healthy-Coping-After-Abortion.pdf"
        },
        {
          "text": "Ending a Wanted Pregnancy",
          "url": "http://endingawantedpregnancy.com/"
        },
        {
          "text": "You Are Not Alone",
          "url": "https://www.catholicsforchoice.org/wp-content/uploads/2015/04/2015_YouAreNotAlone.pdf"
        },
        {
          "text": "this list of post-abortion support referrals",
          "url": "https://static1.squarespace.com/static/599c9a3d6f4ca3531892d817/t/5a22df5a652deacb4188ced5/1512234843738/OurJustice_Post-Abortion+Support+Resources.pdf"
        },
        {
          "text": "lista de referencias de apoyo post-aborto",
          "url": "https://static1.squarespace.com/static/599c9a3d6f4ca3531892d817/t/5a22df5a652deacb4188ced5/1512234843738/OurJustice_Post-Abortion+Support+Resources.pdf"
        },
        {
          "text": "Our Justice",
          "url": "https://www.ourjustice.net/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "resources_subheading_1",
          "content": "resources_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "resources_subheading_2",
          "content": "resources_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "resources_subheading_3",
          "content": "resources_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "resources_subheading_4",
          "content": "resources_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "resources_subheading_5",
          "content": "resources_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "resources_subheading_6",
          "content": "resources_content_6",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751738814704
  },
  {
    "id": "160",
    "titleKey": "resources_subheading_1",
    "descriptionKey": "resources_content_1",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=0",
    "params": {
      "headerTitle": "resources_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "resources_description",
      "links": [
        {
          "text": "I Need an A",
          "url": "https://www.ineedana.org/"
        },
        {
          "text": "I Need an A",
          "url": "https://www.ineedana.org/"
        },
        {
          "text": "SASS",
          "url": "https://abortionpillinfo.org/"
        },
        {
          "text": "How to Use the Abortion Pill",
          "url": "https://abortionpillinfo.org/"
        },
        {
          "text": "Women Help Women",
          "url": "https://www.womenhelp.org/"
        },
        {
          "text": "Women on Web",
          "url": "https://www.womenonwaves.org/"
        },
        {
          "text": "Aid Access",
          "url": "https://www.aidaccess.org/"
        },
        {
          "text": "Repro Legal Helpline",
          "url": "https://www.reprolegalhelpline.org/"
        },
        {
          "text": "Miscarriage and Abortion Hotline",
          "url": "https://mahotline.org/"
        },
        {
          "text": "World Health Organization",
          "url": "https://www.who.int/"
        },
        {
          "text": "Reddit's abortion forum",
          "url": "https://www.reddit.com/r/Abortion/"
        },
        {
          "text": "Online Abortion Resource Support",
          "url": "https://www.abortionsquad.org/"
        },
        {
          "text": "Abortion on Demand",
          "url": "https://www.abortionondemand.org/"
        },
        {
          "text": "Abortion Care Network",
          "url": "https://www.abortioncarenetwork.org/"
        },
        {
          "text": "National Abortion Federation",
          "url": "https://www.prochoice.org/"
        },
        {
          "text": "National Network of Abortion Funds",
          "url": "https://www.abortionfunds.org/"
        },
        {
          "text": "Planned Parenthood",
          "url": "https://www.plannedparenthood.org/"
        },
        {
          "text": "Nurses for Sexual and Reproductive Health",
          "url": "https://www.nsrh.org/"
        },
        {
          "text": "Physicians for Reproductive Health",
          "url": "https://www.prh.org/"
        },
        {
          "text": "Reproductive Health Access Project",
          "url": "https://www.reproductiveaccess.org/"
        },
        {
          "text": "AVOW Texas",
          "url": "https://www.avowtexas.org/"
        },
        {
          "text": "Black Women for Wellness",
          "url": "https://www.bwwla.org/"
        },
        {
          "text": "Black Women's Health Imperative",
          "url": "https://www.bwhi.org/"
        },
        {
          "text": "Bold Futures",
          "url": "https://www.boldfutures.org/"
        },
        {
          "text": "California Latinas for Reproductive Justice",
          "url": "https://www.californialatinas.org/"
        },
        {
          "text": "Colorado Organization for Latina Opportunity and Reproductive Rights",
          "url": "https://www.coloradolatina.org/"
        },
        {
          "text": "Forward Together",
          "url": "https://www.forwardtogether.org/"
        },
        {
          "text": "Holler Health Justice",
          "url": "https://www.hollerhealthjustice.org/"
        },
        {
          "text": "Illinois Caucus for Adolescent Health (ICAH)",
          "url": "https://www.ICAH.org/"
        },
        {
          "text": "Indigenous Women Rising",
          "url": "https://www.iwrising.org/"
        },
        {
          "text": "In Our Own Voice: National Black Women's Reproductive Justice Agenda",
          "url": "https://www.blackrj.org/"
        },
        {
          "text": "National Asian Pacific American Women's Forum",
          "url": "https://www.nawapawf.org/"
        },
        {
          "text": "National Latina Institute for Reproductive Health",
          "url": "https://www.latinainstitute.org/"
        },
        {
          "text": "New Voices for Reproductive Justice",
          "url": "https://www.newvoicesrj.org/"
        },
        {
          "text": "Our Justice",
          "url": "https://www.ourjustice.net/"
        },
        {
          "text": "ReproAction",
          "url": "https://www.reproaction.org/"
        },
        {
          "text": "Shero Mississippi",
          "url": "https://www.sheroms.org/"
        },
        {
          "text": "SisterLove",
          "url": "https://www.sisterlove.org/"
        },
        {
          "text": "Sister Reach",
          "url": "https://www.sisterreach-tn.org/"
        },
        {
          "text": "SisterSong: Women of Color Reproductive Justice Collective",
          "url": "https://www.sistersong.net/"
        },
        {
          "text": "SPARK: Reproductive Justice NOW",
          "url": "https://www.sparkrj.org/"
        },
        {
          "text": "We Testify",
          "url": "https://www.wetestify.org/"
        },
        {
          "text": "ACLU",
          "url": "https://www.aclu.org/"
        },
        {
          "text": "Center for Reproductive Rights",
          "url": "https://www.reproductiverights.org/"
        },
        {
          "text": "If/When/How",
          "url": "https://www.ifwhenhow.org/"
        },
        {
          "text": "Jane's Due Process",
          "url": "https://www.janestdueprocess.org/"
        },
        {
          "text": "Pregnancy Justice",
          "url": "https://www.pregnancyjusticeus.org/"
        },
        {
          "text": "NARAL",
          "url": "https://www.reproductivefreedomforall.org/"
        },
        {
          "text": "Advancing New Standards in Reproductive Health (ANSIRH)",
          "url": "https://www.ansirh.org/"
        },
        {
          "text": "Guttmacher Institute",
          "url": "https://www.guttmacher.org/"
        },
        {
          "text": "Gynuity Health Projects",
          "url": "https://www.gynuity.org/"
        },
        {
          "text": "Ibis Reproductive Health",
          "url": "https://www.ibisreproductivehealth.org/"
        },
        {
          "text": "Ipas",
          "url": "https://www.ipas.org/"
        },
        {
          "text": "All-Options Talkline",
          "url": "https://www.all-options.org/find-support/talkline/"
        },
        {
          "text": "Emotional and Spiritual Resolution After an Abortion",
          "url": "http://pregnancyoptions.info/emotional&spiritual.htm"
        },
        {
          "text": "Healthy Coping After an Abortion",
          "url": "https://allentownwomenscenter.com/wp-content/uploads/2018/02/Healthy-Coping-After-Abortion.pdf"
        },
        {
          "text": "Ending a Wanted Pregnancy",
          "url": "http://endingawantedpregnancy.com/"
        },
        {
          "text": "You Are Not Alone",
          "url": "https://www.catholicsforchoice.org/wp-content/uploads/2015/04/2015_YouAreNotAlone.pdf"
        },
        {
          "text": "this list of post-abortion support referrals",
          "url": "https://static1.squarespace.com/static/599c9a3d6f4ca3531892d817/t/5a22df5a652deacb4188ced5/1512234843738/OurJustice_Post-Abortion+Support+Resources.pdf"
        },
        {
          "text": "lista de referencias de apoyo post-aborto",
          "url": "https://static1.squarespace.com/static/599c9a3d6f4ca3531892d817/t/5a22df5a652deacb4188ced5/1512234843738/OurJustice_Post-Abortion+Support+Resources.pdf"
        },
        {
          "text": "Our Justice",
          "url": "https://www.ourjustice.net/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "resources_subheading_1",
          "content": "resources_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "resources_subheading_2",
          "content": "resources_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "resources_subheading_3",
          "content": "resources_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "resources_subheading_4",
          "content": "resources_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "resources_subheading_5",
          "content": "resources_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "resources_subheading_6",
          "content": "resources_content_6",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "0",
    "timestamp": 1751738816784
  },
  {
    "id": "161",
    "titleKey": "resources_subheading_2",
    "descriptionKey": "resources_content_2",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=1",
    "params": {
      "headerTitle": "resources_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "resources_description",
      "links": [
        {
          "text": "I Need an A",
          "url": "https://www.ineedana.org/"
        },
        {
          "text": "I Need an A",
          "url": "https://www.ineedana.org/"
        },
        {
          "text": "SASS",
          "url": "https://abortionpillinfo.org/"
        },
        {
          "text": "How to Use the Abortion Pill",
          "url": "https://abortionpillinfo.org/"
        },
        {
          "text": "Women Help Women",
          "url": "https://www.womenhelp.org/"
        },
        {
          "text": "Women on Web",
          "url": "https://www.womenonwaves.org/"
        },
        {
          "text": "Aid Access",
          "url": "https://www.aidaccess.org/"
        },
        {
          "text": "Repro Legal Helpline",
          "url": "https://www.reprolegalhelpline.org/"
        },
        {
          "text": "Miscarriage and Abortion Hotline",
          "url": "https://mahotline.org/"
        },
        {
          "text": "World Health Organization",
          "url": "https://www.who.int/"
        },
        {
          "text": "Reddit's abortion forum",
          "url": "https://www.reddit.com/r/Abortion/"
        },
        {
          "text": "Online Abortion Resource Support",
          "url": "https://www.abortionsquad.org/"
        },
        {
          "text": "Abortion on Demand",
          "url": "https://www.abortionondemand.org/"
        },
        {
          "text": "Abortion Care Network",
          "url": "https://www.abortioncarenetwork.org/"
        },
        {
          "text": "National Abortion Federation",
          "url": "https://www.prochoice.org/"
        },
        {
          "text": "National Network of Abortion Funds",
          "url": "https://www.abortionfunds.org/"
        },
        {
          "text": "Planned Parenthood",
          "url": "https://www.plannedparenthood.org/"
        },
        {
          "text": "Nurses for Sexual and Reproductive Health",
          "url": "https://www.nsrh.org/"
        },
        {
          "text": "Physicians for Reproductive Health",
          "url": "https://www.prh.org/"
        },
        {
          "text": "Reproductive Health Access Project",
          "url": "https://www.reproductiveaccess.org/"
        },
        {
          "text": "AVOW Texas",
          "url": "https://www.avowtexas.org/"
        },
        {
          "text": "Black Women for Wellness",
          "url": "https://www.bwwla.org/"
        },
        {
          "text": "Black Women's Health Imperative",
          "url": "https://www.bwhi.org/"
        },
        {
          "text": "Bold Futures",
          "url": "https://www.boldfutures.org/"
        },
        {
          "text": "California Latinas for Reproductive Justice",
          "url": "https://www.californialatinas.org/"
        },
        {
          "text": "Colorado Organization for Latina Opportunity and Reproductive Rights",
          "url": "https://www.coloradolatina.org/"
        },
        {
          "text": "Forward Together",
          "url": "https://www.forwardtogether.org/"
        },
        {
          "text": "Holler Health Justice",
          "url": "https://www.hollerhealthjustice.org/"
        },
        {
          "text": "Illinois Caucus for Adolescent Health (ICAH)",
          "url": "https://www.ICAH.org/"
        },
        {
          "text": "Indigenous Women Rising",
          "url": "https://www.iwrising.org/"
        },
        {
          "text": "In Our Own Voice: National Black Women's Reproductive Justice Agenda",
          "url": "https://www.blackrj.org/"
        },
        {
          "text": "National Asian Pacific American Women's Forum",
          "url": "https://www.nawapawf.org/"
        },
        {
          "text": "National Latina Institute for Reproductive Health",
          "url": "https://www.latinainstitute.org/"
        },
        {
          "text": "New Voices for Reproductive Justice",
          "url": "https://www.newvoicesrj.org/"
        },
        {
          "text": "Our Justice",
          "url": "https://www.ourjustice.net/"
        },
        {
          "text": "ReproAction",
          "url": "https://www.reproaction.org/"
        },
        {
          "text": "Shero Mississippi",
          "url": "https://www.sheroms.org/"
        },
        {
          "text": "SisterLove",
          "url": "https://www.sisterlove.org/"
        },
        {
          "text": "Sister Reach",
          "url": "https://www.sisterreach-tn.org/"
        },
        {
          "text": "SisterSong: Women of Color Reproductive Justice Collective",
          "url": "https://www.sistersong.net/"
        },
        {
          "text": "SPARK: Reproductive Justice NOW",
          "url": "https://www.sparkrj.org/"
        },
        {
          "text": "We Testify",
          "url": "https://www.wetestify.org/"
        },
        {
          "text": "ACLU",
          "url": "https://www.aclu.org/"
        },
        {
          "text": "Center for Reproductive Rights",
          "url": "https://www.reproductiverights.org/"
        },
        {
          "text": "If/When/How",
          "url": "https://www.ifwhenhow.org/"
        },
        {
          "text": "Jane's Due Process",
          "url": "https://www.janestdueprocess.org/"
        },
        {
          "text": "Pregnancy Justice",
          "url": "https://www.pregnancyjusticeus.org/"
        },
        {
          "text": "NARAL",
          "url": "https://www.reproductivefreedomforall.org/"
        },
        {
          "text": "Advancing New Standards in Reproductive Health (ANSIRH)",
          "url": "https://www.ansirh.org/"
        },
        {
          "text": "Guttmacher Institute",
          "url": "https://www.guttmacher.org/"
        },
        {
          "text": "Gynuity Health Projects",
          "url": "https://www.gynuity.org/"
        },
        {
          "text": "Ibis Reproductive Health",
          "url": "https://www.ibisreproductivehealth.org/"
        },
        {
          "text": "Ipas",
          "url": "https://www.ipas.org/"
        },
        {
          "text": "All-Options Talkline",
          "url": "https://www.all-options.org/find-support/talkline/"
        },
        {
          "text": "Emotional and Spiritual Resolution After an Abortion",
          "url": "http://pregnancyoptions.info/emotional&spiritual.htm"
        },
        {
          "text": "Healthy Coping After an Abortion",
          "url": "https://allentownwomenscenter.com/wp-content/uploads/2018/02/Healthy-Coping-After-Abortion.pdf"
        },
        {
          "text": "Ending a Wanted Pregnancy",
          "url": "http://endingawantedpregnancy.com/"
        },
        {
          "text": "You Are Not Alone",
          "url": "https://www.catholicsforchoice.org/wp-content/uploads/2015/04/2015_YouAreNotAlone.pdf"
        },
        {
          "text": "this list of post-abortion support referrals",
          "url": "https://static1.squarespace.com/static/599c9a3d6f4ca3531892d817/t/5a22df5a652deacb4188ced5/1512234843738/OurJustice_Post-Abortion+Support+Resources.pdf"
        },
        {
          "text": "lista de referencias de apoyo post-aborto",
          "url": "https://static1.squarespace.com/static/599c9a3d6f4ca3531892d817/t/5a22df5a652deacb4188ced5/1512234843738/OurJustice_Post-Abortion+Support+Resources.pdf"
        },
        {
          "text": "Our Justice",
          "url": "https://www.ourjustice.net/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "resources_subheading_1",
          "content": "resources_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "resources_subheading_2",
          "content": "resources_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "resources_subheading_3",
          "content": "resources_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "resources_subheading_4",
          "content": "resources_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "resources_subheading_5",
          "content": "resources_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "resources_subheading_6",
          "content": "resources_content_6",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "1",
    "timestamp": 1751738821536
  },
  {
    "id": "162",
    "titleKey": "resources_subheading_3",
    "descriptionKey": "resources_content_3",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=2",
    "params": {
      "headerTitle": "resources_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "resources_description",
      "links": [
        {
          "text": "I Need an A",
          "url": "https://www.ineedana.org/"
        },
        {
          "text": "I Need an A",
          "url": "https://www.ineedana.org/"
        },
        {
          "text": "SASS",
          "url": "https://abortionpillinfo.org/"
        },
        {
          "text": "How to Use the Abortion Pill",
          "url": "https://abortionpillinfo.org/"
        },
        {
          "text": "Women Help Women",
          "url": "https://www.womenhelp.org/"
        },
        {
          "text": "Women on Web",
          "url": "https://www.womenonwaves.org/"
        },
        {
          "text": "Aid Access",
          "url": "https://www.aidaccess.org/"
        },
        {
          "text": "Repro Legal Helpline",
          "url": "https://www.reprolegalhelpline.org/"
        },
        {
          "text": "Miscarriage and Abortion Hotline",
          "url": "https://mahotline.org/"
        },
        {
          "text": "World Health Organization",
          "url": "https://www.who.int/"
        },
        {
          "text": "Reddit's abortion forum",
          "url": "https://www.reddit.com/r/Abortion/"
        },
        {
          "text": "Online Abortion Resource Support",
          "url": "https://www.abortionsquad.org/"
        },
        {
          "text": "Abortion on Demand",
          "url": "https://www.abortionondemand.org/"
        },
        {
          "text": "Abortion Care Network",
          "url": "https://www.abortioncarenetwork.org/"
        },
        {
          "text": "National Abortion Federation",
          "url": "https://www.prochoice.org/"
        },
        {
          "text": "National Network of Abortion Funds",
          "url": "https://www.abortionfunds.org/"
        },
        {
          "text": "Planned Parenthood",
          "url": "https://www.plannedparenthood.org/"
        },
        {
          "text": "Nurses for Sexual and Reproductive Health",
          "url": "https://www.nsrh.org/"
        },
        {
          "text": "Physicians for Reproductive Health",
          "url": "https://www.prh.org/"
        },
        {
          "text": "Reproductive Health Access Project",
          "url": "https://www.reproductiveaccess.org/"
        },
        {
          "text": "AVOW Texas",
          "url": "https://www.avowtexas.org/"
        },
        {
          "text": "Black Women for Wellness",
          "url": "https://www.bwwla.org/"
        },
        {
          "text": "Black Women's Health Imperative",
          "url": "https://www.bwhi.org/"
        },
        {
          "text": "Bold Futures",
          "url": "https://www.boldfutures.org/"
        },
        {
          "text": "California Latinas for Reproductive Justice",
          "url": "https://www.californialatinas.org/"
        },
        {
          "text": "Colorado Organization for Latina Opportunity and Reproductive Rights",
          "url": "https://www.coloradolatina.org/"
        },
        {
          "text": "Forward Together",
          "url": "https://www.forwardtogether.org/"
        },
        {
          "text": "Holler Health Justice",
          "url": "https://www.hollerhealthjustice.org/"
        },
        {
          "text": "Illinois Caucus for Adolescent Health (ICAH)",
          "url": "https://www.ICAH.org/"
        },
        {
          "text": "Indigenous Women Rising",
          "url": "https://www.iwrising.org/"
        },
        {
          "text": "In Our Own Voice: National Black Women's Reproductive Justice Agenda",
          "url": "https://www.blackrj.org/"
        },
        {
          "text": "National Asian Pacific American Women's Forum",
          "url": "https://www.nawapawf.org/"
        },
        {
          "text": "National Latina Institute for Reproductive Health",
          "url": "https://www.latinainstitute.org/"
        },
        {
          "text": "New Voices for Reproductive Justice",
          "url": "https://www.newvoicesrj.org/"
        },
        {
          "text": "Our Justice",
          "url": "https://www.ourjustice.net/"
        },
        {
          "text": "ReproAction",
          "url": "https://www.reproaction.org/"
        },
        {
          "text": "Shero Mississippi",
          "url": "https://www.sheroms.org/"
        },
        {
          "text": "SisterLove",
          "url": "https://www.sisterlove.org/"
        },
        {
          "text": "Sister Reach",
          "url": "https://www.sisterreach-tn.org/"
        },
        {
          "text": "SisterSong: Women of Color Reproductive Justice Collective",
          "url": "https://www.sistersong.net/"
        },
        {
          "text": "SPARK: Reproductive Justice NOW",
          "url": "https://www.sparkrj.org/"
        },
        {
          "text": "We Testify",
          "url": "https://www.wetestify.org/"
        },
        {
          "text": "ACLU",
          "url": "https://www.aclu.org/"
        },
        {
          "text": "Center for Reproductive Rights",
          "url": "https://www.reproductiverights.org/"
        },
        {
          "text": "If/When/How",
          "url": "https://www.ifwhenhow.org/"
        },
        {
          "text": "Jane's Due Process",
          "url": "https://www.janestdueprocess.org/"
        },
        {
          "text": "Pregnancy Justice",
          "url": "https://www.pregnancyjusticeus.org/"
        },
        {
          "text": "NARAL",
          "url": "https://www.reproductivefreedomforall.org/"
        },
        {
          "text": "Advancing New Standards in Reproductive Health (ANSIRH)",
          "url": "https://www.ansirh.org/"
        },
        {
          "text": "Guttmacher Institute",
          "url": "https://www.guttmacher.org/"
        },
        {
          "text": "Gynuity Health Projects",
          "url": "https://www.gynuity.org/"
        },
        {
          "text": "Ibis Reproductive Health",
          "url": "https://www.ibisreproductivehealth.org/"
        },
        {
          "text": "Ipas",
          "url": "https://www.ipas.org/"
        },
        {
          "text": "All-Options Talkline",
          "url": "https://www.all-options.org/find-support/talkline/"
        },
        {
          "text": "Emotional and Spiritual Resolution After an Abortion",
          "url": "http://pregnancyoptions.info/emotional&spiritual.htm"
        },
        {
          "text": "Healthy Coping After an Abortion",
          "url": "https://allentownwomenscenter.com/wp-content/uploads/2018/02/Healthy-Coping-After-Abortion.pdf"
        },
        {
          "text": "Ending a Wanted Pregnancy",
          "url": "http://endingawantedpregnancy.com/"
        },
        {
          "text": "You Are Not Alone",
          "url": "https://www.catholicsforchoice.org/wp-content/uploads/2015/04/2015_YouAreNotAlone.pdf"
        },
        {
          "text": "this list of post-abortion support referrals",
          "url": "https://static1.squarespace.com/static/599c9a3d6f4ca3531892d817/t/5a22df5a652deacb4188ced5/1512234843738/OurJustice_Post-Abortion+Support+Resources.pdf"
        },
        {
          "text": "lista de referencias de apoyo post-aborto",
          "url": "https://static1.squarespace.com/static/599c9a3d6f4ca3531892d817/t/5a22df5a652deacb4188ced5/1512234843738/OurJustice_Post-Abortion+Support+Resources.pdf"
        },
        {
          "text": "Our Justice",
          "url": "https://www.ourjustice.net/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "resources_subheading_1",
          "content": "resources_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "resources_subheading_2",
          "content": "resources_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "resources_subheading_3",
          "content": "resources_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "resources_subheading_4",
          "content": "resources_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "resources_subheading_5",
          "content": "resources_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "resources_subheading_6",
          "content": "resources_content_6",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "2",
    "timestamp": 1751738823605
  },
  {
    "id": "163",
    "titleKey": "resources_subheading_4",
    "descriptionKey": "resources_content_4",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=3",
    "params": {
      "headerTitle": "resources_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "resources_description",
      "links": [
        {
          "text": "I Need an A",
          "url": "https://www.ineedana.org/"
        },
        {
          "text": "I Need an A",
          "url": "https://www.ineedana.org/"
        },
        {
          "text": "SASS",
          "url": "https://abortionpillinfo.org/"
        },
        {
          "text": "How to Use the Abortion Pill",
          "url": "https://abortionpillinfo.org/"
        },
        {
          "text": "Women Help Women",
          "url": "https://www.womenhelp.org/"
        },
        {
          "text": "Women on Web",
          "url": "https://www.womenonwaves.org/"
        },
        {
          "text": "Aid Access",
          "url": "https://www.aidaccess.org/"
        },
        {
          "text": "Repro Legal Helpline",
          "url": "https://www.reprolegalhelpline.org/"
        },
        {
          "text": "Miscarriage and Abortion Hotline",
          "url": "https://mahotline.org/"
        },
        {
          "text": "World Health Organization",
          "url": "https://www.who.int/"
        },
        {
          "text": "Reddit's abortion forum",
          "url": "https://www.reddit.com/r/Abortion/"
        },
        {
          "text": "Online Abortion Resource Support",
          "url": "https://www.abortionsquad.org/"
        },
        {
          "text": "Abortion on Demand",
          "url": "https://www.abortionondemand.org/"
        },
        {
          "text": "Abortion Care Network",
          "url": "https://www.abortioncarenetwork.org/"
        },
        {
          "text": "National Abortion Federation",
          "url": "https://www.prochoice.org/"
        },
        {
          "text": "National Network of Abortion Funds",
          "url": "https://www.abortionfunds.org/"
        },
        {
          "text": "Planned Parenthood",
          "url": "https://www.plannedparenthood.org/"
        },
        {
          "text": "Nurses for Sexual and Reproductive Health",
          "url": "https://www.nsrh.org/"
        },
        {
          "text": "Physicians for Reproductive Health",
          "url": "https://www.prh.org/"
        },
        {
          "text": "Reproductive Health Access Project",
          "url": "https://www.reproductiveaccess.org/"
        },
        {
          "text": "AVOW Texas",
          "url": "https://www.avowtexas.org/"
        },
        {
          "text": "Black Women for Wellness",
          "url": "https://www.bwwla.org/"
        },
        {
          "text": "Black Women's Health Imperative",
          "url": "https://www.bwhi.org/"
        },
        {
          "text": "Bold Futures",
          "url": "https://www.boldfutures.org/"
        },
        {
          "text": "California Latinas for Reproductive Justice",
          "url": "https://www.californialatinas.org/"
        },
        {
          "text": "Colorado Organization for Latina Opportunity and Reproductive Rights",
          "url": "https://www.coloradolatina.org/"
        },
        {
          "text": "Forward Together",
          "url": "https://www.forwardtogether.org/"
        },
        {
          "text": "Holler Health Justice",
          "url": "https://www.hollerhealthjustice.org/"
        },
        {
          "text": "Illinois Caucus for Adolescent Health (ICAH)",
          "url": "https://www.ICAH.org/"
        },
        {
          "text": "Indigenous Women Rising",
          "url": "https://www.iwrising.org/"
        },
        {
          "text": "In Our Own Voice: National Black Women's Reproductive Justice Agenda",
          "url": "https://www.blackrj.org/"
        },
        {
          "text": "National Asian Pacific American Women's Forum",
          "url": "https://www.nawapawf.org/"
        },
        {
          "text": "National Latina Institute for Reproductive Health",
          "url": "https://www.latinainstitute.org/"
        },
        {
          "text": "New Voices for Reproductive Justice",
          "url": "https://www.newvoicesrj.org/"
        },
        {
          "text": "Our Justice",
          "url": "https://www.ourjustice.net/"
        },
        {
          "text": "ReproAction",
          "url": "https://www.reproaction.org/"
        },
        {
          "text": "Shero Mississippi",
          "url": "https://www.sheroms.org/"
        },
        {
          "text": "SisterLove",
          "url": "https://www.sisterlove.org/"
        },
        {
          "text": "Sister Reach",
          "url": "https://www.sisterreach-tn.org/"
        },
        {
          "text": "SisterSong: Women of Color Reproductive Justice Collective",
          "url": "https://www.sistersong.net/"
        },
        {
          "text": "SPARK: Reproductive Justice NOW",
          "url": "https://www.sparkrj.org/"
        },
        {
          "text": "We Testify",
          "url": "https://www.wetestify.org/"
        },
        {
          "text": "ACLU",
          "url": "https://www.aclu.org/"
        },
        {
          "text": "Center for Reproductive Rights",
          "url": "https://www.reproductiverights.org/"
        },
        {
          "text": "If/When/How",
          "url": "https://www.ifwhenhow.org/"
        },
        {
          "text": "Jane's Due Process",
          "url": "https://www.janestdueprocess.org/"
        },
        {
          "text": "Pregnancy Justice",
          "url": "https://www.pregnancyjusticeus.org/"
        },
        {
          "text": "NARAL",
          "url": "https://www.reproductivefreedomforall.org/"
        },
        {
          "text": "Advancing New Standards in Reproductive Health (ANSIRH)",
          "url": "https://www.ansirh.org/"
        },
        {
          "text": "Guttmacher Institute",
          "url": "https://www.guttmacher.org/"
        },
        {
          "text": "Gynuity Health Projects",
          "url": "https://www.gynuity.org/"
        },
        {
          "text": "Ibis Reproductive Health",
          "url": "https://www.ibisreproductivehealth.org/"
        },
        {
          "text": "Ipas",
          "url": "https://www.ipas.org/"
        },
        {
          "text": "All-Options Talkline",
          "url": "https://www.all-options.org/find-support/talkline/"
        },
        {
          "text": "Emotional and Spiritual Resolution After an Abortion",
          "url": "http://pregnancyoptions.info/emotional&spiritual.htm"
        },
        {
          "text": "Healthy Coping After an Abortion",
          "url": "https://allentownwomenscenter.com/wp-content/uploads/2018/02/Healthy-Coping-After-Abortion.pdf"
        },
        {
          "text": "Ending a Wanted Pregnancy",
          "url": "http://endingawantedpregnancy.com/"
        },
        {
          "text": "You Are Not Alone",
          "url": "https://www.catholicsforchoice.org/wp-content/uploads/2015/04/2015_YouAreNotAlone.pdf"
        },
        {
          "text": "this list of post-abortion support referrals",
          "url": "https://static1.squarespace.com/static/599c9a3d6f4ca3531892d817/t/5a22df5a652deacb4188ced5/1512234843738/OurJustice_Post-Abortion+Support+Resources.pdf"
        },
        {
          "text": "lista de referencias de apoyo post-aborto",
          "url": "https://static1.squarespace.com/static/599c9a3d6f4ca3531892d817/t/5a22df5a652deacb4188ced5/1512234843738/OurJustice_Post-Abortion+Support+Resources.pdf"
        },
        {
          "text": "Our Justice",
          "url": "https://www.ourjustice.net/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "resources_subheading_1",
          "content": "resources_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "resources_subheading_2",
          "content": "resources_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "resources_subheading_3",
          "content": "resources_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "resources_subheading_4",
          "content": "resources_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "resources_subheading_5",
          "content": "resources_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "resources_subheading_6",
          "content": "resources_content_6",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "3",
    "timestamp": 1751738828214
  },
  {
    "id": "164",
    "titleKey": "resources_subheading_5",
    "descriptionKey": "resources_content_5",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=4",
    "params": {
      "headerTitle": "resources_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "resources_description",
      "links": [
        {
          "text": "I Need an A",
          "url": "https://www.ineedana.org/"
        },
        {
          "text": "I Need an A",
          "url": "https://www.ineedana.org/"
        },
        {
          "text": "SASS",
          "url": "https://abortionpillinfo.org/"
        },
        {
          "text": "How to Use the Abortion Pill",
          "url": "https://abortionpillinfo.org/"
        },
        {
          "text": "Women Help Women",
          "url": "https://www.womenhelp.org/"
        },
        {
          "text": "Women on Web",
          "url": "https://www.womenonwaves.org/"
        },
        {
          "text": "Aid Access",
          "url": "https://www.aidaccess.org/"
        },
        {
          "text": "Repro Legal Helpline",
          "url": "https://www.reprolegalhelpline.org/"
        },
        {
          "text": "Miscarriage and Abortion Hotline",
          "url": "https://mahotline.org/"
        },
        {
          "text": "World Health Organization",
          "url": "https://www.who.int/"
        },
        {
          "text": "Reddit's abortion forum",
          "url": "https://www.reddit.com/r/Abortion/"
        },
        {
          "text": "Online Abortion Resource Support",
          "url": "https://www.abortionsquad.org/"
        },
        {
          "text": "Abortion on Demand",
          "url": "https://www.abortionondemand.org/"
        },
        {
          "text": "Abortion Care Network",
          "url": "https://www.abortioncarenetwork.org/"
        },
        {
          "text": "National Abortion Federation",
          "url": "https://www.prochoice.org/"
        },
        {
          "text": "National Network of Abortion Funds",
          "url": "https://www.abortionfunds.org/"
        },
        {
          "text": "Planned Parenthood",
          "url": "https://www.plannedparenthood.org/"
        },
        {
          "text": "Nurses for Sexual and Reproductive Health",
          "url": "https://www.nsrh.org/"
        },
        {
          "text": "Physicians for Reproductive Health",
          "url": "https://www.prh.org/"
        },
        {
          "text": "Reproductive Health Access Project",
          "url": "https://www.reproductiveaccess.org/"
        },
        {
          "text": "AVOW Texas",
          "url": "https://www.avowtexas.org/"
        },
        {
          "text": "Black Women for Wellness",
          "url": "https://www.bwwla.org/"
        },
        {
          "text": "Black Women's Health Imperative",
          "url": "https://www.bwhi.org/"
        },
        {
          "text": "Bold Futures",
          "url": "https://www.boldfutures.org/"
        },
        {
          "text": "California Latinas for Reproductive Justice",
          "url": "https://www.californialatinas.org/"
        },
        {
          "text": "Colorado Organization for Latina Opportunity and Reproductive Rights",
          "url": "https://www.coloradolatina.org/"
        },
        {
          "text": "Forward Together",
          "url": "https://www.forwardtogether.org/"
        },
        {
          "text": "Holler Health Justice",
          "url": "https://www.hollerhealthjustice.org/"
        },
        {
          "text": "Illinois Caucus for Adolescent Health (ICAH)",
          "url": "https://www.ICAH.org/"
        },
        {
          "text": "Indigenous Women Rising",
          "url": "https://www.iwrising.org/"
        },
        {
          "text": "In Our Own Voice: National Black Women's Reproductive Justice Agenda",
          "url": "https://www.blackrj.org/"
        },
        {
          "text": "National Asian Pacific American Women's Forum",
          "url": "https://www.nawapawf.org/"
        },
        {
          "text": "National Latina Institute for Reproductive Health",
          "url": "https://www.latinainstitute.org/"
        },
        {
          "text": "New Voices for Reproductive Justice",
          "url": "https://www.newvoicesrj.org/"
        },
        {
          "text": "Our Justice",
          "url": "https://www.ourjustice.net/"
        },
        {
          "text": "ReproAction",
          "url": "https://www.reproaction.org/"
        },
        {
          "text": "Shero Mississippi",
          "url": "https://www.sheroms.org/"
        },
        {
          "text": "SisterLove",
          "url": "https://www.sisterlove.org/"
        },
        {
          "text": "Sister Reach",
          "url": "https://www.sisterreach-tn.org/"
        },
        {
          "text": "SisterSong: Women of Color Reproductive Justice Collective",
          "url": "https://www.sistersong.net/"
        },
        {
          "text": "SPARK: Reproductive Justice NOW",
          "url": "https://www.sparkrj.org/"
        },
        {
          "text": "We Testify",
          "url": "https://www.wetestify.org/"
        },
        {
          "text": "ACLU",
          "url": "https://www.aclu.org/"
        },
        {
          "text": "Center for Reproductive Rights",
          "url": "https://www.reproductiverights.org/"
        },
        {
          "text": "If/When/How",
          "url": "https://www.ifwhenhow.org/"
        },
        {
          "text": "Jane's Due Process",
          "url": "https://www.janestdueprocess.org/"
        },
        {
          "text": "Pregnancy Justice",
          "url": "https://www.pregnancyjusticeus.org/"
        },
        {
          "text": "NARAL",
          "url": "https://www.reproductivefreedomforall.org/"
        },
        {
          "text": "Advancing New Standards in Reproductive Health (ANSIRH)",
          "url": "https://www.ansirh.org/"
        },
        {
          "text": "Guttmacher Institute",
          "url": "https://www.guttmacher.org/"
        },
        {
          "text": "Gynuity Health Projects",
          "url": "https://www.gynuity.org/"
        },
        {
          "text": "Ibis Reproductive Health",
          "url": "https://www.ibisreproductivehealth.org/"
        },
        {
          "text": "Ipas",
          "url": "https://www.ipas.org/"
        },
        {
          "text": "All-Options Talkline",
          "url": "https://www.all-options.org/find-support/talkline/"
        },
        {
          "text": "Emotional and Spiritual Resolution After an Abortion",
          "url": "http://pregnancyoptions.info/emotional&spiritual.htm"
        },
        {
          "text": "Healthy Coping After an Abortion",
          "url": "https://allentownwomenscenter.com/wp-content/uploads/2018/02/Healthy-Coping-After-Abortion.pdf"
        },
        {
          "text": "Ending a Wanted Pregnancy",
          "url": "http://endingawantedpregnancy.com/"
        },
        {
          "text": "You Are Not Alone",
          "url": "https://www.catholicsforchoice.org/wp-content/uploads/2015/04/2015_YouAreNotAlone.pdf"
        },
        {
          "text": "this list of post-abortion support referrals",
          "url": "https://static1.squarespace.com/static/599c9a3d6f4ca3531892d817/t/5a22df5a652deacb4188ced5/1512234843738/OurJustice_Post-Abortion+Support+Resources.pdf"
        },
        {
          "text": "lista de referencias de apoyo post-aborto",
          "url": "https://static1.squarespace.com/static/599c9a3d6f4ca3531892d817/t/5a22df5a652deacb4188ced5/1512234843738/OurJustice_Post-Abortion+Support+Resources.pdf"
        },
        {
          "text": "Our Justice",
          "url": "https://www.ourjustice.net/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "resources_subheading_1",
          "content": "resources_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "resources_subheading_2",
          "content": "resources_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "resources_subheading_3",
          "content": "resources_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "resources_subheading_4",
          "content": "resources_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "resources_subheading_5",
          "content": "resources_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "resources_subheading_6",
          "content": "resources_content_6",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "4",
    "timestamp": 1751738829842
  },
  {
    "id": "165",
    "titleKey": "resources_subheading_6",
    "descriptionKey": "resources_content_6",
    "route": "/(tabs)/info/[categories]/menstruation/resources?expandedItemId=5",
    "params": {
      "headerTitle": "resources_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abortion_sec_1.png",
      "description": "resources_description",
      "links": [
        {
          "text": "I Need an A",
          "url": "https://www.ineedana.org/"
        },
        {
          "text": "I Need an A",
          "url": "https://www.ineedana.org/"
        },
        {
          "text": "SASS",
          "url": "https://abortionpillinfo.org/"
        },
        {
          "text": "How to Use the Abortion Pill",
          "url": "https://abortionpillinfo.org/"
        },
        {
          "text": "Women Help Women",
          "url": "https://www.womenhelp.org/"
        },
        {
          "text": "Women on Web",
          "url": "https://www.womenonwaves.org/"
        },
        {
          "text": "Aid Access",
          "url": "https://www.aidaccess.org/"
        },
        {
          "text": "Repro Legal Helpline",
          "url": "https://www.reprolegalhelpline.org/"
        },
        {
          "text": "Miscarriage and Abortion Hotline",
          "url": "https://mahotline.org/"
        },
        {
          "text": "World Health Organization",
          "url": "https://www.who.int/"
        },
        {
          "text": "Reddit's abortion forum",
          "url": "https://www.reddit.com/r/Abortion/"
        },
        {
          "text": "Online Abortion Resource Support",
          "url": "https://www.abortionsquad.org/"
        },
        {
          "text": "Abortion on Demand",
          "url": "https://www.abortionondemand.org/"
        },
        {
          "text": "Abortion Care Network",
          "url": "https://www.abortioncarenetwork.org/"
        },
        {
          "text": "National Abortion Federation",
          "url": "https://www.prochoice.org/"
        },
        {
          "text": "National Network of Abortion Funds",
          "url": "https://www.abortionfunds.org/"
        },
        {
          "text": "Planned Parenthood",
          "url": "https://www.plannedparenthood.org/"
        },
        {
          "text": "Nurses for Sexual and Reproductive Health",
          "url": "https://www.nsrh.org/"
        },
        {
          "text": "Physicians for Reproductive Health",
          "url": "https://www.prh.org/"
        },
        {
          "text": "Reproductive Health Access Project",
          "url": "https://www.reproductiveaccess.org/"
        },
        {
          "text": "AVOW Texas",
          "url": "https://www.avowtexas.org/"
        },
        {
          "text": "Black Women for Wellness",
          "url": "https://www.bwwla.org/"
        },
        {
          "text": "Black Women's Health Imperative",
          "url": "https://www.bwhi.org/"
        },
        {
          "text": "Bold Futures",
          "url": "https://www.boldfutures.org/"
        },
        {
          "text": "California Latinas for Reproductive Justice",
          "url": "https://www.californialatinas.org/"
        },
        {
          "text": "Colorado Organization for Latina Opportunity and Reproductive Rights",
          "url": "https://www.coloradolatina.org/"
        },
        {
          "text": "Forward Together",
          "url": "https://www.forwardtogether.org/"
        },
        {
          "text": "Holler Health Justice",
          "url": "https://www.hollerhealthjustice.org/"
        },
        {
          "text": "Illinois Caucus for Adolescent Health (ICAH)",
          "url": "https://www.ICAH.org/"
        },
        {
          "text": "Indigenous Women Rising",
          "url": "https://www.iwrising.org/"
        },
        {
          "text": "In Our Own Voice: National Black Women's Reproductive Justice Agenda",
          "url": "https://www.blackrj.org/"
        },
        {
          "text": "National Asian Pacific American Women's Forum",
          "url": "https://www.nawapawf.org/"
        },
        {
          "text": "National Latina Institute for Reproductive Health",
          "url": "https://www.latinainstitute.org/"
        },
        {
          "text": "New Voices for Reproductive Justice",
          "url": "https://www.newvoicesrj.org/"
        },
        {
          "text": "Our Justice",
          "url": "https://www.ourjustice.net/"
        },
        {
          "text": "ReproAction",
          "url": "https://www.reproaction.org/"
        },
        {
          "text": "Shero Mississippi",
          "url": "https://www.sheroms.org/"
        },
        {
          "text": "SisterLove",
          "url": "https://www.sisterlove.org/"
        },
        {
          "text": "Sister Reach",
          "url": "https://www.sisterreach-tn.org/"
        },
        {
          "text": "SisterSong: Women of Color Reproductive Justice Collective",
          "url": "https://www.sistersong.net/"
        },
        {
          "text": "SPARK: Reproductive Justice NOW",
          "url": "https://www.sparkrj.org/"
        },
        {
          "text": "We Testify",
          "url": "https://www.wetestify.org/"
        },
        {
          "text": "ACLU",
          "url": "https://www.aclu.org/"
        },
        {
          "text": "Center for Reproductive Rights",
          "url": "https://www.reproductiverights.org/"
        },
        {
          "text": "If/When/How",
          "url": "https://www.ifwhenhow.org/"
        },
        {
          "text": "Jane's Due Process",
          "url": "https://www.janestdueprocess.org/"
        },
        {
          "text": "Pregnancy Justice",
          "url": "https://www.pregnancyjusticeus.org/"
        },
        {
          "text": "NARAL",
          "url": "https://www.reproductivefreedomforall.org/"
        },
        {
          "text": "Advancing New Standards in Reproductive Health (ANSIRH)",
          "url": "https://www.ansirh.org/"
        },
        {
          "text": "Guttmacher Institute",
          "url": "https://www.guttmacher.org/"
        },
        {
          "text": "Gynuity Health Projects",
          "url": "https://www.gynuity.org/"
        },
        {
          "text": "Ibis Reproductive Health",
          "url": "https://www.ibisreproductivehealth.org/"
        },
        {
          "text": "Ipas",
          "url": "https://www.ipas.org/"
        },
        {
          "text": "All-Options Talkline",
          "url": "https://www.all-options.org/find-support/talkline/"
        },
        {
          "text": "Emotional and Spiritual Resolution After an Abortion",
          "url": "http://pregnancyoptions.info/emotional&spiritual.htm"
        },
        {
          "text": "Healthy Coping After an Abortion",
          "url": "https://allentownwomenscenter.com/wp-content/uploads/2018/02/Healthy-Coping-After-Abortion.pdf"
        },
        {
          "text": "Ending a Wanted Pregnancy",
          "url": "http://endingawantedpregnancy.com/"
        },
        {
          "text": "You Are Not Alone",
          "url": "https://www.catholicsforchoice.org/wp-content/uploads/2015/04/2015_YouAreNotAlone.pdf"
        },
        {
          "text": "this list of post-abortion support referrals",
          "url": "https://static1.squarespace.com/static/599c9a3d6f4ca3531892d817/t/5a22df5a652deacb4188ced5/1512234843738/OurJustice_Post-Abortion+Support+Resources.pdf"
        },
        {
          "text": "lista de referencias de apoyo post-aborto",
          "url": "https://static1.squarespace.com/static/599c9a3d6f4ca3531892d817/t/5a22df5a652deacb4188ced5/1512234843738/OurJustice_Post-Abortion+Support+Resources.pdf"
        },
        {
          "text": "Our Justice",
          "url": "https://www.ourjustice.net/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "resources_subheading_1",
          "content": "resources_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "resources_subheading_2",
          "content": "resources_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "resources_subheading_3",
          "content": "resources_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "resources_subheading_4",
          "content": "resources_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "resources_subheading_5",
          "content": "resources_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "resources_subheading_6",
          "content": "resources_content_6",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "5",
    "timestamp": 1751738831952
  },
  {
    "id": "166",
    "titleKey": "contraception",
    "descriptionKey": "contraception_content",
    "route": "/(tabs)/info/[categories]/contraception",
    "params": {
      "headerTitle": "contraception",
      "title": "contraception",
      "introduction": {
        "text": "contraception_content",
        "image": "@/assets/images/contraceptionIcon.png"
      },
      "sections": [
        {
          "id": 1,
          "title": "compare_methods",
          "content": [
            {}
          ],
          "route": "/(tabs)/info/[categories]/contraception/compare-methods"
        },
        {
          "id": 2,
          "title": "method_information",
          "content": [
            {}
          ],
          "route": "/(tabs)/info/[categories]/contraception/method-info",
          "details": {
            "headerTitle": "contraception",
            "sectionTitle": "method_information",
            "image": "@/assets/images/contraceptionIcon.png",
            "products": [
              {
                "id": 1,
                "title": "iud",
                "image": "@/assets/images/diu.png",
                "details": {
                  "subSections": [
                    {
                      "id": 1,
                      "title": "what_is_it",
                      "content": "iud_content_1",
                      "isExpandable": true
                    },
                    {
                      "id": 2,
                      "title": "how_use_it",
                      "content": "iud_content_2",
                      "isExpandable": true
                    },
                    {
                      "id": 3,
                      "title": "pregnancy_prevention_effectiveness",
                      "content": "iud_content_3",
                      "isExpandable": true
                    },
                    {
                      "id": 4,
                      "title": "positive_negative_effect",
                      "content": "iud_content_4",
                      "isExpandable": true
                    },
                    {
                      "id": 5,
                      "title": "how_where_get_it",
                      "content": "iud_content_5",
                      "isExpandable": true
                    },
                    {
                      "id": 6,
                      "title": "who_shouldnt_use_it_masc",
                      "content": "iud_content_6",
                      "isExpandable": true
                    },
                    {
                      "id": 7,
                      "title": "more_information",
                      "content": "iud_content_7",
                      "isExpandable": true
                    }
                  ],
                  "source": "bedsider_association"
                }
              },
              {
                "id": 2,
                "title": "copper_uid",
                "image": "@/assets/images/copper_diu.png",
                "details": {
                  "subSections": [
                    {
                      "id": 1,
                      "title": "what_is_it",
                      "content": "copper_uid_content_1",
                      "isExpandable": true
                    },
                    {
                      "id": 2,
                      "title": "how_use_it",
                      "content": "copper_uid_content_2",
                      "isExpandable": true
                    },
                    {
                      "id": 3,
                      "title": "pregnancy_prevention_effectiveness",
                      "content": "copper_uid_content_3",
                      "isExpandable": true
                    },
                    {
                      "id": 4,
                      "title": "positive_negative_effect",
                      "content": "copper_uid_content_4",
                      "isExpandable": true
                    },
                    {
                      "id": 5,
                      "title": "how_where_get_it",
                      "content": "copper_uid_content_5",
                      "isExpandable": true
                    },
                    {
                      "id": 6,
                      "title": "who_shouldnt_use_it_masc",
                      "content": "copper_uid_content_6",
                      "isExpandable": true
                    },
                    {
                      "id": 7,
                      "title": "more_information",
                      "content": "copper_uid_content_7",
                      "isExpandable": true
                    }
                  ],
                  "source": "bedsider_association"
                }
              },
              {
                "id": 3,
                "title": "implant",
                "image": "@/assets/images/implante.png",
                "details": {
                  "subSections": [
                    {
                      "id": 1,
                      "title": "what_is_it",
                      "content": "implant_content_1",
                      "isExpandable": true
                    },
                    {
                      "id": 2,
                      "title": "how_use_it",
                      "content": "implant_content_2",
                      "isExpandable": true
                    },
                    {
                      "id": 3,
                      "title": "pregnancy_prevention_effectiveness",
                      "content": "implant_content_3",
                      "isExpandable": true
                    },
                    {
                      "id": 4,
                      "title": "positive_negative_effect",
                      "content": "implant_content_4",
                      "isExpandable": true
                    },
                    {
                      "id": 5,
                      "title": "how_where_get_it",
                      "content": "implant_content_5",
                      "isExpandable": true
                    },
                    {
                      "id": 6,
                      "title": "who_shouldnt_use_it_masc",
                      "content": "implant_content_6",
                      "isExpandable": true
                    },
                    {
                      "id": 7,
                      "title": "more_information",
                      "content": "implant_content_7",
                      "isExpandable": true
                    }
                  ],
                  "source": "bedsider_association"
                }
              },
              {
                "id": 4,
                "title": "shot",
                "image": "@/assets/images/shot.png",
                "details": {
                  "subSections": [
                    {
                      "id": 1,
                      "title": "what_is_it",
                      "content": "shot_content_1",
                      "isExpandable": true
                    },
                    {
                      "id": 2,
                      "title": "how_use_it",
                      "content": "shot_content_2",
                      "isExpandable": true
                    },
                    {
                      "id": 3,
                      "title": "pregnancy_prevention_effectiveness",
                      "content": "shot_content_3",
                      "isExpandable": true
                    },
                    {
                      "id": 4,
                      "title": "positive_negative_effect",
                      "content": "shot_content_4",
                      "isExpandable": true
                    },
                    {
                      "id": 5,
                      "title": "how_where_get_it",
                      "content": "shot_content_5",
                      "isExpandable": true
                    },
                    {
                      "id": 6,
                      "title": "who_shouldnt_use_it_masc",
                      "content": "shot_content_6",
                      "isExpandable": true
                    },
                  ],
                  "source": "bedsider_association"
                }
              },
              {
                "id": 5,
                "title": "patch",
                "image": "@/assets/images/path.png",
                "details": {
                  "subSections": [
                    {
                      "id": 1,
                      "title": "what_is_it",
                      "content": "patch_content_1",
                      "isExpandable": true
                    },
                    {
                      "id": 2,
                      "title": "how_use_it",
                      "content": "patch_content_2",
                      "isExpandable": true
                    },
                    {
                      "id": 3,
                      "title": "pregnancy_prevention_effectiveness",
                      "content": "patch_content_3",
                      "isExpandable": true
                    },
                    {
                      "id": 4,
                      "title": "positive_negative_effect",
                      "content": "patch_content_4",
                      "isExpandable": true
                    },
                    {
                      "id": 5,
                      "title": "how_where_get_it",
                      "content": "patch_content_5",
                      "isExpandable": true
                    },
                    {
                      "id": 6,
                      "title": "who_shouldnt_use_it_masc",
                      "content": "patch_content_6",
                      "isExpandable": true
                    },
                    {
                      "id": 7,
                      "title": "more_information",
                      "content": "patch_content_7",
                      "isExpandable": true
                    }
                  ],
                  "source": "bedsider_association"
                }
              },
              {
                "id": 6,
                "title": "pill",
                "image": "@/assets/images/pill.png",
                "details": {
                  "subSections": [
                    {
                      "id": 1,
                      "title": "what_is_it",
                      "content": "pill_content_1",
                      "isExpandable": true
                    },
                    {
                      "id": 2,
                      "title": "how_use_it",
                      "content": "pill_content_2",
                      "isExpandable": true
                    },
                    {
                      "id": 3,
                      "title": "pregnancy_prevention_effectiveness",
                      "content": "pill_content_3",
                      "isExpandable": true
                    },
                    {
                      "id": 4,
                      "title": "positive_negative_effect",
                      "content": "pill_content_4",
                      "isExpandable": true
                    },
                    {
                      "id": 5,
                      "title": "how_where_get_it",
                      "content": "pill_content_5",
                      "isExpandable": true
                    },
                    {
                      "id": 6,
                      "title": "who_shouldnt_use_it_masc",
                      "content": "pill_content_6",
                      "isExpandable": true
                    },
                    {
                      "id": 7,
                      "title": "more_information",
                      "content": "pill_content_7",
                      "isExpandable": true
                    }
                  ],
                  "source": "bedsider_association"
                }
              },
              {
                "id": 7,
                "title": "ring",
                "image": "@/assets/images/ring.png",
                "details": {
                  "subSections": [
                    {
                      "id": 1,
                      "title": "what_is_it",
                      "content": "ring_content_1",
                      "isExpandable": true
                    },
                    {
                      "id": 2,
                      "title": "how_use_it",
                      "content": "ring_content_2",
                      "isExpandable": true
                    },
                    {
                      "id": 3,
                      "title": "pregnancy_prevention_effectiveness",
                      "content": "ring_content_3",
                      "isExpandable": true
                    },
                    {
                      "id": 4,
                      "title": "positive_negative_effect",
                      "content": "ring_content_4",
                      "isExpandable": true
                    },
                    {
                      "id": 5,
                      "title": "how_where_get_it",
                      "content": "ring_content_5",
                      "isExpandable": true
                    },
                    {
                      "id": 6,
                      "title": "who_shouldnt_use_it_masc",
                      "content": "ring_content_6",
                      "isExpandable": true
                    },
                    {
                      "id": 7,
                      "title": "more_information",
                      "content": "ring_content_7",
                      "isExpandable": true
                    }
                  ],
                  "source": "bedsider_association"
                }
              },
              {
                "id": 8,
                "title": "other_barriers",
                "image": "@/assets/images/other_barriers.png",
                "details": {
                  "subSections": [
                    {
                      "id": 1,
                      "title": "what_is_it",
                      "content": "other_barriers_content_1",
                      "isExpandable": true
                    },
                    {
                      "id": 2,
                      "title": "how_use_it",
                      "content": "other_barriers_content_2",
                      "isExpandable": true
                    },
                    {
                      "id": 3,
                      "title": "pregnancy_prevention_effectiveness",
                      "content": "other_barriers_content_3",
                      "isExpandable": true
                    },
                    {
                      "id": 4,
                      "title": "positive_negative_effect",
                      "content": "other_barriers_content_4",
                      "isExpandable": true
                    },
                    {
                      "id": 5,
                      "title": "how_where_get_it",
                      "content": "other_barriers_content_5",
                      "isExpandable": true
                    },
                    {
                      "id": 6,
                      "title": "who_shouldnt_use_it_masc",
                      "content": "other_barriers_content_6",
                      "isExpandable": true
                    },
                    {
                      "id": 7,
                      "title": "more_information",
                      "content": "other_barriers_content_7",
                      "isExpandable": true
                    }
                  ],
                  "source": "bedsider_association"
                }
              },
              {
                "id": 9,
                "title": "condom",
                "image": "@/assets/images/condom.png",
                "details": {
                  "subSections": [
                    {
                      "id": 1,
                      "title": "what_is_it",
                      "content": "condom_content_1",
                      "isExpandable": true
                    },
                    {
                      "id": 2,
                      "title": "how_use_it",
                      "content": "condom_content_2",
                      "isExpandable": true
                    },
                    {
                      "id": 3,
                      "title": "pregnancy_prevention_effectiveness",
                      "content": "condom_content_3",
                      "isExpandable": true
                    },
                    {
                      "id": 4,
                      "title": "positive_negative_effect",
                      "content": "condom_content_4",
                      "isExpandable": true
                    },
                    {
                      "id": 5,
                      "title": "how_where_get_it",
                      "content": "condom_content_5",
                      "isExpandable": true
                    },
                    {
                      "id": 6,
                      "title": "who_shouldnt_use_it_masc",
                      "content": "condom_content_6",
                      "isExpandable": true
                    },
                    {
                      "id": 7,
                      "title": "more_information",
                      "content": "condom_content_7",
                      "isExpandable": true
                    }
                  ],
                  "source": "bedsider_association"
                }
              },
              {
                "id": 10,
                "title": "pull_out",
                "image": "@/assets/images/pull_out.png",
                "details": {
                  "subSections": [
                    {
                      "id": 1,
                      "title": "what_is_it",
                      "content": "pull_out_content_1",
                      "isExpandable": true
                    },
                    {
                      "id": 2,
                      "title": "how_use_it",
                      "content": "pull_out_content_2",
                      "isExpandable": true
                    },
                    {
                      "id": 3,
                      "title": "pregnancy_prevention_effectiveness",
                      "content": "pull_out_content_3",
                      "isExpandable": true
                    },
                    {
                      "id": 4,
                      "title": "positive_negative_effect",
                      "content": "pull_out_content_4",
                      "isExpandable": true
                    },
                    {
                      "id": 5,
                      "title": "who_shouldnt_use_it_masc",
                      "content": "pull_out_content_6",
                      "isExpandable": true
                    },
                    {
                      "id": 6,
                      "title": "more_information",
                      "content": "pull_out_content_7",
                      "isExpandable": true
                    }
                  ],
                  "source": "bedsider_association"
                }
              },
              {
                "id": 11,
                "title": "tubes_tied",
                "image": "@/assets/images/trompes.png",
                "details": {
                  "subSections": [
                    {
                      "id": 1,
                      "title": "what_is_it",
                      "content": "tubes_tied_content_1",
                      "isExpandable": true
                    },
                    {
                      "id": 2,
                      "title": "how_use_it",
                      "content": "tubes_tied_content_2",
                      "isExpandable": true
                    },
                    {
                      "id": 3,
                      "title": "pregnancy_prevention_effectiveness",
                      "content": "tubes_tied_content_3",
                      "isExpandable": true
                    },
                    {
                      "id": 4,
                      "title": "positive_negative_effect",
                      "content": "tubes_tied_content_4",
                      "isExpandable": true
                    },
                    {
                      "id": 5,
                      "title": "how_where_get_it",
                      "content": "tubes_tied_content_5",
                      "isExpandable": true
                    },
                    {
                      "id": 6,
                      "title": "who_shouldnt_use_it_masc",
                      "content": "tubes_tied_content_6",
                      "isExpandable": true
                    },
                    {
                      "id": 7,
                      "title": "more_information",
                      "content": "tubes_tied_content_7",
                      "isExpandable": true
                    }
                  ],
                  "source": "bedsider_association"
                }
              },
              {
                "id": 12,
                "title": "rhythm",
                "image": "@/assets/images/observation.png",
                "details": {
                  "subSections": [
                    {
                      "id": 1,
                      "title": "what_is_it",
                      "content": "rhythm_content_1",
                      "isExpandable": true
                    },
                    {
                      "id": 2,
                      "title": "how_use_it",
                      "content": "rhythm_content_2",
                      "isExpandable": true
                    },
                    {
                      "id": 3,
                      "title": "pregnancy_prevention_effectiveness",
                      "content": "rhythm_content_3",
                      "isExpandable": true
                    },
                    {
                      "id": 4,
                      "title": "positive_negative_effect",
                      "content": "rhythm_content_4",
                      "isExpandable": true
                    },
                    {
                      "id": 5,
                      "title": "who_shouldnt_use_it_masc",
                      "content": "rhythm_content_5",
                      "isExpandable": true
                    },
                    {
                      "id": 6,
                      "title": "more_information",
                      "content": "rhythm_content_6",
                      "isExpandable": true
                    }
                  ],
                  "source": "bedsider_association"
                }
              },
              {
                "id": 13,
                "title": "practicing_abstinence",
                "image": "@/assets/images/abstinence.png",
                "details": {
                  "description": "practicing_abstinence_content",
                  "source": "bedsider_association"
                }
              }
            ]
          }
        },
        {
          "id": 3,
          "title": "i_had_unprotected_sex",
          "content": [
            {}
          ],
          "route": "/(tabs)/info/[categories]/menstruation/symptom-management",
          "details": {
            "headerTitle": "i_had_unprotected_sex",
            "sectionTitle": "i_had_unprotected_sex",
            "image": "@/assets/images/contraceptionIcon.png",
            "description": "emergency_contraception",
            "subSections": [
              {
                "id": 1,
                "title": "learn_ec",
                "content": "emergency_contraception_content_1",
                "isExpandable": false,
                "image": {
                  "source": "@/assets/images/contraceptionIcon.png",
                  "caption": "learn_ec"
                },
                "details": {
                  "headerTitle": "contraception",
                  "sectionTitle": "learn_ec",
                  "image": "@/assets/images/contraceptionIcon.png",
                  "subSections": [
                    {
                      "id": 1,
                      "title": "what_is_it",
                      "content": "learn_ec_content_1",
                      "isExpandable": true
                    },
                    {
                      "id": 2,
                      "title": "what_kinds_are_there",
                      "content": "learn_ec_content_2",
                      "isExpandable": true
                    },
                    {
                      "id": 3,
                      "title": "when_use_it",
                      "content": "learn_ec_content_3",
                      "isExpandable": true
                    },
                    {
                      "id": 4,
                      "title": "how_does_it_work",
                      "content": "learn_ec_content_4",
                      "isExpandable": true
                    },
                    {
                      "id": 5,
                      "title": "positive_negative_effect",
                      "content": "learn_ec_content_5",
                      "isExpandable": true
                    },
                    {
                      "id": 6,
                      "title": "how_where_get_it",
                      "content": "learn_ec_content_6",
                      "isExpandable": true
                    },
                    {
                      "id": 7,
                      "title": "are_they_safe",
                      "content": "learn_ec_content_7",
                      "isExpandable": true
                    },
                    {
                      "id": 8,
                      "title": "who_shouldnt_use_it_masc",
                      "content": "learn_ec_content_8",
                      "isExpandable": true
                    }
                  ]
                }
              },
              {
                "id": 2,
                "title": "stis",
                "content": "sti_short_info",
                "isExpandable": false,
                "image": {
                  "source": "@/assets/images/stisIcon.png",
                  "caption": "concerned_sti_hiv"
                },
                "details": {
                  "headerTitle": "back_button",
                  "sectionTitle": "concerned_sti_hiv",
                  "image": "@/assets/images/stisIcon.png",
                  "description": "stis_description",
                  "subSections": [
                    {
                      "id": 1,
                      "title": "sti_short_info",
                      "content": "sti_short_info",
                      "isExpandable": true
                    },
                    {
                      "id": 2,
                      "title": "preventing_sti",
                      "content": "sti_short_info",
                      "isExpandable": true
                    },
                    {
                      "id": 3,
                      "title": "getting_tested",
                      "content": "sti_short_info",
                      "isExpandable": true
                    },
                    {
                      "id": 4,
                      "title": "talking_to_partner",
                      "content": "sti_short_info",
                      "isExpandable": true
                    },
                    {
                      "id": 5,
                      "title": "stis_faqs",
                      "content": "sti_short_info",
                      "isExpandable": true
                    }
                  ]
                }
              },
              {
                "id": 3,
                "title": "concerned_pregnancy",
                "content": "concerned_pregnancy",
                "isExpandable": false,
                "image": {
                  "source": "@/assets/images/contraceptionIcon.png",
                  "caption": "concerned_pregnancy"
                },
                "details": {
                  "headerTitle": "contraception",
                  "sectionTitle": "concerned_pregnancy",
                  "image": "@/assets/images/contraceptionIcon.png"
                }
              }
            ]
          }
        },
        {
          "id": 4,
          "title": "preparing_for_clinic",
          "content": [
            {}
          ],
          "route": "/(tabs)/info/[categories]/contraception/preparing-for-clinic"
        },
        {
          "id": 5,
          "title": "talking_about_contraception",
          "content": [
            {}
          ],
          "route": "/(tabs)/info/[categories]/contraception/taking-about-contraception"
        },
        {
          "id": 6,
          "title": "coercion",
          "content": [
            {}
          ],
          "route": "/(tabs)/info/[categories]/contraception/coercion"
        },
        {
          "id": 7,
          "title": "what_if_no_method_works",
          "content": [
            {}
          ],
          "route": "/(tabs)/info/[categories]/contraception/what-if-no-method-works"
        },
        {
          "id": 8,
          "title": "resources",
          "content": [
            {}
          ],
          "route": "/(tabs)/info/[categories]/contraception/resources"
        }
      ]
    },
    "timestamp": 1751738856654
  },
  {
    "id": "167",
    "titleKey": "method_information",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/contraception/method-info",
    "params": {
      "backTitle": "back_button",
      "mainImage": 13
    },
    "timestamp": 1751738863981
  },
  {
    "id": "168",
    "titleKey": "iud",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]",
    "params": {
      "methodId": 1,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/diu.png"
    },
    "timestamp": 1751738865989
  },
  {
    "id": "169",
    "titleKey": "what_is_it",
    "descriptionKey": "iud_content_1",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=0",
    "params": {
      "methodId": 1,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/diu.png"
    },
    "expandedItemId": "0",
    "timestamp": 1751738867626
  },
  {
    "id": "170",
    "titleKey": "how_use_it",
    "descriptionKey": "iud_content_2",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=1",
    "params": {
      "methodId": 1,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/diu.png"
    },
    "expandedItemId": "1",
    "timestamp": 1751738869684
  },
  {
    "id": "171",
    "titleKey": "pregnancy_prevention_effectiveness",
    "descriptionKey": "iud_content_3",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=2",
    "params": {
      "methodId": 1,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/diu.png"
    },
    "expandedItemId": "2",
    "timestamp": 1751738871380
  },
  {
    "id": "172",
    "titleKey": "positive_negative_effect",
    "descriptionKey": "iud_content_4",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=3",
    "params": {
      "methodId": 1,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/diu.png"
    },
    "expandedItemId": "3",
    "timestamp": 1751738873671
  },
  {
    "id": "173",
    "titleKey": "how_where_get_it",
    "descriptionKey": "iud_content_5",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=4",
    "params": {
      "methodId": 1,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/diu.png"
    },
    "expandedItemId": "4",
    "timestamp": 1751738876040
  },
  {
    "id": "174",
    "titleKey": "who_shouldnt_use_it_masc",
    "descriptionKey": "iud_content_6",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=5",
    "params": {
      "methodId": 1,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/diu.png"
    },
    "expandedItemId": "5",
    "timestamp": 1751738878311
  },
  {
    "id": "175",
    "titleKey": "more_information",
    "descriptionKey": "iud_content_7",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=6",
    "params": {
      "methodId": 1,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/diu.png"
    },
    "expandedItemId": "6",
    "timestamp": 1751738880743
  },
  {
    "id": "176",
    "titleKey": "copper_uid",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]",
    "params": {
      "methodId": 2,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/copper_diu.png"
    },
    "timestamp": 1751738889111
  },
  {
    "id": "177",
    "titleKey": "what_is_it",
    "descriptionKey": "copper_uid_content_1",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=0",
    "params": {
      "methodId": 2,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/copper_diu.png"
    },
    "expandedItemId": "0",
    "timestamp": 1751738891099
  },
  {
    "id": "178",
    "titleKey": "how_use_it",
    "descriptionKey": "copper_uid_content_2",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=1",
    "params": {
      "methodId": 2,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/copper_diu.png"
    },
    "expandedItemId": "1",
    "timestamp": 1751738893367
  },
  {
    "id": "179",
    "titleKey": "pregnancy_prevention_effectiveness",
    "descriptionKey": "copper_uid_content_3",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=2",
    "params": {
      "methodId": 2,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/copper_diu.png"
    },
    "expandedItemId": "2",
    "timestamp": 1751738895358
  },
  {
    "id": "180",
    "titleKey": "positive_negative_effect",
    "descriptionKey": "copper_uid_content_4",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=3",
    "params": {
      "methodId": 2,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/copper_diu.png"
    },
    "expandedItemId": "3",
    "timestamp": 1751738897448
  },
  {
    "id": "181",
    "titleKey": "how_where_get_it",
    "descriptionKey": "copper_uid_content_5",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=4",
    "params": {
      "methodId": 2,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/copper_diu.png"
    },
    "expandedItemId": "4",
    "timestamp": 1751738899560
  },
  {
    "id": "182",
    "titleKey": "who_shouldnt_use_it_masc",
    "descriptionKey": "copper_uid_content_6",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=5",
    "params": {
      "methodId": 2,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/copper_diu.png"
    },
    "expandedItemId": "5",
    "timestamp": 1751738901562
  },
  {
    "id": "183",
    "titleKey": "more_information",
    "descriptionKey": "copper_uid_content_7",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=6",
    "params": {
      "methodId": 2,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/copper_diu.png"
    },
    "expandedItemId": "6",
    "timestamp": 1751738903652
  },
  {
    "id": "184",
    "titleKey": "implant",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]",
    "params": {
      "methodId": 3,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/implante.png"
    },
    "timestamp": 1751738908455
  },
  {
    "id": "185",
    "titleKey": "what_is_it",
    "descriptionKey": "implant_content_1",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=0",
    "params": {
      "methodId": 3,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/implante.png"
    },
    "expandedItemId": "0",
    "timestamp": 1751738910918
  },
  {
    "id": "186",
    "titleKey": "how_use_it",
    "descriptionKey": "implant_content_2",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=1",
    "params": {
      "methodId": 3,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/implante.png"
    },
    "expandedItemId": "1",
    "timestamp": 1751738913200
  },
  {
    "id": "187",
    "titleKey": "pregnancy_prevention_effectiveness",
    "descriptionKey": "implant_content_3",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=2",
    "params": {
      "methodId": 3,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/implante.png"
    },
    "expandedItemId": "2",
    "timestamp": 1751738915266
  },
  {
    "id": "188",
    "titleKey": "positive_negative_effect",
    "descriptionKey": "implant_content_4",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=3",
    "params": {
      "methodId": 3,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/implante.png"
    },
    "expandedItemId": "3",
    "timestamp": 1751738917576
  },
  {
    "id": "189",
    "titleKey": "how_where_get_it",
    "descriptionKey": "implant_content_5",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=4",
    "params": {
      "methodId": 3,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/implante.png"
    },
    "expandedItemId": "4",
    "timestamp": 1751738919735
  },
  {
    "id": "190",
    "titleKey": "who_shouldnt_use_it_masc",
    "descriptionKey": "implant_content_6",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=5",
    "params": {
      "methodId": 3,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/implante.png"
    },
    "expandedItemId": "5",
    "timestamp": 1751738921694
  },
  {
    "id": "191",
    "titleKey": "more_information",
    "descriptionKey": "implant_content_7",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=6",
    "params": {
      "methodId": 3,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/implante.png"
    },
    "expandedItemId": "6",
    "timestamp": 1751738923735
  },
  {
    "id": "192",
    "titleKey": "shot",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]",
    "params": {
      "methodId": 4,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/shot.png"
    },
    "timestamp": 1751738928855
  },
  {
    "id": "193",
    "titleKey": "what_is_it",
    "descriptionKey": "shot_content_1",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=0",
    "params": {
      "methodId": 4,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/shot.png"
    },
    "expandedItemId": "0",
    "timestamp": 1751738930647
  },
  {
    "id": "194",
    "titleKey": "how_use_it",
    "descriptionKey": "shot_content_2",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=1",
    "params": {
      "methodId": 4,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/shot.png"
    },
    "expandedItemId": "1",
    "timestamp": 1751738932925
  },
  {
    "id": "195",
    "titleKey": "pregnancy_prevention_effectiveness",
    "descriptionKey": "shot_content_3",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=2",
    "params": {
      "methodId": 4,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/shot.png"
    },
    "expandedItemId": "2",
    "timestamp": 1751738934729
  },
  {
    "id": "196",
    "titleKey": "positive_negative_effect",
    "descriptionKey": "shot_content_4",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=3",
    "params": {
      "methodId": 4,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/shot.png"
    },
    "expandedItemId": "3",
    "timestamp": 1751738936793
  },
  {
    "id": "197",
    "titleKey": "how_where_get_it",
    "descriptionKey": "shot_content_5",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=4",
    "params": {
      "methodId": 4,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/shot.png"
    },
    "expandedItemId": "4",
    "timestamp": 1751738939825
  },
  {
    "id": "198",
    "titleKey": "who_shouldnt_use_it_masc",
    "descriptionKey": "shot_content_6",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=5",
    "params": {
      "methodId": 4,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/shot.png"
    },
    "expandedItemId": "5",
    "timestamp": 1751738942048
  },
  {
    "id": "200",
    "titleKey": "patch",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]",
    "params": {
      "methodId": 5,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/path.png"
    },
    "timestamp": 1751738949633
  },
  {
    "id": "201",
    "titleKey": "what_is_it",
    "descriptionKey": "patch_content_1",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=0",
    "params": {
      "methodId": 5,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/path.png"
    },
    "expandedItemId": "0",
    "timestamp": 1751738951489
  },
  {
    "id": "202",
    "titleKey": "how_use_it",
    "descriptionKey": "patch_content_2",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=1",
    "params": {
      "methodId": 5,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/path.png"
    },
    "expandedItemId": "1",
    "timestamp": 1751738953481
  },
  {
    "id": "203",
    "titleKey": "pregnancy_prevention_effectiveness",
    "descriptionKey": "patch_content_3",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=2",
    "params": {
      "methodId": 5,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/path.png"
    },
    "expandedItemId": "2",
    "timestamp": 1751738955329
  },
  {
    "id": "204",
    "titleKey": "positive_negative_effect",
    "descriptionKey": "patch_content_4",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=3",
    "params": {
      "methodId": 5,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/path.png"
    },
    "expandedItemId": "3",
    "timestamp": 1751738957376
  },
  {
    "id": "205",
    "titleKey": "how_where_get_it",
    "descriptionKey": "patch_content_5",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=4",
    "params": {
      "methodId": 5,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/path.png"
    },
    "expandedItemId": "4",
    "timestamp": 1751738960433
  },
  {
    "id": "206",
    "titleKey": "who_shouldnt_use_it_masc",
    "descriptionKey": "patch_content_6",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=5",
    "params": {
      "methodId": 5,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/path.png"
    },
    "expandedItemId": "5",
    "timestamp": 1751738962498
  },
  {
    "id": "207",
    "titleKey": "more_information",
    "descriptionKey": "patch_content_7",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=6",
    "params": {
      "methodId": 5,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/path.png"
    },
    "expandedItemId": "6",
    "timestamp": 1751738964880
  },
  {
    "id": "208",
    "titleKey": "pill",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]",
    "params": {
      "methodId": 6,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/pill.png"
    },
    "timestamp": 1751738974075
  },
  {
    "id": "209",
    "titleKey": "what_is_it",
    "descriptionKey": "pill_content_1",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=0",
    "params": {
      "methodId": 6,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/pill.png"
    },
    "expandedItemId": "0",
    "timestamp": 1751738975936
  },
  {
    "id": "210",
    "titleKey": "how_use_it",
    "descriptionKey": "pill_content_2",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=1",
    "params": {
      "methodId": 6,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/pill.png"
    },
    "expandedItemId": "1",
    "timestamp": 1751738979241
  },
  {
    "id": "211",
    "titleKey": "pregnancy_prevention_effectiveness",
    "descriptionKey": "pill_content_3",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=2",
    "params": {
      "methodId": 6,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/pill.png"
    },
    "expandedItemId": "2",
    "timestamp": 1751738981378
  },
  {
    "id": "212",
    "titleKey": "positive_negative_effect",
    "descriptionKey": "pill_content_4",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=3",
    "params": {
      "methodId": 6,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/pill.png"
    },
    "expandedItemId": "3",
    "timestamp": 1751738983602
  },
  {
    "id": "213",
    "titleKey": "how_where_get_it",
    "descriptionKey": "pill_content_5",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=4",
    "params": {
      "methodId": 6,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/pill.png"
    },
    "expandedItemId": "4",
    "timestamp": 1751738986669
  },
  {
    "id": "214",
    "titleKey": "who_shouldnt_use_it_masc",
    "descriptionKey": "pill_content_6",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=5",
    "params": {
      "methodId": 6,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/pill.png"
    },
    "expandedItemId": "5",
    "timestamp": 1751738988675
  },
  {
    "id": "215",
    "titleKey": "more_information",
    "descriptionKey": "pill_content_7",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=6",
    "params": {
      "methodId": 6,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/pill.png"
    },
    "expandedItemId": "6",
    "timestamp": 1751738991074
  },
  {
    "id": "216",
    "titleKey": "ring",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]",
    "params": {
      "methodId": 7,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/ring.png"
    },
    "timestamp": 1751739001945
  },
  {
    "id": "217",
    "titleKey": "what_is_it",
    "descriptionKey": "ring_content_1",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=0",
    "params": {
      "methodId": 7,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/ring.png"
    },
    "expandedItemId": "0",
    "timestamp": 1751739003970
  },
  {
    "id": "218",
    "titleKey": "how_use_it",
    "descriptionKey": "ring_content_2",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=1",
    "params": {
      "methodId": 7,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/ring.png"
    },
    "expandedItemId": "1",
    "timestamp": 1751739005989
  },
  {
    "id": "219",
    "titleKey": "pregnancy_prevention_effectiveness",
    "descriptionKey": "ring_content_3",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=2",
    "params": {
      "methodId": 7,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/ring.png"
    },
    "expandedItemId": "2",
    "timestamp": 1751739008510
  },
  {
    "id": "220",
    "titleKey": "positive_negative_effect",
    "descriptionKey": "ring_content_4",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=3",
    "params": {
      "methodId": 7,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/ring.png"
    },
    "expandedItemId": "3",
    "timestamp": 1751739010569
  },
  {
    "id": "221",
    "titleKey": "how_where_get_it",
    "descriptionKey": "ring_content_5",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=4",
    "params": {
      "methodId": 7,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/ring.png"
    },
    "expandedItemId": "4",
    "timestamp": 1751739014170
  },
  {
    "id": "222",
    "titleKey": "who_shouldnt_use_it_masc",
    "descriptionKey": "ring_content_6",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=5",
    "params": {
      "methodId": 7,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/ring.png"
    },
    "expandedItemId": "5",
    "timestamp": 1751739016336
  },
  {
    "id": "223",
    "titleKey": "more_information",
    "descriptionKey": "ring_content_7",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=6",
    "params": {
      "methodId": 7,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/ring.png"
    },
    "expandedItemId": "6",
    "timestamp": 1751739019194
  },
  {
    "id": "224",
    "titleKey": "other_barriers",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]",
    "params": {
      "methodId": 8,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/other_barriers.png"
    },
    "timestamp": 1751739025001
  },
  {
    "id": "225",
    "titleKey": "what_is_it",
    "descriptionKey": "other_barriers_content_1",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=0",
    "params": {
      "methodId": 8,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/other_barriers.png"
    },
    "expandedItemId": "0",
    "timestamp": 1751739026819
  },
  {
    "id": "226",
    "titleKey": "how_use_it",
    "descriptionKey": "other_barriers_content_2",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=1",
    "params": {
      "methodId": 8,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/other_barriers.png"
    },
    "expandedItemId": "1",
    "timestamp": 1751739028803
  },
  {
    "id": "227",
    "titleKey": "pregnancy_prevention_effectiveness",
    "descriptionKey": "other_barriers_content_3",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=2",
    "params": {
      "methodId": 8,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/other_barriers.png"
    },
    "expandedItemId": "2",
    "timestamp": 1751739030676
  },
  {
    "id": "228",
    "titleKey": "positive_negative_effect",
    "descriptionKey": "other_barriers_content_4",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=3",
    "params": {
      "methodId": 8,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/other_barriers.png"
    },
    "expandedItemId": "3",
    "timestamp": 1751739032827
  },
  {
    "id": "229",
    "titleKey": "how_where_get_it",
    "descriptionKey": "other_barriers_content_5",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=4",
    "params": {
      "methodId": 8,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/other_barriers.png"
    },
    "expandedItemId": "4",
    "timestamp": 1751739036997
  },
  {
    "id": "230",
    "titleKey": "who_shouldnt_use_it_masc",
    "descriptionKey": "other_barriers_content_6",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=5",
    "params": {
      "methodId": 8,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/other_barriers.png"
    },
    "expandedItemId": "5",
    "timestamp": 1751739044689
  },
  {
    "id": "231",
    "titleKey": "more_information",
    "descriptionKey": "other_barriers_content_7",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=6",
    "params": {
      "methodId": 8,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/other_barriers.png"
    },
    "expandedItemId": "6",
    "timestamp": 1751739046764
  },
  {
    "id": "232",
    "titleKey": "condom",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]",
    "params": {
      "methodId": 9,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/condom.png"
    },
    "timestamp": 1751739083107
  },
  {
    "id": "233",
    "titleKey": "what_is_it",
    "descriptionKey": "condom_content_1",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=0",
    "params": {
      "methodId": 9,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/condom.png"
    },
    "expandedItemId": "0",
    "timestamp": 1751739085124
  },
  {
    "id": "234",
    "titleKey": "how_use_it",
    "descriptionKey": "condom_content_2",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=1",
    "params": {
      "methodId": 9,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/condom.png"
    },
    "expandedItemId": "1",
    "timestamp": 1751739092066
  },
  {
    "id": "235",
    "titleKey": "pregnancy_prevention_effectiveness",
    "descriptionKey": "condom_content_3",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=2",
    "params": {
      "methodId": 9,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/condom.png"
    },
    "expandedItemId": "2",
    "timestamp": 1751739094810
  },
  {
    "id": "236",
    "titleKey": "positive_negative_effect",
    "descriptionKey": "condom_content_4",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=3",
    "params": {
      "methodId": 9,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/condom.png"
    },
    "expandedItemId": "3",
    "timestamp": 1751739096889
  },
  {
    "id": "237",
    "titleKey": "how_where_get_it",
    "descriptionKey": "condom_content_5",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=4",
    "params": {
      "methodId": 9,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/condom.png"
    },
    "expandedItemId": "4",
    "timestamp": 1751739098932
  },
  {
    "id": "238",
    "titleKey": "who_shouldnt_use_it_masc",
    "descriptionKey": "condom_content_6",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=5",
    "params": {
      "methodId": 9,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/condom.png"
    },
    "expandedItemId": "5",
    "timestamp": 1751739100584
  },
  {
    "id": "239",
    "titleKey": "more_information",
    "descriptionKey": "condom_content_7",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=6",
    "params": {
      "methodId": 9,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/condom.png"
    },
    "expandedItemId": "6",
    "timestamp": 1751739102748
  },
  {
    "id": "240",
    "titleKey": "pull_out",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]",
    "params": {
      "methodId": 10,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/pull_out.png"
    },
    "timestamp": 1751739504083
  },
  {
    "id": "241",
    "titleKey": "what_is_it",
    "descriptionKey": "pull_out_content_1",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=0",
    "params": {
      "methodId": 10,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/pull_out.png"
    },
    "expandedItemId": "0",
    "timestamp": 1751739506467
  },
  {
    "id": "242",
    "titleKey": "how_use_it",
    "descriptionKey": "pull_out_content_2",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=1",
    "params": {
      "methodId": 10,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/pull_out.png"
    },
    "expandedItemId": "1",
    "timestamp": 1751739508469
  },
  {
    "id": "243",
    "titleKey": "pregnancy_prevention_effectiveness",
    "descriptionKey": "pull_out_content_3",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=2",
    "params": {
      "methodId": 10,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/pull_out.png"
    },
    "expandedItemId": "2",
    "timestamp": 1751739510075
  },
  {
    "id": "244",
    "titleKey": "positive_negative_effect",
    "descriptionKey": "pull_out_content_4",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=3",
    "params": {
      "methodId": 10,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/pull_out.png"
    },
    "expandedItemId": "3",
    "timestamp": 1751739512243
  },
  {
    "id": "245",
    "titleKey": "who_shouldnt_use_it_masc",
    "descriptionKey": "pull_out_content_5",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=4",
    "params": {
      "methodId": 10,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/pull_out.png"
    },
    "expandedItemId": "4",
    "timestamp": 1751739514597
  },
  {
    "id": "246",
    "titleKey": "more_information",
    "descriptionKey": "pull_out_content_6",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=5",
    "params": {
      "methodId": 10,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/pull_out.png"
    },
    "expandedItemId": "5",
    "timestamp": 1751739516533
  },
  {
    "id": "247",
    "titleKey": "tubes_tied",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]",
    "params": {
      "methodId": 11,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/trompes.png"
    },
    "timestamp": 1751739522681
  },
  {
    "id": "248",
    "titleKey": "what_is_it",
    "descriptionKey": "tubes_tied_content_1",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=0",
    "params": {
      "methodId": 11,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/trompes.png"
    },
    "expandedItemId": "0",
    "timestamp": 1751739524532
  },
  {
    "id": "249",
    "titleKey": "how_use_it",
    "descriptionKey": "tubes_tied_content_2",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=1",
    "params": {
      "methodId": 11,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/trompes.png"
    },
    "expandedItemId": "1",
    "timestamp": 1751739526710
  },
  {
    "id": "250",
    "titleKey": "pregnancy_prevention_effectiveness",
    "descriptionKey": "tubes_tied_content_3",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=2",
    "params": {
      "methodId": 11,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/trompes.png"
    },
    "expandedItemId": "2",
    "timestamp": 1751739528621
  },
  {
    "id": "251",
    "titleKey": "positive_negative_effect",
    "descriptionKey": "tubes_tied_content_4",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=3",
    "params": {
      "methodId": 11,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/trompes.png"
    },
    "expandedItemId": "3",
    "timestamp": 1751739530758
  },
  {
    "id": "252",
    "titleKey": "how_where_get_it",
    "descriptionKey": "tubes_tied_content_5",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=4",
    "params": {
      "methodId": 11,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/trompes.png"
    },
    "expandedItemId": "4",
    "timestamp": 1751739532819
  },
  {
    "id": "253",
    "titleKey": "who_shouldnt_use_it_masc",
    "descriptionKey": "tubes_tied_content_6",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=5",
    "params": {
      "methodId": 11,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/trompes.png"
    },
    "expandedItemId": "5",
    "timestamp": 1751739534787
  },
  {
    "id": "254",
    "titleKey": "more_information",
    "descriptionKey": "tubes_tied_content_7",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=6",
    "params": {
      "methodId": 11,
      "backTitle": "back_button",
      "mainImage": "@/src/assets/images/trompes.png"
    },
    "expandedItemId": "6",
    "timestamp": 1751739537161
  },
  {
    "id": "255",
    "titleKey": "rhythm",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]",
    "params": {
      "methodId": 12,
      "backTitle": "back_button",
      "mainImage": "@/src/assets/images/observation.png"
    },
    "timestamp": 1751739546760
  },
  {
    "id": "256",
    "titleKey": "what_is_it",
    "descriptionKey": "rhythm_content_1",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=0",
    "params": {
      "methodId": 12,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/observation.png"
    },
    "expandedItemId": "0",
    "timestamp": 1751739548398
  },
  {
    "id": "257",
    "titleKey": "how_use_it",
    "descriptionKey": "rhythm_content_2",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=1",
    "params": {
      "methodId": 12,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/observation.png"
    },
    "expandedItemId": "1",
    "timestamp": 1751739550655
  },
  {
    "id": "258",
    "titleKey": "pregnancy_prevention_effectiveness",
    "descriptionKey": "rhythm_content_3",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=2",
    "params": {
      "methodId": 12,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/observation.png"
    },
    "expandedItemId": "2",
    "timestamp": 1751739552983
  },
  {
    "id": "259",
    "titleKey": "positive_negative_effect",
    "descriptionKey": "rhythm_content_4",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=3",
    "params": {
      "methodId": 12,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/observation.png"
    },
    "expandedItemId": "3",
    "timestamp": 1751739555177
  },
  {
    "id": "260",
    "titleKey": "who_shouldnt_use_it_masc",
    "descriptionKey": "rhythm_content_5",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=4",
    "params": {
      "methodId": 12,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/observation.png"
    },
    "expandedItemId": "4",
    "timestamp": 1751739613701
  },
  {
    "id": "261",
    "titleKey": "more_information",
    "descriptionKey": "rhythm_content_6",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]?expandedItemId=5",
    "params": {
      "methodId": 12,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/observation.png"
    },
    "expandedItemId": "5",
    "timestamp": 1751739615565
  },
  {
    "id": "262",
    "titleKey": "contraception",
    "descriptionKey": "contraception_content",
    "route": "/(tabs)/info/[categories]/contraception",
    "params": {
      "headerTitle": "contraception",
      "title": "contraception",
      "introduction": {
        "text": "contraception_content",
        "image": "@/assets/images/contraceptionIcon.png"
      },
      "sections": [
        {
          "id": 1,
          "title": "compare_methods",
          "content": [
            {}
          ],
          "route": "/(tabs)/info/[categories]/contraception/compare-methods"
        },
        {
          "id": 2,
          "title": "method_information",
          "content": [
            {}
          ],
          "route": "/(tabs)/info/[categories]/contraception/method-info",
          "details": {
            "headerTitle": "contraception",
            "sectionTitle": "method_information",
            "image": "@/assets/images/contraceptionIcon.png",
            "products": [
              {
                "id": 1,
                "title": "iud",
                "image": "@/assets/images/diu.png",
                "details": {
                  "subSections": [
                    {
                      "id": 1,
                      "title": "what_is_it",
                      "content": "iud_content_1",
                      "isExpandable": true
                    },
                    {
                      "id": 2,
                      "title": "how_use_it",
                      "content": "iud_content_2",
                      "isExpandable": true
                    },
                    {
                      "id": 3,
                      "title": "pregnancy_prevention_effectiveness",
                      "content": "iud_content_3",
                      "isExpandable": true
                    },
                    {
                      "id": 4,
                      "title": "positive_negative_effect",
                      "content": "iud_content_4",
                      "isExpandable": true
                    },
                    {
                      "id": 5,
                      "title": "how_where_get_it",
                      "content": "iud_content_5",
                      "isExpandable": true
                    },
                    {
                      "id": 6,
                      "title": "who_shouldnt_use_it_masc",
                      "content": "iud_content_6",
                      "isExpandable": true
                    },
                    {
                      "id": 7,
                      "title": "more_information",
                      "content": "iud_content_7",
                      "isExpandable": true
                    }
                  ],
                  "source": "bedsider_association"
                }
              },
              {
                "id": 2,
                "title": "copper_uid",
                "image": "@/assets/images/copper_diu.png",
                "details": {
                  "subSections": [
                    {
                      "id": 1,
                      "title": "what_is_it",
                      "content": "copper_uid_content_1",
                      "isExpandable": true
                    },
                    {
                      "id": 2,
                      "title": "how_use_it",
                      "content": "copper_uid_content_2",
                      "isExpandable": true
                    },
                    {
                      "id": 3,
                      "title": "pregnancy_prevention_effectiveness",
                      "content": "copper_uid_content_3",
                      "isExpandable": true
                    },
                    {
                      "id": 4,
                      "title": "positive_negative_effect",
                      "content": "copper_uid_content_4",
                      "isExpandable": true
                    },
                    {
                      "id": 5,
                      "title": "how_where_get_it",
                      "content": "copper_uid_content_5",
                      "isExpandable": true
                    },
                    {
                      "id": 6,
                      "title": "who_shouldnt_use_it_masc",
                      "content": "copper_uid_content_6",
                      "isExpandable": true
                    },
                    {
                      "id": 7,
                      "title": "more_information",
                      "content": "copper_uid_content_7",
                      "isExpandable": true
                    }
                  ],
                  "source": "bedsider_association"
                }
              },
              {
                "id": 3,
                "title": "implant",
                "image": "@/assets/images/implante.png",
                "details": {
                  "subSections": [
                    {
                      "id": 1,
                      "title": "what_is_it",
                      "content": "implant_content_1",
                      "isExpandable": true
                    },
                    {
                      "id": 2,
                      "title": "how_use_it",
                      "content": "implant_content_2",
                      "isExpandable": true
                    },
                    {
                      "id": 3,
                      "title": "pregnancy_prevention_effectiveness",
                      "content": "implant_content_3",
                      "isExpandable": true
                    },
                    {
                      "id": 4,
                      "title": "positive_negative_effect",
                      "content": "implant_content_4",
                      "isExpandable": true
                    },
                    {
                      "id": 5,
                      "title": "how_where_get_it",
                      "content": "implant_content_5",
                      "isExpandable": true
                    },
                    {
                      "id": 6,
                      "title": "who_shouldnt_use_it_masc",
                      "content": "implant_content_6",
                      "isExpandable": true
                    },
                    {
                      "id": 7,
                      "title": "more_information",
                      "content": "implant_content_7",
                      "isExpandable": true
                    }
                  ],
                  "source": "bedsider_association"
                }
              },
              {
                "id": 4,
                "title": "shot",
                "image": "@/assets/images/shot.png",
                "details": {
                  "subSections": [
                    {
                      "id": 1,
                      "title": "what_is_it",
                      "content": "shot_content_1",
                      "isExpandable": true
                    },
                    {
                      "id": 2,
                      "title": "how_use_it",
                      "content": "shot_content_2",
                      "isExpandable": true
                    },
                    {
                      "id": 3,
                      "title": "pregnancy_prevention_effectiveness",
                      "content": "shot_content_3",
                      "isExpandable": true
                    },
                    {
                      "id": 4,
                      "title": "positive_negative_effect",
                      "content": "shot_content_4",
                      "isExpandable": true
                    },
                    {
                      "id": 5,
                      "title": "how_where_get_it",
                      "content": "shot_content_5",
                      "isExpandable": true
                    },
                    {
                      "id": 6,
                      "title": "who_shouldnt_use_it_masc",
                      "content": "shot_content_6",
                      "isExpandable": true
                    }
                  ],
                  "source": "bedsider_association"
                }
              },
              {
                "id": 5,
                "title": "patch",
                "image": "@/assets/images/path.png",
                "details": {
                  "subSections": [
                    {
                      "id": 1,
                      "title": "what_is_it",
                      "content": "patch_content_1",
                      "isExpandable": true
                    },
                    {
                      "id": 2,
                      "title": "how_use_it",
                      "content": "patch_content_2",
                      "isExpandable": true
                    },
                    {
                      "id": 3,
                      "title": "pregnancy_prevention_effectiveness",
                      "content": "patch_content_3",
                      "isExpandable": true
                    },
                    {
                      "id": 4,
                      "title": "positive_negative_effect",
                      "content": "patch_content_4",
                      "isExpandable": true
                    },
                    {
                      "id": 5,
                      "title": "how_where_get_it",
                      "content": "patch_content_5",
                      "isExpandable": true
                    },
                    {
                      "id": 6,
                      "title": "who_shouldnt_use_it_masc",
                      "content": "patch_content_6",
                      "isExpandable": true
                    },
                    {
                      "id": 7,
                      "title": "more_information",
                      "content": "patch_content_7",
                      "isExpandable": true
                    }
                  ],
                  "source": "bedsider_association"
                }
              },
              {
                "id": 6,
                "title": "pill",
                "image": "@/assets/images/pill.png",
                "details": {
                  "subSections": [
                    {
                      "id": 1,
                      "title": "what_is_it",
                      "content": "pill_content_1",
                      "isExpandable": true
                    },
                    {
                      "id": 2,
                      "title": "how_use_it",
                      "content": "pill_content_2",
                      "isExpandable": true
                    },
                    {
                      "id": 3,
                      "title": "pregnancy_prevention_effectiveness",
                      "content": "pill_content_3",
                      "isExpandable": true
                    },
                    {
                      "id": 4,
                      "title": "positive_negative_effect",
                      "content": "pill_content_4",
                      "isExpandable": true
                    },
                    {
                      "id": 5,
                      "title": "how_where_get_it",
                      "content": "pill_content_5",
                      "isExpandable": true
                    },
                    {
                      "id": 6,
                      "title": "who_shouldnt_use_it_masc",
                      "content": "pill_content_6",
                      "isExpandable": true
                    },
                    {
                      "id": 7,
                      "title": "more_information",
                      "content": "pill_content_7",
                      "isExpandable": true
                    }
                  ],
                  "source": "bedsider_association"
                }
              },
              {
                "id": 7,
                "title": "ring",
                "image": "@/assets/images/ring.png",
                "details": {
                  "subSections": [
                    {
                      "id": 1,
                      "title": "what_is_it",
                      "content": "ring_content_1",
                      "isExpandable": true
                    },
                    {
                      "id": 2,
                      "title": "how_use_it",
                      "content": "ring_content_2",
                      "isExpandable": true
                    },
                    {
                      "id": 3,
                      "title": "pregnancy_prevention_effectiveness",
                      "content": "ring_content_3",
                      "isExpandable": true
                    },
                    {
                      "id": 4,
                      "title": "positive_negative_effect",
                      "content": "ring_content_4",
                      "isExpandable": true
                    },
                    {
                      "id": 5,
                      "title": "how_where_get_it",
                      "content": "ring_content_5",
                      "isExpandable": true
                    },
                    {
                      "id": 6,
                      "title": "who_shouldnt_use_it_masc",
                      "content": "ring_content_6",
                      "isExpandable": true
                    },
                    {
                      "id": 7,
                      "title": "more_information",
                      "content": "ring_content_7",
                      "isExpandable": true
                    }
                  ],
                  "source": "bedsider_association"
                }
              },
              {
                "id": 8,
                "title": "other_barriers",
                "image": "@/assets/images/other_barriers.png",
                "details": {
                  "subSections": [
                    {
                      "id": 1,
                      "title": "what_is_it",
                      "content": "other_barriers_content_1",
                      "isExpandable": true
                    },
                    {
                      "id": 2,
                      "title": "how_use_it",
                      "content": "other_barriers_content_2",
                      "isExpandable": true
                    },
                    {
                      "id": 3,
                      "title": "pregnancy_prevention_effectiveness",
                      "content": "other_barriers_content_3",
                      "isExpandable": true
                    },
                    {
                      "id": 4,
                      "title": "positive_negative_effect",
                      "content": "other_barriers_content_4",
                      "isExpandable": true
                    },
                    {
                      "id": 5,
                      "title": "how_where_get_it",
                      "content": "other_barriers_content_5",
                      "isExpandable": true
                    },
                    {
                      "id": 6,
                      "title": "who_shouldnt_use_it_masc",
                      "content": "other_barriers_content_6",
                      "isExpandable": true
                    },
                    {
                      "id": 7,
                      "title": "more_information",
                      "content": "other_barriers_content_7",
                      "isExpandable": true
                    }
                  ],
                  "source": "bedsider_association"
                }
              },
              {
                "id": 9,
                "title": "condom",
                "image": "@/assets/images/condom.png",
                "details": {
                  "subSections": [
                    {
                      "id": 1,
                      "title": "what_is_it",
                      "content": "condom_content_1",
                      "isExpandable": true
                    },
                    {
                      "id": 2,
                      "title": "how_use_it",
                      "content": "condom_content_2",
                      "isExpandable": true
                    },
                    {
                      "id": 3,
                      "title": "pregnancy_prevention_effectiveness",
                      "content": "condom_content_3",
                      "isExpandable": true
                    },
                    {
                      "id": 4,
                      "title": "positive_negative_effect",
                      "content": "condom_content_4",
                      "isExpandable": true
                    },
                    {
                      "id": 5,
                      "title": "how_where_get_it",
                      "content": "condom_content_5",
                      "isExpandable": true
                    },
                    {
                      "id": 6,
                      "title": "who_shouldnt_use_it_masc",
                      "content": "condom_content_6",
                      "isExpandable": true
                    },
                    {
                      "id": 7,
                      "title": "more_information",
                      "content": "condom_content_7",
                      "isExpandable": true
                    }
                  ],
                  "source": "bedsider_association"
                }
              },
              {
                "id": 10,
                "title": "pull_out",
                "image": "@/assets/images/pull_out.png",
                "details": {
                  "subSections": [
                    {
                      "id": 1,
                      "title": "what_is_it",
                      "content": "pull_out_content_1",
                      "isExpandable": true
                    },
                    {
                      "id": 2,
                      "title": "how_use_it",
                      "content": "pull_out_content_2",
                      "isExpandable": true
                    },
                    {
                      "id": 3,
                      "title": "pregnancy_prevention_effectiveness",
                      "content": "pull_out_content_3",
                      "isExpandable": true
                    },
                    {
                      "id": 4,
                      "title": "positive_negative_effect",
                      "content": "pull_out_content_4",
                      "isExpandable": true
                    },
                    {
                      "id": 5,
                      "title": "who_shouldnt_use_it_masc",
                      "content": "pull_out_content_5",
                      "isExpandable": true
                    },
                    {
                      "id": 6,
                      "title": "more_information",
                      "content": "pull_out_content_6",
                      "isExpandable": true
                    }
                  ],
                  "source": "bedsider_association"
                }
              },
              {
                "id": 11,
                "title": "tubes_tied",
                "image": "@/assets/images/trompes.png",
                "details": {
                  "subSections": [
                    {
                      "id": 1,
                      "title": "what_is_it",
                      "content": "tubes_tied_content_1",
                      "isExpandable": true
                    },
                    {
                      "id": 2,
                      "title": "how_use_it",
                      "content": "tubes_tied_content_2",
                      "isExpandable": true
                    },
                    {
                      "id": 3,
                      "title": "pregnancy_prevention_effectiveness",
                      "content": "tubes_tied_content_3",
                      "isExpandable": true
                    },
                    {
                      "id": 4,
                      "title": "positive_negative_effect",
                      "content": "tubes_tied_content_4",
                      "isExpandable": true
                    },
                    {
                      "id": 5,
                      "title": "how_where_get_it",
                      "content": "tubes_tied_content_5",
                      "isExpandable": true
                    },
                    {
                      "id": 6,
                      "title": "who_shouldnt_use_it_masc",
                      "content": "tubes_tied_content_6",
                      "isExpandable": true
                    },
                    {
                      "id": 7,
                      "title": "more_information",
                      "content": "tubes_tied_content_7",
                      "isExpandable": true
                    }
                  ],
                  "source": "bedsider_association"
                }
              },
              {
                "id": 12,
                "title": "rhythm",
                "image": "@/assets/images/observation.png",
                "details": {
                  "subSections": [
                    {
                      "id": 1,
                      "title": "what_is_it",
                      "content": "rhythm_content_1",
                      "isExpandable": true
                    },
                    {
                      "id": 2,
                      "title": "how_use_it",
                      "content": "rhythm_content_2",
                      "isExpandable": true
                    },
                    {
                      "id": 3,
                      "title": "pregnancy_prevention_effectiveness",
                      "content": "rhythm_content_3",
                      "isExpandable": true
                    },
                    {
                      "id": 4,
                      "title": "positive_negative_effect",
                      "content": "rhythm_content_4",
                      "isExpandable": true
                    },
                    {
                      "id": 5,
                      "title": "who_shouldnt_use_it_masc",
                      "content": "rhythm_content_5",
                      "isExpandable": true
                    },
                    {
                      "id": 6,
                      "title": "more_information",
                      "content": "rhythm_content_6",
                      "isExpandable": true
                    }
                  ],
                  "source": "bedsider_association"
                }
              },
              {
                "id": 13,
                "title": "practicing_abstinence",
                "image": "@/assets/images/abstinence.png",
                "details": {
                  "description": "practicing_abstinence_content",
                  "source": "bedsider_association"
                }
              }
            ]
          }
        },
        {
          "id": 3,
          "title": "i_had_unprotected_sex",
          "content": [
            {}
          ],
          "route": "/(tabs)/info/[categories]/menstruation/symptom-management",
          "details": {
            "headerTitle": "i_had_unprotected_sex",
            "sectionTitle": "i_had_unprotected_sex",
            "image": "@/assets/images/contraceptionIcon.png",
            "description": "emergency_contraception",
            "subSections": [
              {
                "id": 1,
                "title": "learn_ec",
                "content": "emergency_contraception_content_1",
                "isExpandable": false,
                "image": {
                  "source": "@/assets/images/contraceptionIcon.png",
                  "caption": "learn_ec"
                },
                "details": {
                  "headerTitle": "contraception",
                  "sectionTitle": "learn_ec",
                  "image": "@/assets/images/contraceptionIcon.png",
                  "subSections": [
                    {
                      "id": 1,
                      "title": "what_is_it",
                      "content": "learn_ec_content_1",
                      "isExpandable": true
                    },
                    {
                      "id": 2,
                      "title": "what_kinds_are_there",
                      "content": "learn_ec_content_2",
                      "isExpandable": true
                    },
                    {
                      "id": 3,
                      "title": "when_use_it",
                      "content": "learn_ec_content_3",
                      "isExpandable": true
                    },
                    {
                      "id": 4,
                      "title": "how_does_it_work",
                      "content": "learn_ec_content_4",
                      "isExpandable": true
                    },
                    {
                      "id": 5,
                      "title": "positive_negative_effect",
                      "content": "learn_ec_content_5",
                      "isExpandable": true
                    },
                    {
                      "id": 6,
                      "title": "how_where_get_it",
                      "content": "learn_ec_content_6",
                      "isExpandable": true
                    },
                    {
                      "id": 7,
                      "title": "are_they_safe",
                      "content": "learn_ec_content_7",
                      "isExpandable": true
                    },
                    {
                      "id": 8,
                      "title": "who_shouldnt_use_it_masc",
                      "content": "learn_ec_content_8",
                      "isExpandable": true
                    }
                  ]
                }
              },
              {
                "id": 2,
                "title": "stis",
                "content": "sti_short_info",
                "isExpandable": false,
                "image": {
                  "source": "@/assets/images/stisIcon.png",
                  "caption": "concerned_sti_hiv"
                },
                "details": {
                  "headerTitle": "back_button",
                  "sectionTitle": "concerned_sti_hiv",
                  "image": "@/assets/images/stisIcon.png",
                  "description": "stis_description",
                  "subSections": [
                    {
                      "id": 1,
                      "title": "sti_short_info",
                      "content": "sti_short_info",
                      "isExpandable": true
                    },
                    {
                      "id": 2,
                      "title": "preventing_sti",
                      "content": "sti_short_info",
                      "isExpandable": true
                    },
                    {
                      "id": 3,
                      "title": "getting_tested",
                      "content": "sti_short_info",
                      "isExpandable": true
                    },
                    {
                      "id": 4,
                      "title": "talking_to_partner",
                      "content": "sti_short_info",
                      "isExpandable": true
                    },
                    {
                      "id": 5,
                      "title": "stis_faqs",
                      "content": "sti_short_info",
                      "isExpandable": true
                    }
                  ]
                }
              },
              {
                "id": 3,
                "title": "concerned_pregnancy",
                "content": "concerned_pregnancy",
                "isExpandable": false,
                "image": {
                  "source": "@/assets/images/contraceptionIcon.png",
                  "caption": "concerned_pregnancy"
                },
                "details": {
                  "headerTitle": "contraception",
                  "sectionTitle": "concerned_pregnancy",
                  "image": "@/assets/images/contraceptionIcon.png"
                }
              }
            ]
          }
        },
        {
          "id": 4,
          "title": "preparing_for_clinic",
          "content": [
            {}
          ],
          "route": "/(tabs)/info/[categories]/contraception/preparing-for-clinic"
        },
        {
          "id": 5,
          "title": "talking_about_contraception",
          "content": [
            {}
          ],
          "route": "/(tabs)/info/[categories]/contraception/taking-about-contraception"
        },
        {
          "id": 6,
          "title": "coercion",
          "content": [
            {}
          ],
          "route": "/(tabs)/info/[categories]/contraception/coercion"
        },
        {
          "id": 7,
          "title": "what_if_no_method_works",
          "content": [
            {}
          ],
          "route": "/(tabs)/info/[categories]/contraception/what-if-no-method-works"
        },
        {
          "id": 8,
          "title": "resources",
          "content": [
            {}
          ],
          "route": "/(tabs)/info/[categories]/contraception/resources"
        }
      ]
    },
    "timestamp": 1751740371868
  },
  {
    "id": "263",
    "titleKey": "practicing_abstinence",
    "descriptionKey": "practicing_abstinence_content",
    "route": "/(tabs)/info/[categories]/contraception/compare-methods/[method]",
    "params": {
      "methodId": 13,
      "backTitle": "back_button",
      "mainImage": "@/assets/images/abstinence.png"
    },
    "timestamp": 1751740399081
  },
  {
    "id": "264",
    "titleKey": "i_had_unprotected_sex",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/contraception/unprotected-sex",
    "params": {
      "type": "unprotected_sex",
      "headerTitle": "i_had_unprotected_sex",
      "mainImage": "@/assets/images/contraceptionIcon.png",
      "items": [
        {
          "id": 1,
          "title": "learn_ec",
          "route": "/(tabs)/info/[categories]/menstruation/symptom-management",
          "params": {
            "headerTitle": "contraception",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/contraceptionIcon.png",
            "items": [
              {
                "id": 1,
                "title": "what_is_it",
                "isExpandable": true,
                "content": "learn_ec_content_1"
              },
              {
                "id": 2,
                "title": "what_kinds_are_there",
                "isExpandable": true,
                "content": "learn_ec_content_2"
              },
              {
                "id": 3,
                "title": "when_use_it",
                "isExpandable": true,
                "content": "learn_ec_content_3"
              },
              {
                "id": 4,
                "title": "how_does_it_work",
                "isExpandable": true,
                "content": "learn_ec_content_4"
              },
              {
                "id": 5,
                "title": "positive_negative_effect",
                "isExpandable": true,
                "content": "learn_ec_content_5"
              },
              {
                "id": 6,
                "title": "how_where_get_it",
                "isExpandable": true,
                "content": "learn_ec_content_6"
              },
              {
                "id": 7,
                "title": "are_they_safe",
                "isExpandable": true,
                "content": "learn_ec_content_7"
              },
              {
                "id": 8,
                "title": "who_shouldnt_use_it_masc",
                "isExpandable": true,
                "content": "learn_ec_content_8"
              }
            ]
          }
        },
        {
          "id": 2,
          "title": "stis",
          "route": "/(tabs)/info/[categories]/menstruation/symptom-management",
          "params": {
            "headerTitle": "back_button",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/stisIcon.png",
            "description": "stis_description",
            "items": [
              {
                "id": 1,
                "title": "sti_short_info",
                "isExpandable": false,
                "route": "/(tabs)/info/[categories]/stis"
              },
              {
                "id": 2,
                "title": "preventing_sti",
                "isExpandable": false,
                "route": "/(tabs)/info/[categories]/menstruation/resources",
                "routeParams": {
                  "headerTitle": "preventing_sti",
                  "backTitle": "back_button",
                  "mainImage": "@/assets/images/stisIcon.png",
                  "description": "preventing_sti_content",
                  "source": "Centers for Disease Control"
                }
              },
              {
                "id": 3,
                "title": "getting_tested",
                "isExpandable": false,
                "route": "/(tabs)/info/[categories]/menstruation/resources",
                "routeParams": {
                  "headerTitle": "getting_tested",
                  "backTitle": "back_button",
                  "mainImage": "@/assets/images/stisIcon.png",
                  "description": "getting_tested_content",
                  "links": [
                    {
                      "text": "el sitio web de CDC",
                      "url": "https://www.cdc.gov/std/healthcomm/fact_sheets.htm"
                    },
                    {
                      "text": "Completa este simple test de Planned Parenthood",
                      "url": "https://tools.plannedparenthood.org/std/intro"
                    },
                    {
                      "text": "the CDC website",
                      "url": "https://www.cdc.gov/std/healthcomm/fact_sheets.htm"
                    },
                    {
                      "text": "Take this simple quiz from Planned Parenthood",
                      "url": "https://www.aafp.org/afp/2004/0201/p1099.html"
                    }
                  ]
                }
              },
              {
                "id": 4,
                "title": "talking_to_partner",
                "isExpandable": false,
                "route": "/(tabs)/info/[categories]/menstruation/resources",
                "routeParams": {
                  "headerTitle": "talking_to_partner",
                  "backTitle": "back_button",
                  "mainImage": "@/assets/images/stisIcon.png",
                  "description": "talking_to_partner_content",
                  "source": "Get Yourself Tested Campaign"
                }
              },
              {
                "id": 5,
                "title": "stis_faqs",
                "isExpandable": false,
                "route": "/(tabs)/info/[categories]/menstruation/resources",
                "routeParams": {
                  "headerTitle": "stis_faqs",
                  "backTitle": "back_button",
                  "mainImage": "@/assets/images/stisIcon.png",
                  "description": "stis_faqs_content",
                  "items": [
                    {
                      "id": 1,
                      "title": "stis_faq_question_1",
                      "content": "stis_faq_answer_1",
                      "isExpandable": true
                    },
                    {
                      "id": 2,
                      "title": "stis_faq_question_2",
                      "content": "stis_faq_answer_2",
                      "isExpandable": true
                    },
                    {
                      "id": 3,
                      "title": "stis_faq_question_3",
                      "content": "stis_faq_answer_3",
                      "isExpandable": true
                    },
                    {
                      "id": 4,
                      "title": "stis_faq_question_4",
                      "content": "stis_faq_answer_4",
                      "isExpandable": true
                    }
                  ]
                }
              },
              {
                "id": 6,
                "title": "sexuality_resources",
                "isExpandable": false,
                "route": "/(tabs)/info/[categories]/menstruation/resources",
                "routeParams": {
                  "headerTitle": "sexuality_resources",
                  "backTitle": "back_button",
                  "mainImage": "@/assets/images/stisIcon.png",
                  "description": "resources_content",
                  "links": [
                    {
                      "text": "Center for Disease Control",
                      "url": "https://www.cdc.gov/std/healthcomm/fact_sheets.htm"
                    },
                    {
                      "text": "Planned Parenthood",
                      "url": "https://www.plannedparenthood.org/learn/stds-hiv-safer-sex"
                    },
                    {
                      "text": "Before Play",
                      "url": "https://vermilion.com/work/"
                    }
                  ]
                }
              }
            ]
          }
        },
        {
          "id": 3,
          "title": "concerned_pregnancy",
          "route": "/(tabs)/info/[categories]/menstruation/resources",
          "params": {
            "headerTitle": "pregnancy_options",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/pregnancyIcon.png",
            "description": "pregnancy_options_content",
            "items": [
              {
                "id": 1,
                "title": "pregnancy_parenting",
                "isExpandable": false,
                "route": "/(tabs)/info/[categories]/menstruation/resources",
                "routeParams": {
                  "headerTitle": "pregnancy_parenting",
                  "backTitle": "back_button",
                  "mainImage": "@/assets/images/pregnancyIcon.png",
                  "description": "pregnancy_parenting_content",
                  "links": [
                    {
                      "text": "National Parenting Center",
                      "url": "https://nationalparentingcenter.com/"
                    },
                    {
                      "text": "National Parent Helpline",
                      "url": "http://www.nationalparenthelpline.org/cgi-sys/suspendedpage.cgi"
                    },
                    {
                      "text": "Strong Families Network",
                      "url": "https://forwardtogether.org/programs/strong-families-network/"
                    }
                  ]
                }
              },
              {
                "id": 2,
                "title": "pregnancy_adoption",
                "isExpandable": false,
                "route": "/(tabs)/info/[categories]/menstruation/resources",
                "routeParams": {
                  "headerTitle": "pregnancy_adoption",
                  "backTitle": "back_button",
                  "mainImage": "@/assets/images/pregnancyIcon.png",
                  "description": "pregnancy_adoption_content",
                  "links": [
                    {
                      "text": "Adoption Connection",
                      "url": "https://adoptionconnection.jfcs.org/"
                    },
                    {
                      "text": "Friends in Adoption",
                      "url": "https://www.friendsinadoption.org/"
                    },
                    {
                      "text": "Pact: An Adoption Alliance",
                      "url": "https://pactadopt.org/"
                    },
                    {
                      "text": "Open Adoption & Family Services",
                      "url": "https://openadopt.org/"
                    },
                    {
                      "text": "Adoptions Together",
                      "url": "https://pathsforfamilies.org/"
                    },
                    {
                      "text": "Choice Network",
                      "url": "https://justchoice.org/"
                    },
                    {
                      "text": "aquí",
                      "url": "https://adoptionconnection.jfcs.org/adoption-stories/"
                    }
                  ]
                }
              },
              {
                "id": 3,
                "title": "pregnancy_abortion",
                "isExpandable": false,
                "route": "/(tabs)/info/[categories]/menstruation/resources",
                "routeParams": {
                  "headerTitle": "pregnancy_abortion",
                  "backTitle": "back_button",
                  "mainImage": "@/assets/images/pregnancyIcon.png",
                  "description": "pregnancy_abortion_content"
                }
              },
              {
                "id": 4,
                "title": "pregnancy_im_unsure",
                "isExpandable": false,
                "route": "/(tabs)/info/[categories]/menstruation/resources",
                "routeParams": {
                  "headerTitle": "pregnancy_im_unsure",
                  "backTitle": "back_button",
                  "mainImage": "@/assets/images/pregnancyIcon.png",
                  "description": "pregnancy_im_unsure_content",
                  "links": [
                    {
                      "text": "Pregnancy Options Workbook",
                      "url": "https://www.pregnancyoptions.info/"
                    },
                    {
                      "text": "A Guide to Making the Right Decision for You",
                      "url": "https://5aa1b2xfmfh2e2mk03kk8rsx-wpengine.netdna-ssl.com/wp-content/uploads/pregnancy_guide_english.pdf"
                    }
                  ]
                }
              },
              {
                "id": 5,
                "title": "pregnancy_more_info",
                "isExpandable": false,
                "route": "/(tabs)/info/[categories]/menstruation/resources",
                "routeParams": {
                  "headerTitle": "pregnancy_more_info",
                  "backTitle": "back_button",
                  "mainImage": "@/assets/images/pregnancyIcon.png",
                  "description": "pregnancy_more_info_content"
                }
              }
            ]
          }
        }
      ]
    },
    "timestamp": 1751740408302
  },
  {
    "id": "265",
    "titleKey": "learn_ec",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management",
    "params": {
      "headerTitle": "learn_ec",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/contraceptionIcon.png",
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "isExpandable": true,
          "content": "learn_ec_content_1"
        },
        {
          "id": 2,
          "title": "what_kinds_are_there",
          "isExpandable": true,
          "content": "learn_ec_content_2"
        },
        {
          "id": 3,
          "title": "when_use_it",
          "isExpandable": true,
          "content": "learn_ec_content_3"
        },
        {
          "id": 4,
          "title": "how_does_it_work",
          "isExpandable": true,
          "content": "learn_ec_content_4"
        },
        {
          "id": 5,
          "title": "positive_negative_effect",
          "isExpandable": true,
          "content": "learn_ec_content_5"
        },
        {
          "id": 6,
          "title": "how_where_get_it",
          "isExpandable": true,
          "content": "learn_ec_content_6"
        },
        {
          "id": 7,
          "title": "are_they_safe",
          "isExpandable": true,
          "content": "learn_ec_content_7"
        },
        {
          "id": 8,
          "title": "who_shouldnt_use_it_masc",
          "isExpandable": true,
          "content": "learn_ec_content_8"
        }
      ]
    },
    "timestamp": 1751740410523
  },
  {
    "id": "266",
    "titleKey": "what_is_it",
    "descriptionKey": "learn_ec_content_1",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management?expandedItemId=0",
    "params": {
      "headerTitle": "contraception",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/contraceptionIcon.png",
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "isExpandable": true,
          "content": "learn_ec_content_1"
        },
        {
          "id": 2,
          "title": "what_kinds_are_there",
          "isExpandable": true,
          "content": "learn_ec_content_2"
        },
        {
          "id": 3,
          "title": "when_use_it",
          "isExpandable": true,
          "content": "learn_ec_content_3"
        },
        {
          "id": 4,
          "title": "how_does_it_work",
          "isExpandable": true,
          "content": "learn_ec_content_4"
        },
        {
          "id": 5,
          "title": "positive_negative_effect",
          "isExpandable": true,
          "content": "learn_ec_content_5"
        },
        {
          "id": 6,
          "title": "how_where_get_it",
          "isExpandable": true,
          "content": "learn_ec_content_6"
        },
        {
          "id": 7,
          "title": "are_they_safe",
          "isExpandable": true,
          "content": "learn_ec_content_7"
        },
        {
          "id": 8,
          "title": "who_shouldnt_use_it_masc",
          "isExpandable": true,
          "content": "learn_ec_content_8"
        }
      ]
    },
    "expandedItemId": "0",
    "timestamp": 1751740412587
  },
  {
    "id": "267",
    "titleKey": "what_kinds_are_there",
    "descriptionKey": "learn_ec_content_2",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management?expandedItemId=1",
    "params": {
      "headerTitle": "contraception",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/contraceptionIcon.png",
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "isExpandable": true,
          "content": "learn_ec_content_1"
        },
        {
          "id": 2,
          "title": "what_kinds_are_there",
          "isExpandable": true,
          "content": "learn_ec_content_2"
        },
        {
          "id": 3,
          "title": "when_use_it",
          "isExpandable": true,
          "content": "learn_ec_content_3"
        },
        {
          "id": 4,
          "title": "how_does_it_work",
          "isExpandable": true,
          "content": "learn_ec_content_4"
        },
        {
          "id": 5,
          "title": "positive_negative_effect",
          "isExpandable": true,
          "content": "learn_ec_content_5"
        },
        {
          "id": 6,
          "title": "how_where_get_it",
          "isExpandable": true,
          "content": "learn_ec_content_6"
        },
        {
          "id": 7,
          "title": "are_they_safe",
          "isExpandable": true,
          "content": "learn_ec_content_7"
        },
        {
          "id": 8,
          "title": "who_shouldnt_use_it_masc",
          "isExpandable": true,
          "content": "learn_ec_content_8"
        }
      ]
    },
    "expandedItemId": "1",
    "timestamp": 1751740414572
  },
  {
    "id": "268",
    "titleKey": "when_use_it",
    "descriptionKey": "learn_ec_content_3",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management?expandedItemId=2",
    "params": {
      "headerTitle": "contraception",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/contraceptionIcon.png",
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "isExpandable": true,
          "content": "learn_ec_content_1"
        },
        {
          "id": 2,
          "title": "what_kinds_are_there",
          "isExpandable": true,
          "content": "learn_ec_content_2"
        },
        {
          "id": 3,
          "title": "when_use_it",
          "isExpandable": true,
          "content": "learn_ec_content_3"
        },
        {
          "id": 4,
          "title": "how_does_it_work",
          "isExpandable": true,
          "content": "learn_ec_content_4"
        },
        {
          "id": 5,
          "title": "positive_negative_effect",
          "isExpandable": true,
          "content": "learn_ec_content_5"
        },
        {
          "id": 6,
          "title": "how_where_get_it",
          "isExpandable": true,
          "content": "learn_ec_content_6"
        },
        {
          "id": 7,
          "title": "are_they_safe",
          "isExpandable": true,
          "content": "learn_ec_content_7"
        },
        {
          "id": 8,
          "title": "who_shouldnt_use_it_masc",
          "isExpandable": true,
          "content": "learn_ec_content_8"
        }
      ]
    },
    "expandedItemId": "2",
    "timestamp": 1751740417391
  },
  {
    "id": "269",
    "titleKey": "positive_negative_effect",
    "descriptionKey": "learn_ec_content_5",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management?expandedItemId=4",
    "params": {
      "headerTitle": "contraception",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/contraceptionIcon.png",
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "isExpandable": true,
          "content": "learn_ec_content_1"
        },
        {
          "id": 2,
          "title": "what_kinds_are_there",
          "isExpandable": true,
          "content": "learn_ec_content_2"
        },
        {
          "id": 3,
          "title": "when_use_it",
          "isExpandable": true,
          "content": "learn_ec_content_3"
        },
        {
          "id": 4,
          "title": "how_does_it_work",
          "isExpandable": true,
          "content": "learn_ec_content_4"
        },
        {
          "id": 5,
          "title": "positive_negative_effect",
          "isExpandable": true,
          "content": "learn_ec_content_5"
        },
        {
          "id": 6,
          "title": "how_where_get_it",
          "isExpandable": true,
          "content": "learn_ec_content_6"
        },
        {
          "id": 7,
          "title": "are_they_safe",
          "isExpandable": true,
          "content": "learn_ec_content_7"
        },
        {
          "id": 8,
          "title": "who_shouldnt_use_it_masc",
          "isExpandable": true,
          "content": "learn_ec_content_8"
        }
      ]
    },
    "expandedItemId": "4",
    "timestamp": 1751740419676
  },
  {
    "id": "270",
    "titleKey": "how_does_it_work",
    "descriptionKey": "learn_ec_content_4",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management?expandedItemId=3",
    "params": {
      "headerTitle": "contraception",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/contraceptionIcon.png",
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "isExpandable": true,
          "content": "learn_ec_content_1"
        },
        {
          "id": 2,
          "title": "what_kinds_are_there",
          "isExpandable": true,
          "content": "learn_ec_content_2"
        },
        {
          "id": 3,
          "title": "when_use_it",
          "isExpandable": true,
          "content": "learn_ec_content_3"
        },
        {
          "id": 4,
          "title": "how_does_it_work",
          "isExpandable": true,
          "content": "learn_ec_content_4"
        },
        {
          "id": 5,
          "title": "positive_negative_effect",
          "isExpandable": true,
          "content": "learn_ec_content_5"
        },
        {
          "id": 6,
          "title": "how_where_get_it",
          "isExpandable": true,
          "content": "learn_ec_content_6"
        },
        {
          "id": 7,
          "title": "are_they_safe",
          "isExpandable": true,
          "content": "learn_ec_content_7"
        },
        {
          "id": 8,
          "title": "who_shouldnt_use_it_masc",
          "isExpandable": true,
          "content": "learn_ec_content_8"
        }
      ]
    },
    "expandedItemId": "3",
    "timestamp": 1751740421679
  },
  {
    "id": "271",
    "titleKey": "how_where_get_it",
    "descriptionKey": "learn_ec_content_6",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management?expandedItemId=5",
    "params": {
      "headerTitle": "contraception",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/contraceptionIcon.png",
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "isExpandable": true,
          "content": "learn_ec_content_1"
        },
        {
          "id": 2,
          "title": "what_kinds_are_there",
          "isExpandable": true,
          "content": "learn_ec_content_2"
        },
        {
          "id": 3,
          "title": "when_use_it",
          "isExpandable": true,
          "content": "learn_ec_content_3"
        },
        {
          "id": 4,
          "title": "how_does_it_work",
          "isExpandable": true,
          "content": "learn_ec_content_4"
        },
        {
          "id": 5,
          "title": "positive_negative_effect",
          "isExpandable": true,
          "content": "learn_ec_content_5"
        },
        {
          "id": 6,
          "title": "how_where_get_it",
          "isExpandable": true,
          "content": "learn_ec_content_6"
        },
        {
          "id": 7,
          "title": "are_they_safe",
          "isExpandable": true,
          "content": "learn_ec_content_7"
        },
        {
          "id": 8,
          "title": "who_shouldnt_use_it_masc",
          "isExpandable": true,
          "content": "learn_ec_content_8"
        }
      ]
    },
    "expandedItemId": "5",
    "timestamp": 1751740427055
  },
  {
    "id": "272",
    "titleKey": "are_they_safe",
    "descriptionKey": "learn_ec_content_7",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management?expandedItemId=6",
    "params": {
      "headerTitle": "contraception",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/contraceptionIcon.png",
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "isExpandable": true,
          "content": "learn_ec_content_1"
        },
        {
          "id": 2,
          "title": "what_kinds_are_there",
          "isExpandable": true,
          "content": "learn_ec_content_2"
        },
        {
          "id": 3,
          "title": "when_use_it",
          "isExpandable": true,
          "content": "learn_ec_content_3"
        },
        {
          "id": 4,
          "title": "how_does_it_work",
          "isExpandable": true,
          "content": "learn_ec_content_4"
        },
        {
          "id": 5,
          "title": "positive_negative_effect",
          "isExpandable": true,
          "content": "learn_ec_content_5"
        },
        {
          "id": 6,
          "title": "how_where_get_it",
          "isExpandable": true,
          "content": "learn_ec_content_6"
        },
        {
          "id": 7,
          "title": "are_they_safe",
          "isExpandable": true,
          "content": "learn_ec_content_7"
        },
        {
          "id": 8,
          "title": "who_shouldnt_use_it_masc",
          "isExpandable": true,
          "content": "learn_ec_content_8"
        }
      ]
    },
    "expandedItemId": "6",
    "timestamp": 1751740430376
  },
  {
    "id": "273",
    "titleKey": "who_shouldnt_use_it_masc",
    "descriptionKey": "learn_ec_content_8",
    "route": "/(tabs)/info/[categories]/menstruation/symptom-management?expandedItemId=7",
    "params": {
      "headerTitle": "contraception",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/contraceptionIcon.png",
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "isExpandable": true,
          "content": "learn_ec_content_1"
        },
        {
          "id": 2,
          "title": "what_kinds_are_there",
          "isExpandable": true,
          "content": "learn_ec_content_2"
        },
        {
          "id": 3,
          "title": "when_use_it",
          "isExpandable": true,
          "content": "learn_ec_content_3"
        },
        {
          "id": 4,
          "title": "how_does_it_work",
          "isExpandable": true,
          "content": "learn_ec_content_4"
        },
        {
          "id": 5,
          "title": "positive_negative_effect",
          "isExpandable": true,
          "content": "learn_ec_content_5"
        },
        {
          "id": 6,
          "title": "how_where_get_it",
          "isExpandable": true,
          "content": "learn_ec_content_6"
        },
        {
          "id": 7,
          "title": "are_they_safe",
          "isExpandable": true,
          "content": "learn_ec_content_7"
        },
        {
          "id": 8,
          "title": "who_shouldnt_use_it_masc",
          "isExpandable": true,
          "content": "learn_ec_content_8"
        }
      ]
    },
    "expandedItemId": "7",
    "timestamp": 1751740432983
  },
  {
    "id": "274",
    "titleKey": "stis",
    "descriptionKey": "stis_description",
    "route": "/(tabs)/info/[categories]/stis",
    "params": {
      "headerTitle": "stis",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/stisIcon.png",
      "description": "stis_description",
      "items": [
        {
          "id": 1,
          "title": "sti_short_info",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/stis/sti-info"
        },
        {
          "id": 2,
          "title": "preventing_sti",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/stis/preventing-sti",
          "routeParams": {
            "headerTitle": "preventing_sti",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/stisIcon.png",
            "description": "preventing_sti_content",
            "source": "Centers for Disease Control"
          }
        },
        {
          "id": 3,
          "title": "getting_tested",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/stis/getting-tested",
          "routeParams": {
            "headerTitle": "getting_tested",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/stisIcon.png",
            "description": "getting_tested_content",
            "links": [
              {
                "text": "el sitio web de CDC",
                "url": "https://www.cdc.gov/std/healthcomm/fact_sheets.htm"
              },
              {
                "text": "Completa este simple test de Planned Parenthood",
                "url": "https://tools.plannedparenthood.org/std/intro"
              },
              {
                "text": "the CDC website",
                "url": "https://www.cdc.gov/std/healthcomm/fact_sheets.htm"
              },
              {
                "text": "Take this simple quiz from Planned Parenthood",
                "url": "https://www.aafp.org/afp/2004/0201/p1099.html"
              }
            ]
          }
        },
        {
          "id": 4,
          "title": "talking_to_partner",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/stis/talking-to-partner",
          "routeParams": {
            "headerTitle": "talking_to_partner",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/stisIcon.png",
            "description": "talking_to_partner_content",
            "source": "Get Yourself Tested Campaign"
          }
        },
        {
          "id": 5,
          "title": "stis_faqs",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/stis/sti-faqs",
          "routeParams": {
            "headerTitle": "stis_faqs",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/stisIcon.png",
            "description": "stis_faqs_content",
            "items": [
              {
                "id": 1,
                "title": "stis_faq_question_1",
                "content": "stis_faq_answer_1",
                "isExpandable": true
              },
              {
                "id": 2,
                "title": "stis_faq_question_2",
                "content": "stis_faq_answer_2",
                "isExpandable": true
              },
              {
                "id": 3,
                "title": "stis_faq_question_3",
                "content": "stis_faq_answer_3",
                "isExpandable": true
              },
              {
                "id": 4,
                "title": "stis_faq_question_4",
                "content": "stis_faq_answer_4",
                "isExpandable": true
              }
            ]
          }
        },
        {
          "id": 6,
          "title": "sexuality_resources",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/stis/resources",
          "routeParams": {
            "headerTitle": "sexuality_resources",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/stisIcon.png",
            "description": "resources_content",
            "links": [
              {
                "text": "Center for Disease Control",
                "url": "https://www.cdc.gov/std/healthcomm/fact_sheets.htm"
              },
              {
                "text": "Planned Parenthood",
                "url": "https://www.plannedparenthood.org/learn/stds-hiv-safer-sex"
              },
              {
                "text": "Before Play",
                "url": "https://vermilion.com/work/"
              }
            ]
          }
        }
      ]
    },
    "timestamp": 1751740450092
  },
  {
    "id": "275",
    "titleKey": "sti_information",
    "descriptionKey": "sti_short_info",
    "route": "/(tabs)/info/[categories]/stis",
    "params": {
      "backTitle": "back_button",
      "mainImage": 14
    },
    "timestamp": 1751740453976
  },
  {
    "id": "276",
    "titleKey": "bacterial_vaginosis",
    "descriptionKey": "bacterial_vaginosis_content_1",
    "route": "/(tabs)/info/[categories]/stis/sti-types/bacterial_vaginosis",
    "params": {
      "title": "bacterial_vaginosis",
      "backTitle": "back_button",
      "content": "bacterial_vaginosis_content_1",
      "mainImage": 1,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "bacterial_vaginosis_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "bacterial_vaginosis_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "bacterial_vaginosis_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "bacterial_vaginosis_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "bacterial_vaginosis_content_5"
        }
      ]
    },
    "timestamp": 1751740456073
  },
  {
    "id": "277",
    "titleKey": "what_is_it",
    "descriptionKey": "bacterial_vaginosis_content_1",
    "route": "/(tabs)/info/[categories]/stis/sti-types/bacterial_vaginosis?expandedItemId=0",
    "params": {
      "title": "bacterial_vaginosis",
      "backTitle": "back_button",
      "content": "bacterial_vaginosis_content_1",
      "mainImage": 1,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "bacterial_vaginosis_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "bacterial_vaginosis_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "bacterial_vaginosis_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "bacterial_vaginosis_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "bacterial_vaginosis_content_5"
        }
      ]
    },
    "expandedItemId": "0",
    "timestamp": 1751740457693
  },
  {
    "id": "278",
    "titleKey": "how_do_you_get_it",
    "descriptionKey": "bacterial_vaginosis_content_2",
    "route": "/(tabs)/info/[categories]/stis/sti-types/bacterial_vaginosis?expandedItemId=1",
    "params": {
      "title": "bacterial_vaginosis",
      "backTitle": "back_button",
      "content": "bacterial_vaginosis_content_1",
      "mainImage": 1,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "bacterial_vaginosis_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "bacterial_vaginosis_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "bacterial_vaginosis_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "bacterial_vaginosis_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "bacterial_vaginosis_content_5"
        }
      ]
    },
    "expandedItemId": "1",
    "timestamp": 1751740459685
  },
  {
    "id": "279",
    "titleKey": "what_are_the_symptoms",
    "descriptionKey": "bacterial_vaginosis_content_3",
    "route": "/(tabs)/info/[categories]/stis/sti-types/bacterial_vaginosis?expandedItemId=2",
    "params": {
      "title": "bacterial_vaginosis",
      "backTitle": "back_button",
      "content": "bacterial_vaginosis_content_1",
      "mainImage": 1,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "bacterial_vaginosis_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "bacterial_vaginosis_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "bacterial_vaginosis_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "bacterial_vaginosis_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "bacterial_vaginosis_content_5"
        }
      ]
    },
    "expandedItemId": "2",
    "timestamp": 1751740461674
  },
  {
    "id": "280",
    "titleKey": "how_can_you_prevent_it",
    "descriptionKey": "bacterial_vaginosis_content_4",
    "route": "/(tabs)/info/[categories]/stis/sti-types/bacterial_vaginosis?expandedItemId=3",
    "params": {
      "title": "bacterial_vaginosis",
      "backTitle": "back_button",
      "content": "bacterial_vaginosis_content_1",
      "mainImage": 1,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "bacterial_vaginosis_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "bacterial_vaginosis_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "bacterial_vaginosis_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "bacterial_vaginosis_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "bacterial_vaginosis_content_5"
        }
      ]
    },
    "expandedItemId": "3",
    "timestamp": 1751740465005
  },
  {
    "id": "281",
    "titleKey": "how_do_you_treat_it",
    "descriptionKey": "bacterial_vaginosis_content_5",
    "route": "/(tabs)/info/[categories]/stis/sti-types/bacterial_vaginosis?expandedItemId=4",
    "params": {
      "title": "bacterial_vaginosis",
      "backTitle": "back_button",
      "content": "bacterial_vaginosis_content_1",
      "mainImage": 1,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "bacterial_vaginosis_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "bacterial_vaginosis_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "bacterial_vaginosis_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "bacterial_vaginosis_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "bacterial_vaginosis_content_5"
        }
      ]
    },
    "expandedItemId": "4",
    "timestamp": 1751740466732
  },
  {
    "id": "282",
    "titleKey": "chlamydia",
    "descriptionKey": "chlamydia_content_1",
    "route": "/(tabs)/info/[categories]/stis/sti-types/chlamydia",
    "params": {
      "title": "chlamydia",
      "backTitle": "back_button",
      "content": "chlamydia_content_1",
      "mainImage": 2,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "chlamydia_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "chlamydia_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "chlamydia_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "chlamydia_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "chlamydia_content_5"
        }
      ]
    },
    "timestamp": 1751740474428
  },
  {
    "id": "283",
    "titleKey": "what_is_it",
    "descriptionKey": "chlamydia_content_1",
    "route": "/(tabs)/info/[categories]/stis/sti-types/chlamydia?expandedItemId=0",
    "params": {
      "title": "chlamydia",
      "backTitle": "back_button",
      "content": "chlamydia_content_1",
      "mainImage": 2,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "chlamydia_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "chlamydia_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "chlamydia_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "chlamydia_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "chlamydia_content_5"
        }
      ]
    },
    "expandedItemId": "0",
    "timestamp": 1751740476186
  },
  {
    "id": "284",
    "titleKey": "how_do_you_get_it",
    "descriptionKey": "chlamydia_content_2",
    "route": "/(tabs)/info/[categories]/stis/sti-types/chlamydia?expandedItemId=1",
    "params": {
      "title": "chlamydia",
      "backTitle": "back_button",
      "content": "chlamydia_content_1",
      "mainImage": 2,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "chlamydia_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "chlamydia_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "chlamydia_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "chlamydia_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "chlamydia_content_5"
        }
      ]
    },
    "expandedItemId": "1",
    "timestamp": 1751740478189
  },
  {
    "id": "285",
    "titleKey": "what_are_the_symptoms",
    "descriptionKey": "chlamydia_content_3",
    "route": "/(tabs)/info/[categories]/stis/sti-types/chlamydia?expandedItemId=2",
    "params": {
      "title": "chlamydia",
      "backTitle": "back_button",
      "content": "chlamydia_content_1",
      "mainImage": 2,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "chlamydia_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "chlamydia_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "chlamydia_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "chlamydia_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "chlamydia_content_5"
        }
      ]
    },
    "expandedItemId": "2",
    "timestamp": 1751740480081
  },
  {
    "id": "286",
    "titleKey": "how_can_you_prevent_it",
    "descriptionKey": "chlamydia_content_4",
    "route": "/(tabs)/info/[categories]/stis/sti-types/chlamydia?expandedItemId=3",
    "params": {
      "title": "chlamydia",
      "backTitle": "back_button",
      "content": "chlamydia_content_1",
      "mainImage": 2,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "chlamydia_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "chlamydia_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "chlamydia_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "chlamydia_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "chlamydia_content_5"
        }
      ]
    },
    "expandedItemId": "3",
    "timestamp": 1751740488074
  },
  {
    "id": "287",
    "titleKey": "how_do_you_treat_it",
    "descriptionKey": "chlamydia_content_5",
    "route": "/(tabs)/info/[categories]/stis/sti-types/chlamydia?expandedItemId=4",
    "params": {
      "title": "chlamydia",
      "backTitle": "back_button",
      "content": "chlamydia_content_1",
      "mainImage": 2,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "chlamydia_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "chlamydia_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "chlamydia_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "chlamydia_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "chlamydia_content_5"
        }
      ]
    },
    "expandedItemId": "4",
    "timestamp": 1751740489943
  },
  {
    "id": "288",
    "titleKey": "herpes",
    "descriptionKey": "herpes_content_1",
    "route": "/(tabs)/info/[categories]/stis/sti-types/herpes",
    "params": {
      "title": "herpes",
      "backTitle": "back_button",
      "content": "herpes_content_1",
      "mainImage": 3,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "herpes_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "herpes_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "herpes_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "herpes_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "herpes_content_5"
        }
      ]
    },
    "timestamp": 1751740503020
  },
  {
    "id": "289",
    "titleKey": "what_is_it",
    "descriptionKey": "herpes_content_1",
    "route": "/(tabs)/info/[categories]/stis/sti-types/herpes?expandedItemId=0",
    "params": {
      "title": "herpes",
      "backTitle": "back_button",
      "content": "herpes_content_1",
      "mainImage": 3,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "herpes_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "herpes_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "herpes_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "herpes_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "herpes_content_5"
        }
      ]
    },
    "expandedItemId": "0",
    "timestamp": 1751740504718
  },
  {
    "id": "290",
    "titleKey": "how_do_you_get_it",
    "descriptionKey": "herpes_content_2",
    "route": "/(tabs)/info/[categories]/stis/sti-types/herpes?expandedItemId=1",
    "params": {
      "title": "herpes",
      "backTitle": "back_button",
      "content": "herpes_content_1",
      "mainImage": 3,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "herpes_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "herpes_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "herpes_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "herpes_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "herpes_content_5"
        }
      ]
    },
    "expandedItemId": "1",
    "timestamp": 1751740506392
  },
  {
    "id": "291",
    "titleKey": "what_are_the_symptoms",
    "descriptionKey": "herpes_content_3",
    "route": "/(tabs)/info/[categories]/stis/sti-types/herpes?expandedItemId=2",
    "params": {
      "title": "herpes",
      "backTitle": "back_button",
      "content": "herpes_content_1",
      "mainImage": 3,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "herpes_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "herpes_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "herpes_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "herpes_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "herpes_content_5"
        }
      ]
    },
    "expandedItemId": "2",
    "timestamp": 1751740509155
  },
  {
    "id": "292",
    "titleKey": "how_can_you_prevent_it",
    "descriptionKey": "herpes_content_4",
    "route": "/(tabs)/info/[categories]/stis/sti-types/herpes?expandedItemId=3",
    "params": {
      "title": "herpes",
      "backTitle": "back_button",
      "content": "herpes_content_1",
      "mainImage": 3,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "herpes_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "herpes_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "herpes_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "herpes_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "herpes_content_5"
        }
      ]
    },
    "expandedItemId": "3",
    "timestamp": 1751740511291
  },
  {
    "id": "293",
    "titleKey": "how_do_you_treat_it",
    "descriptionKey": "herpes_content_5",
    "route": "/(tabs)/info/[categories]/stis/sti-types/herpes?expandedItemId=4",
    "params": {
      "title": "herpes",
      "backTitle": "back_button",
      "content": "herpes_content_1",
      "mainImage": 3,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "herpes_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "herpes_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "herpes_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "herpes_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "herpes_content_5"
        }
      ]
    },
    "expandedItemId": "4",
    "timestamp": 1751740516461
  },
  {
    "id": "294",
    "titleKey": "gonorrhea",
    "descriptionKey": "gonorrhea_content_1",
    "route": "/(tabs)/info/[categories]/stis/sti-types/gonorrhea",
    "params": {
      "title": "gonorrhea",
      "backTitle": "back_button",
      "content": "gonorrhea_content_1",
      "mainImage": 4,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "gonorrhea_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "gonorrhea_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "gonorrhea_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "gonorrhea_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "gonorrhea_content_5"
        }
      ]
    },
    "timestamp": 1751740519446
  },
  {
    "id": "295",
    "titleKey": "what_is_it",
    "descriptionKey": "gonorrhea_content_1",
    "route": "/(tabs)/info/[categories]/stis/sti-types/gonorrhea?expandedItemId=0",
    "params": {
      "title": "gonorrhea",
      "backTitle": "back_button",
      "content": "gonorrhea_content_1",
      "mainImage": 4,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "gonorrhea_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "gonorrhea_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "gonorrhea_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "gonorrhea_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "gonorrhea_content_5"
        }
      ]
    },
    "expandedItemId": "0",
    "timestamp": 1751740521012
  },
  {
    "id": "296",
    "titleKey": "how_do_you_get_it",
    "descriptionKey": "gonorrhea_content_2",
    "route": "/(tabs)/info/[categories]/stis/sti-types/gonorrhea?expandedItemId=1",
    "params": {
      "title": "gonorrhea",
      "backTitle": "back_button",
      "content": "gonorrhea_content_1",
      "mainImage": 4,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "gonorrhea_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "gonorrhea_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "gonorrhea_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "gonorrhea_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "gonorrhea_content_5"
        }
      ]
    },
    "expandedItemId": "1",
    "timestamp": 1751740522605
  },
  {
    "id": "297",
    "titleKey": "what_are_the_symptoms",
    "descriptionKey": "gonorrhea_content_3",
    "route": "/(tabs)/info/[categories]/stis/sti-types/gonorrhea?expandedItemId=2",
    "params": {
      "title": "gonorrhea",
      "backTitle": "back_button",
      "content": "gonorrhea_content_1",
      "mainImage": 4,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "gonorrhea_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "gonorrhea_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "gonorrhea_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "gonorrhea_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "gonorrhea_content_5"
        }
      ]
    },
    "expandedItemId": "2",
    "timestamp": 1751740524171
  },
  {
    "id": "298",
    "titleKey": "how_can_you_prevent_it",
    "descriptionKey": "gonorrhea_content_4",
    "route": "/(tabs)/info/[categories]/stis/sti-types/gonorrhea?expandedItemId=3",
    "params": {
      "title": "gonorrhea",
      "backTitle": "back_button",
      "content": "gonorrhea_content_1",
      "mainImage": 4,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "gonorrhea_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "gonorrhea_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "gonorrhea_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "gonorrhea_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "gonorrhea_content_5"
        }
      ]
    },
    "expandedItemId": "3",
    "timestamp": 1751740527279
  },
  {
    "id": "299",
    "titleKey": "how_do_you_treat_it",
    "descriptionKey": "gonorrhea_content_5",
    "route": "/(tabs)/info/[categories]/stis/sti-types/gonorrhea?expandedItemId=4",
    "params": {
      "title": "gonorrhea",
      "backTitle": "back_button",
      "content": "gonorrhea_content_1",
      "mainImage": 4,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "gonorrhea_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "gonorrhea_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "gonorrhea_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "gonorrhea_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "gonorrhea_content_5"
        }
      ]
    },
    "expandedItemId": "4",
    "timestamp": 1751740529070
  },
  {
    "id": "300",
    "titleKey": "hiv_aids",
    "descriptionKey": "hiv_aids_content_1",
    "route": "/(tabs)/info/[categories]/stis/sti-types/hiv_aids",
    "params": {
      "title": "hiv_aids",
      "backTitle": "back_button",
      "content": "hiv_aids_content_1",
      "mainImage": 5,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "hiv_aids_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "hiv_aids_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "hiv_aids_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "hiv_aids_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "hiv_aids_content_5"
        }
      ]
    },
    "timestamp": 1751740534966
  },
  {
    "id": "301",
    "titleKey": "what_is_it",
    "descriptionKey": "hiv_aids_content_1",
    "route": "/(tabs)/info/[categories]/stis/sti-types/hiv_aids?expandedItemId=0",
    "params": {
      "title": "hiv_aids",
      "backTitle": "back_button",
      "content": "hiv_aids_content_1",
      "mainImage": 5,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "hiv_aids_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "hiv_aids_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "hiv_aids_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "hiv_aids_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "hiv_aids_content_5"
        }
      ]
    },
    "expandedItemId": "0",
    "timestamp": 1751740536726
  },
  {
    "id": "302",
    "titleKey": "how_do_you_get_it",
    "descriptionKey": "hiv_aids_content_2",
    "route": "/(tabs)/info/[categories]/stis/sti-types/hiv_aids?expandedItemId=1",
    "params": {
      "title": "hiv_aids",
      "backTitle": "back_button",
      "content": "hiv_aids_content_1",
      "mainImage": 5,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "hiv_aids_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "hiv_aids_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "hiv_aids_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "hiv_aids_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "hiv_aids_content_5"
        }
      ]
    },
    "expandedItemId": "1",
    "timestamp": 1751740538409
  },
  {
    "id": "303",
    "titleKey": "what_are_the_symptoms",
    "descriptionKey": "hiv_aids_content_3",
    "route": "/(tabs)/info/[categories]/stis/sti-types/hiv_aids?expandedItemId=2",
    "params": {
      "title": "hiv_aids",
      "backTitle": "back_button",
      "content": "hiv_aids_content_1",
      "mainImage": 5,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "hiv_aids_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "hiv_aids_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "hiv_aids_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "hiv_aids_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "hiv_aids_content_5"
        }
      ]
    },
    "expandedItemId": "2",
    "timestamp": 1751740540190
  },
  {
    "id": "304",
    "titleKey": "how_can_you_prevent_it",
    "descriptionKey": "hiv_aids_content_4",
    "route": "/(tabs)/info/[categories]/stis/sti-types/hiv_aids?expandedItemId=3",
    "params": {
      "title": "hiv_aids",
      "backTitle": "back_button",
      "content": "hiv_aids_content_1",
      "mainImage": 5,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "hiv_aids_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "hiv_aids_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "hiv_aids_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "hiv_aids_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "hiv_aids_content_5"
        }
      ]
    },
    "expandedItemId": "3",
    "timestamp": 1751740542105
  },
  {
    "id": "305",
    "titleKey": "how_do_you_treat_it",
    "descriptionKey": "hiv_aids_content_5",
    "route": "/(tabs)/info/[categories]/stis/sti-types/hiv_aids?expandedItemId=4",
    "params": {
      "title": "hiv_aids",
      "backTitle": "back_button",
      "content": "hiv_aids_content_1",
      "mainImage": 5,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "hiv_aids_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "hiv_aids_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "hiv_aids_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "hiv_aids_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "hiv_aids_content_5"
        }
      ]
    },
    "expandedItemId": "4",
    "timestamp": 1751740545966
  },
  {
    "id": "306",
    "titleKey": "hpv",
    "descriptionKey": "hpv_content_1",
    "route": "/(tabs)/info/[categories]/stis/sti-types/hpv",
    "params": {
      "title": "hpv",
      "backTitle": "back_button",
      "content": "hpv_content_1",
      "mainImage": 6,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "hpv_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "hpv_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "hpv_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "hpv_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "hpv_content_5"
        }
      ]
    },
    "timestamp": 1751740554292
  },
  {
    "id": "307",
    "titleKey": "what_is_it",
    "descriptionKey": "hpv_content_1",
    "route": "/(tabs)/info/[categories]/stis/sti-types/hpv?expandedItemId=0",
    "params": {
      "title": "hpv",
      "backTitle": "back_button",
      "content": "hpv_content_1",
      "mainImage": 6,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "hpv_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "hpv_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "hpv_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "hpv_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "hpv_content_5"
        }
      ]
    },
    "expandedItemId": "0",
    "timestamp": 1751740555943
  },
  {
    "id": "308",
    "titleKey": "how_do_you_get_it",
    "descriptionKey": "hpv_content_2",
    "route": "/(tabs)/info/[categories]/stis/sti-types/hpv?expandedItemId=1",
    "params": {
      "title": "hpv",
      "backTitle": "back_button",
      "content": "hpv_content_1",
      "mainImage": 6,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "hpv_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "hpv_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "hpv_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "hpv_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "hpv_content_5"
        }
      ]
    },
    "expandedItemId": "1",
    "timestamp": 1751740557577
  },
  {
    "id": "309",
    "titleKey": "what_are_the_symptoms",
    "descriptionKey": "hpv_content_3",
    "route": "/(tabs)/info/[categories]/stis/sti-types/hpv?expandedItemId=2",
    "params": {
      "title": "hpv",
      "backTitle": "back_button",
      "content": "hpv_content_1",
      "mainImage": 6,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "hpv_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "hpv_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "hpv_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "hpv_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "hpv_content_5"
        }
      ]
    },
    "expandedItemId": "2",
    "timestamp": 1751740559543
  },
  {
    "id": "310",
    "titleKey": "how_can_you_prevent_it",
    "descriptionKey": "hpv_content_4",
    "route": "/(tabs)/info/[categories]/stis/sti-types/hpv?expandedItemId=3",
    "params": {
      "title": "hpv",
      "backTitle": "back_button",
      "content": "hpv_content_1",
      "mainImage": 6,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "hpv_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "hpv_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "hpv_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "hpv_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "hpv_content_5"
        }
      ]
    },
    "expandedItemId": "3",
    "timestamp": 1751740562271
  },
  {
    "id": "311",
    "titleKey": "how_do_you_treat_it",
    "descriptionKey": "hpv_content_5",
    "route": "/(tabs)/info/[categories]/stis/sti-types/hpv?expandedItemId=4",
    "params": {
      "title": "hpv",
      "backTitle": "back_button",
      "content": "hpv_content_1",
      "mainImage": 6,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "hpv_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "hpv_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "hpv_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "hpv_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "hpv_content_5"
        }
      ]
    },
    "expandedItemId": "4",
    "timestamp": 1751740564934
  },
  {
    "id": "312",
    "titleKey": "syphilis",
    "descriptionKey": "syphilis_content_1",
    "route": "/(tabs)/info/[categories]/stis/sti-types/syphilis",
    "params": {
      "title": "syphilis",
      "backTitle": "back_button",
      "content": "syphilis_content_1",
      "mainImage": 7,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "syphilis_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "syphilis_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "syphilis_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "syphilis_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "syphilis_content_5"
        }
      ]
    },
    "timestamp": 1751740569999
  },
  {
    "id": "313",
    "titleKey": "what_is_it",
    "descriptionKey": "syphilis_content_1",
    "route": "/(tabs)/info/[categories]/stis/sti-types/syphilis?expandedItemId=0",
    "params": {
      "title": "syphilis",
      "backTitle": "back_button",
      "content": "syphilis_content_1",
      "mainImage": 7,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "syphilis_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "syphilis_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "syphilis_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "syphilis_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "syphilis_content_5"
        }
      ]
    },
    "expandedItemId": "0",
    "timestamp": 1751740571633
  },
  {
    "id": "314",
    "titleKey": "how_do_you_get_it",
    "descriptionKey": "syphilis_content_2",
    "route": "/(tabs)/info/[categories]/stis/sti-types/syphilis?expandedItemId=1",
    "params": {
      "title": "syphilis",
      "backTitle": "back_button",
      "content": "syphilis_content_1",
      "mainImage": 7,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "syphilis_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "syphilis_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "syphilis_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "syphilis_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "syphilis_content_5"
        }
      ]
    },
    "expandedItemId": "1",
    "timestamp": 1751740573323
  },
  {
    "id": "315",
    "titleKey": "what_are_the_symptoms",
    "descriptionKey": "syphilis_content_3",
    "route": "/(tabs)/info/[categories]/stis/sti-types/syphilis?expandedItemId=2",
    "params": {
      "title": "syphilis",
      "backTitle": "back_button",
      "content": "syphilis_content_1",
      "mainImage": 7,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "syphilis_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "syphilis_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "syphilis_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "syphilis_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "syphilis_content_5"
        }
      ]
    },
    "expandedItemId": "2",
    "timestamp": 1751740574985
  },
  {
    "id": "316",
    "titleKey": "how_can_you_prevent_it",
    "descriptionKey": "syphilis_content_4",
    "route": "/(tabs)/info/[categories]/stis/sti-types/syphilis?expandedItemId=3",
    "params": {
      "title": "syphilis",
      "backTitle": "back_button",
      "content": "syphilis_content_1",
      "mainImage": 7,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "syphilis_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "syphilis_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "syphilis_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "syphilis_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "syphilis_content_5"
        }
      ]
    },
    "expandedItemId": "3",
    "timestamp": 1751740577744
  },
  {
    "id": "317",
    "titleKey": "how_do_you_treat_it",
    "descriptionKey": "syphilis_content_5",
    "route": "/(tabs)/info/[categories]/stis/sti-types/syphilis?expandedItemId=4",
    "params": {
      "title": "syphilis",
      "backTitle": "back_button",
      "content": "syphilis_content_1",
      "mainImage": 7,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "syphilis_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "syphilis_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "syphilis_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "syphilis_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "syphilis_content_5"
        }
      ]
    },
    "expandedItemId": "4",
    "timestamp": 1751740579370
  },
  {
    "id": "318",
    "titleKey": "trichomoniasis",
    "descriptionKey": "trichomoniasis_content_1",
    "route": "/(tabs)/info/[categories]/stis/sti-types/trichomoniasis",
    "params": {
      "title": "trichomoniasis",
      "backTitle": "back_button",
      "content": "trichomoniasis_content_1",
      "mainImage": 8,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "trichomoniasis_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "trichomoniasis_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "trichomoniasis_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "trichomoniasis_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "trichomoniasis_content_5"
        }
      ]
    },
    "timestamp": 1751740587159
  },
  {
    "id": "319",
    "titleKey": "what_is_it",
    "descriptionKey": "trichomoniasis_content_1",
    "route": "/(tabs)/info/[categories]/stis/sti-types/trichomoniasis?expandedItemId=0",
    "params": {
      "title": "trichomoniasis",
      "backTitle": "back_button",
      "content": "trichomoniasis_content_1",
      "mainImage": 8,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "trichomoniasis_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "trichomoniasis_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "trichomoniasis_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "trichomoniasis_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "trichomoniasis_content_5"
        }
      ]
    },
    "expandedItemId": "0",
    "timestamp": 1751740588898
  },
  {
    "id": "320",
    "titleKey": "how_do_you_get_it",
    "descriptionKey": "trichomoniasis_content_2",
    "route": "/(tabs)/info/[categories]/stis/sti-types/trichomoniasis?expandedItemId=1",
    "params": {
      "title": "trichomoniasis",
      "backTitle": "back_button",
      "content": "trichomoniasis_content_1",
      "mainImage": 8,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "trichomoniasis_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "trichomoniasis_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "trichomoniasis_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "trichomoniasis_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "trichomoniasis_content_5"
        }
      ]
    },
    "expandedItemId": "1",
    "timestamp": 1751740590497
  },
  {
    "id": "321",
    "titleKey": "what_are_the_symptoms",
    "descriptionKey": "trichomoniasis_content_3",
    "route": "/(tabs)/info/[categories]/stis/sti-types/trichomoniasis?expandedItemId=2",
    "params": {
      "title": "trichomoniasis",
      "backTitle": "back_button",
      "content": "trichomoniasis_content_1",
      "mainImage": 8,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "trichomoniasis_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "trichomoniasis_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "trichomoniasis_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "trichomoniasis_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "trichomoniasis_content_5"
        }
      ]
    },
    "expandedItemId": "2",
    "timestamp": 1751740594138
  },
  {
    "id": "322",
    "titleKey": "how_can_you_prevent_it",
    "descriptionKey": "trichomoniasis_content_4",
    "route": "/(tabs)/info/[categories]/stis/sti-types/trichomoniasis?expandedItemId=3",
    "params": {
      "title": "trichomoniasis",
      "backTitle": "back_button",
      "content": "trichomoniasis_content_1",
      "mainImage": 8,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "trichomoniasis_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "trichomoniasis_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "trichomoniasis_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "trichomoniasis_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "trichomoniasis_content_5"
        }
      ]
    },
    "expandedItemId": "3",
    "timestamp": 1751740597040
  },
  {
    "id": "323",
    "titleKey": "how_do_you_treat_it",
    "descriptionKey": "trichomoniasis_content_5",
    "route": "/(tabs)/info/[categories]/stis/sti-types/trichomoniasis?expandedItemId=4",
    "params": {
      "title": "trichomoniasis",
      "backTitle": "back_button",
      "content": "trichomoniasis_content_1",
      "mainImage": 8,
      "items": [
        {
          "id": 1,
          "title": "what_is_it",
          "content": "trichomoniasis_content_1"
        },
        {
          "id": 2,
          "title": "how_do_you_get_it",
          "content": "trichomoniasis_content_2"
        },
        {
          "id": 3,
          "title": "what_are_the_symptoms",
          "content": "trichomoniasis_content_3"
        },
        {
          "id": 4,
          "title": "how_can_you_prevent_it",
          "content": "trichomoniasis_content_4"
        },
        {
          "id": 5,
          "title": "how_do_you_treat_it",
          "content": "trichomoniasis_content_5"
        }
      ]
    },
    "expandedItemId": "4",
    "timestamp": 1751740598909
  },
  {
    "id": "324",
    "titleKey": "preventing_sti",
    "descriptionKey": "preventing_sti_content",
    "route": "/(tabs)/info/[categories]/stis/preventing-sti",
    "params": {
      "headerTitle": "preventing_sti",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/stisIcon.png",
      "description": "preventing_sti_content",
      "source": "Centers for Disease Control",
      "boldTexts": [],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751740622742
  },
  {
    "id": "325",
    "titleKey": "getting_tested",
    "descriptionKey": "getting_tested_content",
    "route": "/(tabs)/info/[categories]/stis/getting-tested",
    "params": {
      "headerTitle": "getting_tested",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/stisIcon.png",
      "description": "getting_tested_content",
      "links": [
        {
          "text": "el sitio web de CDC",
          "url": "https://www.cdc.gov/std/healthcomm/fact_sheets.htm"
        },
        {
          "text": "Completa este simple test de Planned Parenthood",
          "url": "https://tools.plannedparenthood.org/std/intro"
        },
        {
          "text": "the CDC website",
          "url": "https://www.cdc.gov/std/healthcomm/fact_sheets.htm"
        },
        {
          "text": "Take this simple quiz from Planned Parenthood",
          "url": "https://www.aafp.org/afp/2004/0201/p1099.html"
        }
      ],
      "boldTexts": [],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751740627190
  },
  {
    "id": "326",
    "titleKey": "talking_to_partner",
    "descriptionKey": "talking_to_partner_content",
    "route": "/(tabs)/info/[categories]/stis/talking-to-partner",
    "params": {
      "headerTitle": "talking_to_partner",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/stisIcon.png",
      "description": "talking_to_partner_content",
      "source": "Get Yourself Tested Campaign",
      "boldTexts": [],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751740635088
  },
  {
    "id": "327",
    "titleKey": "stis_faqs",
    "descriptionKey": "stis_faqs_content",
    "route": "/(tabs)/info/[categories]/stis/sti-faqs",
    "params": {
      "headerTitle": "stis_faqs",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/stisIcon.png",
      "description": "stis_faqs_content",
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "stis_faq_question_1",
          "content": "stis_faq_answer_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "stis_faq_question_2",
          "content": "stis_faq_answer_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "stis_faq_question_3",
          "content": "stis_faq_answer_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "stis_faq_question_4",
          "content": "stis_faq_answer_4",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751740639549
  },
  {
    "id": "328",
    "titleKey": "stis_faq_question_1",
    "descriptionKey": "stis_faq_answer_1",
    "route": "/(tabs)/info/[categories]/stis/sti-faqs?expandedItemId=0",
    "params": {
      "headerTitle": "stis_faqs",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/stisIcon.png",
      "description": "stis_faqs_content",
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "stis_faq_question_1",
          "content": "stis_faq_answer_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "stis_faq_question_2",
          "content": "stis_faq_answer_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "stis_faq_question_3",
          "content": "stis_faq_answer_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "stis_faq_question_4",
          "content": "stis_faq_answer_4",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "0",
    "timestamp": 1751740642394
  },
  {
    "id": "329",
    "titleKey": "stis_faq_question_2",
    "descriptionKey": "stis_faq_answer_2",
    "route": "/(tabs)/info/[categories]/stis/sti-faqs?expandedItemId=1",
    "params": {
      "headerTitle": "stis_faqs",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/stisIcon.png",
      "description": "stis_faqs_content",
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "stis_faq_question_1",
          "content": "stis_faq_answer_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "stis_faq_question_2",
          "content": "stis_faq_answer_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "stis_faq_question_3",
          "content": "stis_faq_answer_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "stis_faq_question_4",
          "content": "stis_faq_answer_4",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "1",
    "timestamp": 1751740644150
  },
  {
    "id": "330",
    "titleKey": "stis_faq_question_3",
    "descriptionKey": "stis_faq_answer_3",
    "route": "/(tabs)/info/[categories]/stis/sti-faqs?expandedItemId=2",
    "params": {
      "headerTitle": "stis_faqs",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/stisIcon.png",
      "description": "stis_faqs_content",
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "stis_faq_question_1",
          "content": "stis_faq_answer_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "stis_faq_question_2",
          "content": "stis_faq_answer_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "stis_faq_question_3",
          "content": "stis_faq_answer_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "stis_faq_question_4",
          "content": "stis_faq_answer_4",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "2",
    "timestamp": 1751740647791
  },
  {
    "id": "331",
    "titleKey": "stis_faq_question_4",
    "descriptionKey": "stis_faq_answer_4",
    "route": "/(tabs)/info/[categories]/stis/sti-faqs?expandedItemId=3",
    "params": {
      "headerTitle": "stis_faqs",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/stisIcon.png",
      "description": "stis_faqs_content",
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "stis_faq_question_1",
          "content": "stis_faq_answer_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "stis_faq_question_2",
          "content": "stis_faq_answer_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "stis_faq_question_3",
          "content": "stis_faq_answer_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "stis_faq_question_4",
          "content": "stis_faq_answer_4",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "3",
    "timestamp": 1751740650002
  },
  {
    "id": "332",
    "titleKey": "sexuality_resources",
    "descriptionKey": "resources_content",
    "route": "/(tabs)/info/[categories]/sexuality/resources",
    "params": {
      "headerTitle": "sexuality_resources",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/stisIcon.png",
      "description": "resources_content",
      "links": [
        {
          "text": "Center for Disease Control",
          "url": "https://www.cdc.gov/std/healthcomm/fact_sheets.htm"
        },
        {
          "text": "Planned Parenthood",
          "url": "https://www.plannedparenthood.org/learn/stds-hiv-safer-sex"
        },
        {
          "text": "Before Play",
          "url": "https://vermilion.com/work/"
        }
      ],
      "boldTexts": [],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751740660839
  },
  {
    "id": "333",
    "titleKey": "pregnancy_options",
    "descriptionKey": "pregnancy_options_content",
    "route": "/(tabs)/info/[categories]/pregnancy",
    "params": {
      "headerTitle": "pregnancy_options",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/pregnancyIcon.png",
      "description": "pregnancy_options_content",
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "pregnancy_parenting",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/pregnancy/parenting",
          "routeParams": {
            "headerTitle": "pregnancy_parenting",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/pregnancyIcon.png",
            "description": "pregnancy_parenting_content",
            "links": [
              {
                "text": "National Parenting Center",
                "url": "https://nationalparentingcenter.com/"
              },
              {
                "text": "National Parent Helpline",
                "url": "http://www.nationalparenthelpline.org/cgi-sys/suspendedpage.cgi"
              },
              {
                "text": "Strong Families Network",
                "url": "https://forwardtogether.org/programs/strong-families-network/"
              }
            ]
          }
        },
        {
          "id": 2,
          "title": "pregnancy_adoption",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/pregnancy/adoption",
          "routeParams": {
            "headerTitle": "pregnancy_adoption",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/pregnancyIcon.png",
            "description": "pregnancy_adoption_content",
            "links": [
              {
                "text": "Adoption Connection",
                "url": "https://adoptionconnection.jfcs.org/"
              },
              {
                "text": "Friends in Adoption",
                "url": "https://www.friendsinadoption.org/"
              },
              {
                "text": "Pact: An Adoption Alliance",
                "url": "https://pactadopt.org/"
              },
              {
                "text": "Open Adoption & Family Services",
                "url": "https://openadopt.org/"
              },
              {
                "text": "Adoptions Together",
                "url": "https://pathsforfamilies.org/"
              },
              {
                "text": "Choice Network",
                "url": "https://justchoice.org/"
              },
              {
                "text": "aquí",
                "url": "https://adoptionconnection.jfcs.org/adoption-stories/"
              }
            ]
          }
        },
        {
          "id": 3,
          "title": "pregnancy_abortion",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/pregnancy/abortion",
          "routeParams": {
            "headerTitle": "pregnancy_abortion",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/pregnancyIcon.png",
            "description": "pregnancy_abortion_content"
          }
        },
        {
          "id": 4,
          "title": "pregnancy_im_unsure",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/pregnancy/unsure",
          "routeParams": {
            "headerTitle": "pregnancy_im_unsure",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/pregnancyIcon.png",
            "description": "pregnancy_im_unsure_content",
            "links": [
              {
                "text": "Pregnancy Options Workbook",
                "url": "https://www.pregnancyoptions.info/"
              },
              {
                "text": "A Guide to Making the Right Decision for You",
                "url": "https://5aa1b2xfmfh2e2mk03kk8rsx-wpengine.netdna-ssl.com/wp-content/uploads/pregnancy_guide_english.pdf"
              }
            ]
          }
        },
        {
          "id": 5,
          "title": "pregnancy_more_info",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/pregnancy/more-info",
          "routeParams": {
            "headerTitle": "pregnancy_more_info",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/pregnancyIcon.png",
            "description": "pregnancy_more_info_content"
          }
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751740676996
  },
  {
    "id": "334",
    "titleKey": "pregnancy_parenting",
    "descriptionKey": "pregnancy_parenting_content",
    "route": "/(tabs)/info/[categories]/pregnancy/parenting",
    "params": {
      "headerTitle": "pregnancy_parenting",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/pregnancyIcon.png",
      "description": "pregnancy_parenting_content",
      "links": [
        {
          "text": "National Parenting Center",
          "url": "https://nationalparentingcenter.com/"
        },
        {
          "text": "National Parent Helpline",
          "url": "http://www.nationalparenthelpline.org/cgi-sys/suspendedpage.cgi"
        },
        {
          "text": "Strong Families Network",
          "url": "https://forwardtogether.org/programs/strong-families-network/"
        }
      ],
      "boldTexts": [],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751740681599
  },
  {
    "id": "335",
    "titleKey": "pregnancy_adoption",
    "descriptionKey": "pregnancy_adoption_content",
    "route": "/(tabs)/info/[categories]/pregnancy/adoption",
    "params": {
      "headerTitle": "pregnancy_adoption",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/pregnancyIcon.png",
      "description": "pregnancy_adoption_content",
      "links": [
        {
          "text": "Adoption Connection",
          "url": "https://adoptionconnection.jfcs.org/"
        },
        {
          "text": "Friends in Adoption",
          "url": "https://www.friendsinadoption.org/"
        },
        {
          "text": "Pact: An Adoption Alliance",
          "url": "https://pactadopt.org/"
        },
        {
          "text": "Open Adoption & Family Services",
          "url": "https://openadopt.org/"
        },
        {
          "text": "Adoptions Together",
          "url": "https://pathsforfamilies.org/"
        },
        {
          "text": "Choice Network",
          "url": "https://justchoice.org/"
        },
        {
          "text": "aquí",
          "url": "https://adoptionconnection.jfcs.org/adoption-stories/"
        }
      ],
      "boldTexts": [],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751740687167
  },
  {
    "id": "336",
    "titleKey": "pregnancy_abortion",
    "descriptionKey": "pregnancy_abortion_content",
    "route": "/(tabs)/info/[categories]/pregnancy/abortion",
    "params": {
      "headerTitle": "pregnancy_abortion",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/pregnancyIcon.png",
      "description": "pregnancy_abortion_content",
      "boldTexts": [],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751740690509
  },
  {
    "id": "337",
    "titleKey": "pregnancy_im_unsure",
    "descriptionKey": "pregnancy_im_unsure_content",
    "route": "/(tabs)/info/[categories]/pregnancy/unsure",
    "params": {
      "headerTitle": "pregnancy_im_unsure",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/pregnancyIcon.png",
      "description": "pregnancy_im_unsure_content",
      "links": [
        {
          "text": "Pregnancy Options Workbook",
          "url": "https://www.pregnancyoptions.info/"
        },
        {
          "text": "A Guide to Making the Right Decision for You",
          "url": "https://5aa1b2xfmfh2e2mk03kk8rsx-wpengine.netdna-ssl.com/wp-content/uploads/pregnancy_guide_english.pdf"
        }
      ],
      "boldTexts": [],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751740695383
  },
  {
    "id": "338",
    "titleKey": "pregnancy_more_info",
    "descriptionKey": "pregnancy_more_info_content",
    "route": "/(tabs)/info/[categories]/pregnancy/more-info",
    "params": {
      "headerTitle": "pregnancy_more_info",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/pregnancyIcon.png",
      "description": "pregnancy_more_info_content",
      "boldTexts": [],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751740707345
  },
  {
    "id": "339",
    "titleKey": "preparing_for_clinic",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/pregnancy/preparing-for-clinic",
    "params": {
      "headerTitle": "preparing_for_clinic",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/contraceptionIcon.png",
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "prepare_clinic_heading_1",
          "content": "prepare_clinic_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "prepare_clinic_heading_2",
          "content": "prepare_clinic_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "prepare_clinic_heading_3",
          "content": "prepare_clinic_content_3",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751740744814
  },
  {
    "id": "340",
    "titleKey": "prepare_clinic_heading_1",
    "descriptionKey": "prepare_clinic_content_1",
    "route": "/(tabs)/info/[categories]/pregnancy/preparing-for-clinic?expandedItemId=0",
    "params": {
      "headerTitle": "preparing_for_clinic",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/contraceptionIcon.png",
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "prepare_clinic_heading_1",
          "content": "prepare_clinic_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "prepare_clinic_heading_2",
          "content": "prepare_clinic_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "prepare_clinic_heading_3",
          "content": "prepare_clinic_content_3",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "0",
    "timestamp": 1751740746064
  },
  {
    "id": "341",
    "titleKey": "prepare_clinic_heading_2",
    "descriptionKey": "prepare_clinic_content_2",
    "route": "/(tabs)/info/[categories]/pregnancy/preparing-for-clinic?expandedItemId=1",
    "params": {
      "headerTitle": "preparing_for_clinic",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/contraceptionIcon.png",
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "prepare_clinic_heading_1",
          "content": "prepare_clinic_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "prepare_clinic_heading_2",
          "content": "prepare_clinic_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "prepare_clinic_heading_3",
          "content": "prepare_clinic_content_3",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "1",
    "timestamp": 1751740751223
  },
  {
    "id": "342",
    "titleKey": "prepare_clinic_heading_3",
    "descriptionKey": "prepare_clinic_content_3",
    "route": "/(tabs)/info/[categories]/pregnancy/preparing-for-clinic?expandedItemId=2",
    "params": {
      "headerTitle": "preparing_for_clinic",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/contraceptionIcon.png",
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "prepare_clinic_heading_1",
          "content": "prepare_clinic_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "prepare_clinic_heading_2",
          "content": "prepare_clinic_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "prepare_clinic_heading_3",
          "content": "prepare_clinic_content_3",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "2",
    "timestamp": 1751740755469
  },
  {
    "id": "343",
    "titleKey": "talking_contraception_title",
    "descriptionKey": "talking_contraception_content",
    "route": "/(tabs)/info/[categories]/sexuality/talking-contraception",
    "params": {
      "headerTitle": "talking_contraception_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/contraceptionIcon.png",
      "description": "talking_contraception_content",
      "links": [
        {
          "text": "Bedsider",
          "url": "https://www.bedsider.org/features/311-not-awkward-5-tips-for-talking-to-anyone-about-sex-and-birth-control?show_locale_unavailable=true"
        },
        {
          "text": "Your Life",
          "url": "https://www.your-life.com/en/your-questions/lets-talk-about-it"
        },
        {
          "text": "Planned Parenthood",
          "url": "https://www.plannedparenthood.org/learn/teens/stds-birth-control-pregnancy/how-do-i-talk-my-parents-about-birth-control-and-stds"
        }
      ],
      "boldTexts": [],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751740763093
  },
  {
    "id": "344",
    "titleKey": "coercion_title",
    "descriptionKey": "coercion_content",
    "route": "/(tabs)/info/[categories]/sexuality/coercion",
    "params": {
      "headerTitle": "coercion_title",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/contraceptionIcon.png",
      "description": "coercion_content",
      "boldTexts": [],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751740767707
  },
  {
    "id": "345",
    "titleKey": "what_if_no_method_works",
    "descriptionKey": "what_if_no_method_works_content",
    "route": "/(tabs)/info/[categories]/sexuality/what-if-no-method-works",
    "params": {
      "headerTitle": "what_if_no_method_works",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/contraceptionIcon.png",
      "description": "what_if_no_method_works_content",
      "boldTexts": [],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751740772068
  },
  {
    "id": "346",
    "titleKey": "resources",
    "descriptionKey": "contraception_resources_content",
    "route": "/(tabs)/info/[categories]/contraception/resources",
    "params": {
      "headerTitle": "contraception_resources",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/contraceptionIcon.png",
      "description": "contraception_resources_content",
      "links": [
        {
          "text": "Bedsider",
          "url": "https://www.bedsider.org/es"
        },
        {
          "text": "Planned Parenthood",
          "url": "https://www.plannedparenthood.org/"
        },
        {
          "text": "Scarleteen",
          "url": "https://www.scarleteen.com/article/sexual_health/birth_control_bingo"
        },
        {
          "text": "Free the Pill",
          "url": "https://freethepill.org/resources/where-can-i-get-birth-control-pills-online"
        }
      ],
      "boldTexts": [],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751740779588
  },
  {
    "id": "347",
    "titleKey": "i_had_unprotected_sex",
    "descriptionKey": "stis_description",
    "route": "/(tabs)/info/[categories]/contraception/i-had-unprotected-sex",
    "params": {
      "headerTitle": "info_section_stis",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/stisIcon.png",
      "description": "stis_description",
      "items": [
        {
          "id": 1,
          "title": "sti_short_info",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/stis/sti-info"
        },
        {
          "id": 2,
          "title": "preventing_sti",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/stis/preventing-sti",
          "routeParams": {
            "headerTitle": "preventing_sti",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/stisIcon.png",
            "description": "preventing_sti_content",
            "source": "Centers for Disease Control"
          }
        },
        {
          "id": 3,
          "title": "getting_tested",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/stis/getting-tested",
          "routeParams": {
            "headerTitle": "getting_tested",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/stisIcon.png",
            "description": "getting_tested_content",
            "links": [
              {
                "text": "el sitio web de CDC",
                "url": "https://www.cdc.gov/std/healthcomm/fact_sheets.htm"
              },
              {
                "text": "Completa este simple test de Planned Parenthood",
                "url": "https://tools.plannedparenthood.org/std/intro"
              },
              {
                "text": "the CDC website",
                "url": "https://www.cdc.gov/std/healthcomm/fact_sheets.htm"
              },
              {
                "text": "Take this simple quiz from Planned Parenthood",
                "url": "https://www.aafp.org/afp/2004/0201/p1099.html"
              }
            ]
          }
        },
        {
          "id": 4,
          "title": "talking_to_partner",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/stis/talking-to-partner",
          "routeParams": {
            "headerTitle": "talking_to_partner",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/stisIcon.png",
            "description": "talking_to_partner_content",
            "source": "Get Yourself Tested Campaign"
          }
        },
        {
          "id": 5,
          "title": "stis_faqs",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/stis/sti-faqs",
          "routeParams": {
            "headerTitle": "stis_faqs",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/stisIcon.png",
            "description": "stis_faqs_content",
            "items": [
              {
                "id": 1,
                "title": "stis_faq_question_1",
                "content": "stis_faq_answer_1",
                "isExpandable": true
              },
              {
                "id": 2,
                "title": "stis_faq_question_2",
                "content": "stis_faq_answer_2",
                "isExpandable": true
              },
              {
                "id": 3,
                "title": "stis_faq_question_3",
                "content": "stis_faq_answer_3",
                "isExpandable": true
              },
              {
                "id": 4,
                "title": "stis_faq_question_4",
                "content": "stis_faq_answer_4",
                "isExpandable": true
              }
            ]
          }
        },
        {
          "id": 6,
          "title": "sexuality_resources",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/sexuality/resources",
          "routeParams": {
            "headerTitle": "sexuality_resources",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/stisIcon.png",
            "description": "resources_content",
            "links": [
              {
                "text": "Center for Disease Control",
                "url": "https://www.cdc.gov/std/healthcomm/fact_sheets.htm"
              },
              {
                "text": "Planned Parenthood",
                "url": "https://www.plannedparenthood.org/learn/stds-hiv-safer-sex"
              },
              {
                "text": "Before Play",
                "url": "https://vermilion.com/work/"
              }
            ]
          }
        }
      ]
    },
    "timestamp": 1751748960125
  },
  {
    "id": "348",
    "titleKey": "sexuality",
    "descriptionKey": "sexuality_content",
    "route": "/(tabs)/info/[categories]/sexuality",
    "params": {
      "headerTitle": "sexuality",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/sexualityIcon.png",
      "description": "sexuality_content",
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "sexuality_101",
          "content": "sexuality_101_content",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/sexuality/sexuality-101",
          "routeParams": {
            "headerTitle": "sexuality_101",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/sexualityIcon.png",
            "description": "sexuality_101_content",
            "links": [
              {
                "text": "recursos",
                "internalRoute": {
                  "route": "/(tabs)/info/[categories]/sexuality/resources",
                  "params": {
                    "headerTitle": "sexuality_resources",
                    "backTitle": "back_button",
                    "mainImage": "@/assets/images/sexualityIcon.png",
                    "links": [
                      {
                        "text": "Pregúntale a Alicia",
                        "url": "https://goaskalice.columbia.edu/"
                      },
                      {
                        "text": "Go Ask Alice",
                        "url": "https://goaskalice.columbia.edu/"
                      },
                      {
                        "text": "Scarleteen",
                        "url": "https://www.scarleteen.com"
                      },
                      {
                        "text": "Sex, etc.",
                        "url": "https://sexetc.org/"
                      },
                      {
                        "text": "TeenSource",
                        "url": "https://www.teensource.org/"
                      },
                      {
                        "text": "Gender Spectrum",
                        "url": "https://www.genderspectrum.org/"
                      },
                      {
                        "text": "YouTube",
                        "url": "https://www.youtube.com/channel/UCNJcf6GSphlzT8xIcNUqcwg"
                      },
                      {
                        "text": "Ibis Reproductive Health",
                        "url": "https://www.inclusivesrh.org/"
                      },
                      {
                        "text": "Conoce Tus Derechos",
                        "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
                      },
                      {
                        "text": "Know Your Rights",
                        "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
                      },
                      {
                        "text": "Sylvia Rivera Law",
                        "url": "https://srlp.org/"
                      },
                      {
                        "text": "Transgender Law Center",
                        "url": "https://transgenderlawcenter.org/"
                      },
                      {
                        "text": "Centro Nacional para la Igualdad Transgénero",
                        "url": "https://transequality.org/about-us"
                      },
                      {
                        "text": "National Center for Transgender Equality",
                        "url": "https://transequality.org/about-us"
                      },
                      {
                        "text": "Transgender Legal Defense & Education Fund",
                        "url": "https://transequality.org/about-us"
                      },
                      {
                        "text": "Trans Life Line",
                        "url": "https://translifeline.org/"
                      },
                      {
                        "text": "Trans Student Educational Resources",
                        "url": "https://transstudent.org/"
                      },
                      {
                        "text": "Trans Women of Color Collective",
                        "url": "https://www.twocc.us/"
                      },
                      {
                        "text": "the Taskforce",
                        "url": "https://www.thetaskforce.org/"
                      }
                    ],
                    "items": [
                      {
                        "id": 1,
                        "title": "sexuality_resources_heading_1",
                        "content": "sexuality_resources_content_1",
                        "isExpandable": true
                      },
                      {
                        "id": 2,
                        "title": "sexuality_resources_heading_2",
                        "content": "sexuality_resources_content_2",
                        "isExpandable": true
                      },
                      {
                        "id": 3,
                        "title": "sexuality_resources_heading_3",
                        "content": "sexuality_resources_content_3",
                        "isExpandable": true
                      }
                    ]
                  }
                }
              },
              {
                "text": "resources",
                "internalRoute": {
                  "route": "/(tabs)/info/[categories]/sexuality/resources",
                  "params": {
                    "headerTitle": "sexuality_resources",
                    "backTitle": "back_button",
                    "mainImage": "@/assets/images/sexualityIcon.png",
                    "links": [
                      {
                        "text": "Pregúntale a Alicia",
                        "url": "https://goaskalice.columbia.edu/"
                      },
                      {
                        "text": "Go Ask Alice",
                        "url": "https://goaskalice.columbia.edu/"
                      },
                      {
                        "text": "Scarleteen",
                        "url": "https://www.scarleteen.com"
                      },
                      {
                        "text": "Sex, etc.",
                        "url": "https://sexetc.org/"
                      },
                      {
                        "text": "TeenSource",
                        "url": "https://www.teensource.org/"
                      },
                      {
                        "text": "Gender Spectrum",
                        "url": "https://www.genderspectrum.org/"
                      },
                      {
                        "text": "YouTube",
                        "url": "https://www.youtube.com/channel/UCNJcf6GSphlzT8xIcNUqcwg"
                      },
                      {
                        "text": "Ibis Reproductive Health",
                        "url": "https://www.inclusivesrh.org/"
                      },
                      {
                        "text": "Conoce Tus Derechos",
                        "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
                      },
                      {
                        "text": "Know Your Rights",
                        "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
                      },
                      {
                        "text": "Sylvia Rivera Law",
                        "url": "https://srlp.org/"
                      },
                      {
                        "text": "Transgender Law Center",
                        "url": "https://transgenderlawcenter.org/"
                      },
                      {
                        "text": "Centro Nacional para la Igualdad Transgénero",
                        "url": "https://transequality.org/about-us"
                      },
                      {
                        "text": "National Center for Transgender Equality",
                        "url": "https://transequality.org/about-us"
                      },
                      {
                        "text": "Transgender Legal Defense & Education Fund",
                        "url": "https://transequality.org/about-us"
                      },
                      {
                        "text": "Trans Life Line",
                        "url": "https://translifeline.org/"
                      },
                      {
                        "text": "Trans Student Educational Resources",
                        "url": "https://transstudent.org/"
                      },
                      {
                        "text": "Trans Women of Color Collective",
                        "url": "https://www.twocc.us/"
                      },
                      {
                        "text": "the Taskforce",
                        "url": "https://www.thetaskforce.org/"
                      }
                    ],
                    "items": [
                      {
                        "id": 1,
                        "title": "sexuality_resources_heading_1",
                        "content": "sexuality_resources_content_1",
                        "isExpandable": true
                      },
                      {
                        "id": 2,
                        "title": "sexuality_resources_heading_2",
                        "content": "sexuality_resources_content_2",
                        "isExpandable": true
                      },
                      {
                        "id": 3,
                        "title": "sexuality_resources_heading_3",
                        "content": "sexuality_resources_content_3",
                        "isExpandable": true
                      }
                    ]
                  }
                }
              },
              {
                "text": "Scarleteen",
                "url": "https://www.scarleteen.com/read/sex-sexuality/whats-sex"
              },
              {
                "text": "mira esta lista de definiciones",
                "url": "https://www.scarleteen.com/read/sex-sexuality/whats-sex"
              },
              {
                "text": "see this list of definitions",
                "url": "https://www.scarleteen.com/read/sex-sexuality/whats-sex"
              },
              {
                "text": "glosario de Sex Etc",
                "url": "https://sexetc.org/sex-ed/sex-terms/"
              },
              {
                "text": "Check out Sex Etc's glossary",
                "url": "https://sexetc.org/sex-ed/sex-terms/"
              }
            ],
            "items": [
              {
                "id": 1,
                "title": "sexuality_101_heading_1",
                "content": "sexuality_101_content_1",
                "isExpandable": true
              },
              {
                "id": 2,
                "title": "sexuality_101_heading_2",
                "content": "sexuality_101_content_2",
                "isExpandable": true
              },
              {
                "id": 3,
                "title": "sexuality_101_heading_3",
                "content": "sexuality_101_content_3",
                "isExpandable": true
              },
              {
                "id": 4,
                "title": "sexuality_101_heading_4",
                "content": "sexuality_101_content_4",
                "isExpandable": true
              },
              {
                "id": 5,
                "title": "sexuality_101_heading_5",
                "content": "sexuality_101_content_5",
                "isExpandable": true
              }
            ]
          }
        },
        {
          "id": 2,
          "title": "sexuality_consent",
          "content": "sexuality_consent_content",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/sexuality/consent",
          "routeParams": {
            "headerTitle": "sexuality_consent",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/sexualityIcon.png",
            "description": "sexuality_consent_content"
          }
        },
        {
          "id": 3,
          "title": "sexuality_practicing_abstinence",
          "content": "sexuality_practicing_abstinence_content",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/sexuality/practicing-abstinence",
          "routeParams": {
            "headerTitle": "sexuality_practicing_abstinence",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/sexualityIcon.png",
            "description": "sexuality_practicing_abstinence_content"
          }
        },
        {
          "id": 4,
          "title": "sexuality_improving_sex_life",
          "content": "sexuality_improving_sex_life_content",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/sexuality/improving-sex-life",
          "routeParams": {
            "headerTitle": "sexuality_improving_sex_life",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/sexualityIcon.png",
            "description": "sexuality_improving_sex_life_content",
            "links": [
              {
                "text": "Scarleteen",
                "url": "https://www.scarleteen.com"
              },
              {
                "text": "Sex etc",
                "url": "https://sexetc.org/"
              },
              {
                "text": "Mira este vídeo",
                "url": "https://www.youtube.com/watch?v=xoYxd3E3UXU"
              },
              {
                "text": "Check out this video",
                "url": "https://www.youtube.com/watch?v=xoYxd3E3UXU"
              }
            ]
          }
        },
        {
          "id": 5,
          "title": "resources",
          "content": "sexuality_sex_education_content",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/sexuality/resources",
          "routeParams": {
            "headerTitle": "resources",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/sexualityIcon.png",
            "links": [
              {
                "text": "Pregúntale a Alicia",
                "url": "https://goaskalice.columbia.edu/"
              },
              {
                "text": "Go Ask Alice",
                "url": "https://goaskalice.columbia.edu/"
              },
              {
                "text": "Scarleteen",
                "url": "https://www.scarleteen.com"
              },
              {
                "text": "Sex, etc.",
                "url": "https://sexetc.org/"
              },
              {
                "text": "TeenSource",
                "url": "https://www.teensource.org/"
              },
              {
                "text": "Gender Spectrum",
                "url": "https://www.genderspectrum.org/"
              },
              {
                "text": "YouTube",
                "url": "https://www.youtube.com/channel/UCNJcf6GSphlzT8xIcNUqcwg"
              },
              {
                "text": "Ibis Reproductive Health",
                "url": "https://www.inclusivesrh.org/"
              },
              {
                "text": "Conoce Tus Derechos",
                "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
              },
              {
                "text": "Know Your Rights",
                "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
              },
              {
                "text": "Sylvia Rivera Law",
                "url": "https://srlp.org/"
              },
              {
                "text": "Transgender Law Center",
                "url": "https://transgenderlawcenter.org/"
              },
              {
                "text": "Centro Nacional para la Igualdad Transgénero",
                "url": "https://transequality.org/about-us"
              },
              {
                "text": "National Center for Transgender Equality",
                "url": "https://transequality.org/about-us"
              },
              {
                "text": "Transgender Legal Defense & Education Fund",
                "url": "https://transequality.org/about-us"
              },
              {
                "text": "Trans Life Line",
                "url": "https://translifeline.org/"
              },
              {
                "text": "Trans Student Educational Resources",
                "url": "https://transstudent.org/"
              },
              {
                "text": "Trans Women of Color Collective",
                "url": "https://www.twocc.us/"
              },
              {
                "text": "the Taskforce",
                "url": "https://www.thetaskforce.org/"
              }
            ],
            "items": [
              {
                "id": 1,
                "title": "sexuality_resources_heading_1",
                "content": "sexuality_resources_content_1",
                "isExpandable": true
              },
              {
                "id": 2,
                "title": "sexuality_resources_heading_2",
                "content": "sexuality_resources_content_2",
                "isExpandable": true
              },
              {
                "id": 3,
                "title": "sexuality_resources_heading_3",
                "content": "sexuality_resources_content_3",
                "isExpandable": true
              }
            ]
          }
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751749009348
  },
  {
    "id": "349",
    "titleKey": "sexuality_101",
    "descriptionKey": "sexuality_101_content",
    "route": "/(tabs)/info/[categories]/sexuality/sexuality-101",
    "params": {
      "headerTitle": "sexuality_101",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/sexualityIcon.png",
      "description": "sexuality_101_content",
      "links": [
        {
          "text": "recursos",
          "internalRoute": {
            "route": "/(tabs)/info/[categories]/sexuality/resources",
            "params": {
              "headerTitle": "sexuality_resources",
              "backTitle": "back_button",
              "mainImage": "@/assets/images/sexualityIcon.png",
              "links": [
                {
                  "text": "Pregúntale a Alicia",
                  "url": "https://goaskalice.columbia.edu/"
                },
                {
                  "text": "Go Ask Alice",
                  "url": "https://goaskalice.columbia.edu/"
                },
                {
                  "text": "Scarleteen",
                  "url": "https://www.scarleteen.com"
                },
                {
                  "text": "Sex, etc.",
                  "url": "https://sexetc.org/"
                },
                {
                  "text": "TeenSource",
                  "url": "https://www.teensource.org/"
                },
                {
                  "text": "Gender Spectrum",
                  "url": "https://www.genderspectrum.org/"
                },
                {
                  "text": "YouTube",
                  "url": "https://www.youtube.com/channel/UCNJcf6GSphlzT8xIcNUqcwg"
                },
                {
                  "text": "Ibis Reproductive Health",
                  "url": "https://www.inclusivesrh.org/"
                },
                {
                  "text": "Conoce Tus Derechos",
                  "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
                },
                {
                  "text": "Know Your Rights",
                  "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
                },
                {
                  "text": "Sylvia Rivera Law",
                  "url": "https://srlp.org/"
                },
                {
                  "text": "Transgender Law Center",
                  "url": "https://transgenderlawcenter.org/"
                },
                {
                  "text": "Centro Nacional para la Igualdad Transgénero",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "National Center for Transgender Equality",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "Transgender Legal Defense & Education Fund",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "Trans Life Line",
                  "url": "https://translifeline.org/"
                },
                {
                  "text": "Trans Student Educational Resources",
                  "url": "https://transstudent.org/"
                },
                {
                  "text": "Trans Women of Color Collective",
                  "url": "https://www.twocc.us/"
                },
                {
                  "text": "the Taskforce",
                  "url": "https://www.thetaskforce.org/"
                }
              ],
              "items": [
                {
                  "id": 1,
                  "title": "sexuality_resources_heading_1",
                  "content": "sexuality_resources_content_1",
                  "isExpandable": true
                },
                {
                  "id": 2,
                  "title": "sexuality_resources_heading_2",
                  "content": "sexuality_resources_content_2",
                  "isExpandable": true
                },
                {
                  "id": 3,
                  "title": "sexuality_resources_heading_3",
                  "content": "sexuality_resources_content_3",
                  "isExpandable": true
                }
              ]
            }
          }
        },
        {
          "text": "resources",
          "internalRoute": {
            "route": "/(tabs)/info/[categories]/sexuality/resources",
            "params": {
              "headerTitle": "sexuality_resources",
              "backTitle": "back_button",
              "mainImage": "@/assets/images/sexualityIcon.png",
              "links": [
                {
                  "text": "Pregúntale a Alicia",
                  "url": "https://goaskalice.columbia.edu/"
                },
                {
                  "text": "Go Ask Alice",
                  "url": "https://goaskalice.columbia.edu/"
                },
                {
                  "text": "Scarleteen",
                  "url": "https://www.scarleteen.com"
                },
                {
                  "text": "Sex, etc.",
                  "url": "https://sexetc.org/"
                },
                {
                  "text": "TeenSource",
                  "url": "https://www.teensource.org/"
                },
                {
                  "text": "Gender Spectrum",
                  "url": "https://www.genderspectrum.org/"
                },
                {
                  "text": "YouTube",
                  "url": "https://www.youtube.com/channel/UCNJcf6GSphlzT8xIcNUqcwg"
                },
                {
                  "text": "Ibis Reproductive Health",
                  "url": "https://www.inclusivesrh.org/"
                },
                {
                  "text": "Conoce Tus Derechos",
                  "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
                },
                {
                  "text": "Know Your Rights",
                  "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
                },
                {
                  "text": "Sylvia Rivera Law",
                  "url": "https://srlp.org/"
                },
                {
                  "text": "Transgender Law Center",
                  "url": "https://transgenderlawcenter.org/"
                },
                {
                  "text": "Centro Nacional para la Igualdad Transgénero",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "National Center for Transgender Equality",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "Transgender Legal Defense & Education Fund",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "Trans Life Line",
                  "url": "https://translifeline.org/"
                },
                {
                  "text": "Trans Student Educational Resources",
                  "url": "https://transstudent.org/"
                },
                {
                  "text": "Trans Women of Color Collective",
                  "url": "https://www.twocc.us/"
                },
                {
                  "text": "the Taskforce",
                  "url": "https://www.thetaskforce.org/"
                }
              ],
              "items": [
                {
                  "id": 1,
                  "title": "sexuality_resources_heading_1",
                  "content": "sexuality_resources_content_1",
                  "isExpandable": true
                },
                {
                  "id": 2,
                  "title": "sexuality_resources_heading_2",
                  "content": "sexuality_resources_content_2",
                  "isExpandable": true
                },
                {
                  "id": 3,
                  "title": "sexuality_resources_heading_3",
                  "content": "sexuality_resources_content_3",
                  "isExpandable": true
                }
              ]
            }
          }
        },
        {
          "text": "Scarleteen",
          "url": "https://www.scarleteen.com/read/sex-sexuality/whats-sex"
        },
        {
          "text": "mira esta lista de definiciones",
          "url": "https://www.scarleteen.com/read/sex-sexuality/whats-sex"
        },
        {
          "text": "see this list of definitions",
          "url": "https://www.scarleteen.com/read/sex-sexuality/whats-sex"
        },
        {
          "text": "glosario de Sex Etc",
          "url": "https://sexetc.org/sex-ed/sex-terms/"
        },
        {
          "text": "Check out Sex Etc's glossary",
          "url": "https://sexetc.org/sex-ed/sex-terms/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "sexuality_101_heading_1",
          "content": "sexuality_101_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "sexuality_101_heading_2",
          "content": "sexuality_101_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "sexuality_101_heading_3",
          "content": "sexuality_101_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "sexuality_101_heading_4",
          "content": "sexuality_101_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "sexuality_101_heading_5",
          "content": "sexuality_101_content_5",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751749012802
  },
  {
    "id": "350",
    "titleKey": "sexuality_101_heading_1",
    "descriptionKey": "sexuality_101_content_1",
    "route": "/(tabs)/info/[categories]/sexuality/sexuality-101?expandedItemId=0",
    "params": {
      "headerTitle": "sexuality_101",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/sexualityIcon.png",
      "description": "sexuality_101_content",
      "links": [
        {
          "text": "recursos",
          "internalRoute": {
            "route": "/(tabs)/info/[categories]/sexuality/resources",
            "params": {
              "headerTitle": "sexuality_resources",
              "backTitle": "back_button",
              "mainImage": "@/assets/images/sexualityIcon.png",
              "links": [
                {
                  "text": "Pregúntale a Alicia",
                  "url": "https://goaskalice.columbia.edu/"
                },
                {
                  "text": "Go Ask Alice",
                  "url": "https://goaskalice.columbia.edu/"
                },
                {
                  "text": "Scarleteen",
                  "url": "https://www.scarleteen.com"
                },
                {
                  "text": "Sex, etc.",
                  "url": "https://sexetc.org/"
                },
                {
                  "text": "TeenSource",
                  "url": "https://www.teensource.org/"
                },
                {
                  "text": "Gender Spectrum",
                  "url": "https://www.genderspectrum.org/"
                },
                {
                  "text": "YouTube",
                  "url": "https://www.youtube.com/channel/UCNJcf6GSphlzT8xIcNUqcwg"
                },
                {
                  "text": "Ibis Reproductive Health",
                  "url": "https://www.inclusivesrh.org/"
                },
                {
                  "text": "Conoce Tus Derechos",
                  "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
                },
                {
                  "text": "Know Your Rights",
                  "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
                },
                {
                  "text": "Sylvia Rivera Law",
                  "url": "https://srlp.org/"
                },
                {
                  "text": "Transgender Law Center",
                  "url": "https://transgenderlawcenter.org/"
                },
                {
                  "text": "Centro Nacional para la Igualdad Transgénero",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "National Center for Transgender Equality",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "Transgender Legal Defense & Education Fund",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "Trans Life Line",
                  "url": "https://translifeline.org/"
                },
                {
                  "text": "Trans Student Educational Resources",
                  "url": "https://transstudent.org/"
                },
                {
                  "text": "Trans Women of Color Collective",
                  "url": "https://www.twocc.us/"
                },
                {
                  "text": "the Taskforce",
                  "url": "https://www.thetaskforce.org/"
                }
              ],
              "items": [
                {
                  "id": 1,
                  "title": "sexuality_resources_heading_1",
                  "content": "sexuality_resources_content_1",
                  "isExpandable": true
                },
                {
                  "id": 2,
                  "title": "sexuality_resources_heading_2",
                  "content": "sexuality_resources_content_2",
                  "isExpandable": true
                },
                {
                  "id": 3,
                  "title": "sexuality_resources_heading_3",
                  "content": "sexuality_resources_content_3",
                  "isExpandable": true
                }
              ]
            }
          }
        },
        {
          "text": "resources",
          "internalRoute": {
            "route": "/(tabs)/info/[categories]/sexuality/resources",
            "params": {
              "headerTitle": "sexuality_resources",
              "backTitle": "back_button",
              "mainImage": "@/assets/images/sexualityIcon.png",
              "links": [
                {
                  "text": "Pregúntale a Alicia",
                  "url": "https://goaskalice.columbia.edu/"
                },
                {
                  "text": "Go Ask Alice",
                  "url": "https://goaskalice.columbia.edu/"
                },
                {
                  "text": "Scarleteen",
                  "url": "https://www.scarleteen.com"
                },
                {
                  "text": "Sex, etc.",
                  "url": "https://sexetc.org/"
                },
                {
                  "text": "TeenSource",
                  "url": "https://www.teensource.org/"
                },
                {
                  "text": "Gender Spectrum",
                  "url": "https://www.genderspectrum.org/"
                },
                {
                  "text": "YouTube",
                  "url": "https://www.youtube.com/channel/UCNJcf6GSphlzT8xIcNUqcwg"
                },
                {
                  "text": "Ibis Reproductive Health",
                  "url": "https://www.inclusivesrh.org/"
                },
                {
                  "text": "Conoce Tus Derechos",
                  "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
                },
                {
                  "text": "Know Your Rights",
                  "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
                },
                {
                  "text": "Sylvia Rivera Law",
                  "url": "https://srlp.org/"
                },
                {
                  "text": "Transgender Law Center",
                  "url": "https://transgenderlawcenter.org/"
                },
                {
                  "text": "Centro Nacional para la Igualdad Transgénero",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "National Center for Transgender Equality",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "Transgender Legal Defense & Education Fund",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "Trans Life Line",
                  "url": "https://translifeline.org/"
                },
                {
                  "text": "Trans Student Educational Resources",
                  "url": "https://transstudent.org/"
                },
                {
                  "text": "Trans Women of Color Collective",
                  "url": "https://www.twocc.us/"
                },
                {
                  "text": "the Taskforce",
                  "url": "https://www.thetaskforce.org/"
                }
              ],
              "items": [
                {
                  "id": 1,
                  "title": "sexuality_resources_heading_1",
                  "content": "sexuality_resources_content_1",
                  "isExpandable": true
                },
                {
                  "id": 2,
                  "title": "sexuality_resources_heading_2",
                  "content": "sexuality_resources_content_2",
                  "isExpandable": true
                },
                {
                  "id": 3,
                  "title": "sexuality_resources_heading_3",
                  "content": "sexuality_resources_content_3",
                  "isExpandable": true
                }
              ]
            }
          }
        },
        {
          "text": "Scarleteen",
          "url": "https://www.scarleteen.com/read/sex-sexuality/whats-sex"
        },
        {
          "text": "mira esta lista de definiciones",
          "url": "https://www.scarleteen.com/read/sex-sexuality/whats-sex"
        },
        {
          "text": "see this list of definitions",
          "url": "https://www.scarleteen.com/read/sex-sexuality/whats-sex"
        },
        {
          "text": "glosario de Sex Etc",
          "url": "https://sexetc.org/sex-ed/sex-terms/"
        },
        {
          "text": "Check out Sex Etc's glossary",
          "url": "https://sexetc.org/sex-ed/sex-terms/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "sexuality_101_heading_1",
          "content": "sexuality_101_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "sexuality_101_heading_2",
          "content": "sexuality_101_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "sexuality_101_heading_3",
          "content": "sexuality_101_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "sexuality_101_heading_4",
          "content": "sexuality_101_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "sexuality_101_heading_5",
          "content": "sexuality_101_content_5",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "0",
    "timestamp": 1751749016161
  },
  {
    "id": "351",
    "titleKey": "sexuality_101_heading_2",
    "descriptionKey": "sexuality_101_content_2",
    "route": "/(tabs)/info/[categories]/sexuality/sexuality-101?expandedItemId=1",
    "params": {
      "headerTitle": "sexuality_101",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/sexualityIcon.png",
      "description": "sexuality_101_content",
      "links": [
        {
          "text": "recursos",
          "internalRoute": {
            "route": "/(tabs)/info/[categories]/sexuality/resources",
            "params": {
              "headerTitle": "sexuality_resources",
              "backTitle": "back_button",
              "mainImage": "@/assets/images/sexualityIcon.png",
              "links": [
                {
                  "text": "Pregúntale a Alicia",
                  "url": "https://goaskalice.columbia.edu/"
                },
                {
                  "text": "Go Ask Alice",
                  "url": "https://goaskalice.columbia.edu/"
                },
                {
                  "text": "Scarleteen",
                  "url": "https://www.scarleteen.com"
                },
                {
                  "text": "Sex, etc.",
                  "url": "https://sexetc.org/"
                },
                {
                  "text": "TeenSource",
                  "url": "https://www.teensource.org/"
                },
                {
                  "text": "Gender Spectrum",
                  "url": "https://www.genderspectrum.org/"
                },
                {
                  "text": "YouTube",
                  "url": "https://www.youtube.com/channel/UCNJcf6GSphlzT8xIcNUqcwg"
                },
                {
                  "text": "Ibis Reproductive Health",
                  "url": "https://www.inclusivesrh.org/"
                },
                {
                  "text": "Conoce Tus Derechos",
                  "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
                },
                {
                  "text": "Know Your Rights",
                  "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
                },
                {
                  "text": "Sylvia Rivera Law",
                  "url": "https://srlp.org/"
                },
                {
                  "text": "Transgender Law Center",
                  "url": "https://transgenderlawcenter.org/"
                },
                {
                  "text": "Centro Nacional para la Igualdad Transgénero",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "National Center for Transgender Equality",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "Transgender Legal Defense & Education Fund",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "Trans Life Line",
                  "url": "https://translifeline.org/"
                },
                {
                  "text": "Trans Student Educational Resources",
                  "url": "https://transstudent.org/"
                },
                {
                  "text": "Trans Women of Color Collective",
                  "url": "https://www.twocc.us/"
                },
                {
                  "text": "the Taskforce",
                  "url": "https://www.thetaskforce.org/"
                }
              ],
              "items": [
                {
                  "id": 1,
                  "title": "sexuality_resources_heading_1",
                  "content": "sexuality_resources_content_1",
                  "isExpandable": true
                },
                {
                  "id": 2,
                  "title": "sexuality_resources_heading_2",
                  "content": "sexuality_resources_content_2",
                  "isExpandable": true
                },
                {
                  "id": 3,
                  "title": "sexuality_resources_heading_3",
                  "content": "sexuality_resources_content_3",
                  "isExpandable": true
                }
              ]
            }
          }
        },
        {
          "text": "resources",
          "internalRoute": {
            "route": "/(tabs)/info/[categories]/sexuality/resources",
            "params": {
              "headerTitle": "sexuality_resources",
              "backTitle": "back_button",
              "mainImage": "@/assets/images/sexualityIcon.png",
              "links": [
                {
                  "text": "Pregúntale a Alicia",
                  "url": "https://goaskalice.columbia.edu/"
                },
                {
                  "text": "Go Ask Alice",
                  "url": "https://goaskalice.columbia.edu/"
                },
                {
                  "text": "Scarleteen",
                  "url": "https://www.scarleteen.com"
                },
                {
                  "text": "Sex, etc.",
                  "url": "https://sexetc.org/"
                },
                {
                  "text": "TeenSource",
                  "url": "https://www.teensource.org/"
                },
                {
                  "text": "Gender Spectrum",
                  "url": "https://www.genderspectrum.org/"
                },
                {
                  "text": "YouTube",
                  "url": "https://www.youtube.com/channel/UCNJcf6GSphlzT8xIcNUqcwg"
                },
                {
                  "text": "Ibis Reproductive Health",
                  "url": "https://www.inclusivesrh.org/"
                },
                {
                  "text": "Conoce Tus Derechos",
                  "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
                },
                {
                  "text": "Know Your Rights",
                  "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
                },
                {
                  "text": "Sylvia Rivera Law",
                  "url": "https://srlp.org/"
                },
                {
                  "text": "Transgender Law Center",
                  "url": "https://transgenderlawcenter.org/"
                },
                {
                  "text": "Centro Nacional para la Igualdad Transgénero",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "National Center for Transgender Equality",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "Transgender Legal Defense & Education Fund",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "Trans Life Line",
                  "url": "https://translifeline.org/"
                },
                {
                  "text": "Trans Student Educational Resources",
                  "url": "https://transstudent.org/"
                },
                {
                  "text": "Trans Women of Color Collective",
                  "url": "https://www.twocc.us/"
                },
                {
                  "text": "the Taskforce",
                  "url": "https://www.thetaskforce.org/"
                }
              ],
              "items": [
                {
                  "id": 1,
                  "title": "sexuality_resources_heading_1",
                  "content": "sexuality_resources_content_1",
                  "isExpandable": true
                },
                {
                  "id": 2,
                  "title": "sexuality_resources_heading_2",
                  "content": "sexuality_resources_content_2",
                  "isExpandable": true
                },
                {
                  "id": 3,
                  "title": "sexuality_resources_heading_3",
                  "content": "sexuality_resources_content_3",
                  "isExpandable": true
                }
              ]
            }
          }
        },
        {
          "text": "Scarleteen",
          "url": "https://www.scarleteen.com/read/sex-sexuality/whats-sex"
        },
        {
          "text": "mira esta lista de definiciones",
          "url": "https://www.scarleteen.com/read/sex-sexuality/whats-sex"
        },
        {
          "text": "see this list of definitions",
          "url": "https://www.scarleteen.com/read/sex-sexuality/whats-sex"
        },
        {
          "text": "glosario de Sex Etc",
          "url": "https://sexetc.org/sex-ed/sex-terms/"
        },
        {
          "text": "Check out Sex Etc's glossary",
          "url": "https://sexetc.org/sex-ed/sex-terms/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "sexuality_101_heading_1",
          "content": "sexuality_101_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "sexuality_101_heading_2",
          "content": "sexuality_101_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "sexuality_101_heading_3",
          "content": "sexuality_101_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "sexuality_101_heading_4",
          "content": "sexuality_101_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "sexuality_101_heading_5",
          "content": "sexuality_101_content_5",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "1",
    "timestamp": 1751749021528
  },
  {
    "id": "352",
    "titleKey": "sexuality_101_heading_3",
    "descriptionKey": "sexuality_101_content_3",
    "route": "/(tabs)/info/[categories]/sexuality/sexuality-101?expandedItemId=2",
    "params": {
      "headerTitle": "sexuality_101",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/sexualityIcon.png",
      "description": "sexuality_101_content",
      "links": [
        {
          "text": "recursos",
          "internalRoute": {
            "route": "/(tabs)/info/[categories]/sexuality/resources",
            "params": {
              "headerTitle": "sexuality_resources",
              "backTitle": "back_button",
              "mainImage": "@/assets/images/sexualityIcon.png",
              "links": [
                {
                  "text": "Pregúntale a Alicia",
                  "url": "https://goaskalice.columbia.edu/"
                },
                {
                  "text": "Go Ask Alice",
                  "url": "https://goaskalice.columbia.edu/"
                },
                {
                  "text": "Scarleteen",
                  "url": "https://www.scarleteen.com"
                },
                {
                  "text": "Sex, etc.",
                  "url": "https://sexetc.org/"
                },
                {
                  "text": "TeenSource",
                  "url": "https://www.teensource.org/"
                },
                {
                  "text": "Gender Spectrum",
                  "url": "https://www.genderspectrum.org/"
                },
                {
                  "text": "YouTube",
                  "url": "https://www.youtube.com/channel/UCNJcf6GSphlzT8xIcNUqcwg"
                },
                {
                  "text": "Ibis Reproductive Health",
                  "url": "https://www.inclusivesrh.org/"
                },
                {
                  "text": "Conoce Tus Derechos",
                  "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
                },
                {
                  "text": "Know Your Rights",
                  "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
                },
                {
                  "text": "Sylvia Rivera Law",
                  "url": "https://srlp.org/"
                },
                {
                  "text": "Transgender Law Center",
                  "url": "https://transgenderlawcenter.org/"
                },
                {
                  "text": "Centro Nacional para la Igualdad Transgénero",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "National Center for Transgender Equality",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "Transgender Legal Defense & Education Fund",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "Trans Life Line",
                  "url": "https://translifeline.org/"
                },
                {
                  "text": "Trans Student Educational Resources",
                  "url": "https://transstudent.org/"
                },
                {
                  "text": "Trans Women of Color Collective",
                  "url": "https://www.twocc.us/"
                },
                {
                  "text": "the Taskforce",
                  "url": "https://www.thetaskforce.org/"
                }
              ],
              "items": [
                {
                  "id": 1,
                  "title": "sexuality_resources_heading_1",
                  "content": "sexuality_resources_content_1",
                  "isExpandable": true
                },
                {
                  "id": 2,
                  "title": "sexuality_resources_heading_2",
                  "content": "sexuality_resources_content_2",
                  "isExpandable": true
                },
                {
                  "id": 3,
                  "title": "sexuality_resources_heading_3",
                  "content": "sexuality_resources_content_3",
                  "isExpandable": true
                }
              ]
            }
          }
        },
        {
          "text": "resources",
          "internalRoute": {
            "route": "/(tabs)/info/[categories]/sexuality/resources",
            "params": {
              "headerTitle": "sexuality_resources",
              "backTitle": "back_button",
              "mainImage": "@/assets/images/sexualityIcon.png",
              "links": [
                {
                  "text": "Pregúntale a Alicia",
                  "url": "https://goaskalice.columbia.edu/"
                },
                {
                  "text": "Go Ask Alice",
                  "url": "https://goaskalice.columbia.edu/"
                },
                {
                  "text": "Scarleteen",
                  "url": "https://www.scarleteen.com"
                },
                {
                  "text": "Sex, etc.",
                  "url": "https://sexetc.org/"
                },
                {
                  "text": "TeenSource",
                  "url": "https://www.teensource.org/"
                },
                {
                  "text": "Gender Spectrum",
                  "url": "https://www.genderspectrum.org/"
                },
                {
                  "text": "YouTube",
                  "url": "https://www.youtube.com/channel/UCNJcf6GSphlzT8xIcNUqcwg"
                },
                {
                  "text": "Ibis Reproductive Health",
                  "url": "https://www.inclusivesrh.org/"
                },
                {
                  "text": "Conoce Tus Derechos",
                  "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
                },
                {
                  "text": "Know Your Rights",
                  "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
                },
                {
                  "text": "Sylvia Rivera Law",
                  "url": "https://srlp.org/"
                },
                {
                  "text": "Transgender Law Center",
                  "url": "https://transgenderlawcenter.org/"
                },
                {
                  "text": "Centro Nacional para la Igualdad Transgénero",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "National Center for Transgender Equality",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "Transgender Legal Defense & Education Fund",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "Trans Life Line",
                  "url": "https://translifeline.org/"
                },
                {
                  "text": "Trans Student Educational Resources",
                  "url": "https://transstudent.org/"
                },
                {
                  "text": "Trans Women of Color Collective",
                  "url": "https://www.twocc.us/"
                },
                {
                  "text": "the Taskforce",
                  "url": "https://www.thetaskforce.org/"
                }
              ],
              "items": [
                {
                  "id": 1,
                  "title": "sexuality_resources_heading_1",
                  "content": "sexuality_resources_content_1",
                  "isExpandable": true
                },
                {
                  "id": 2,
                  "title": "sexuality_resources_heading_2",
                  "content": "sexuality_resources_content_2",
                  "isExpandable": true
                },
                {
                  "id": 3,
                  "title": "sexuality_resources_heading_3",
                  "content": "sexuality_resources_content_3",
                  "isExpandable": true
                }
              ]
            }
          }
        },
        {
          "text": "Scarleteen",
          "url": "https://www.scarleteen.com/read/sex-sexuality/whats-sex"
        },
        {
          "text": "mira esta lista de definiciones",
          "url": "https://www.scarleteen.com/read/sex-sexuality/whats-sex"
        },
        {
          "text": "see this list of definitions",
          "url": "https://www.scarleteen.com/read/sex-sexuality/whats-sex"
        },
        {
          "text": "glosario de Sex Etc",
          "url": "https://sexetc.org/sex-ed/sex-terms/"
        },
        {
          "text": "Check out Sex Etc's glossary",
          "url": "https://sexetc.org/sex-ed/sex-terms/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "sexuality_101_heading_1",
          "content": "sexuality_101_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "sexuality_101_heading_2",
          "content": "sexuality_101_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "sexuality_101_heading_3",
          "content": "sexuality_101_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "sexuality_101_heading_4",
          "content": "sexuality_101_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "sexuality_101_heading_5",
          "content": "sexuality_101_content_5",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "2",
    "timestamp": 1751749023650
  },
  {
    "id": "353",
    "titleKey": "sexuality_101_heading_4",
    "descriptionKey": "sexuality_101_content_4",
    "route": "/(tabs)/info/[categories]/sexuality/sexuality-101?expandedItemId=3",
    "params": {
      "headerTitle": "sexuality_101",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/sexualityIcon.png",
      "description": "sexuality_101_content",
      "links": [
        {
          "text": "recursos",
          "internalRoute": {
            "route": "/(tabs)/info/[categories]/sexuality/resources",
            "params": {
              "headerTitle": "sexuality_resources",
              "backTitle": "back_button",
              "mainImage": "@/assets/images/sexualityIcon.png",
              "links": [
                {
                  "text": "Pregúntale a Alicia",
                  "url": "https://goaskalice.columbia.edu/"
                },
                {
                  "text": "Go Ask Alice",
                  "url": "https://goaskalice.columbia.edu/"
                },
                {
                  "text": "Scarleteen",
                  "url": "https://www.scarleteen.com"
                },
                {
                  "text": "Sex, etc.",
                  "url": "https://sexetc.org/"
                },
                {
                  "text": "TeenSource",
                  "url": "https://www.teensource.org/"
                },
                {
                  "text": "Gender Spectrum",
                  "url": "https://www.genderspectrum.org/"
                },
                {
                  "text": "YouTube",
                  "url": "https://www.youtube.com/channel/UCNJcf6GSphlzT8xIcNUqcwg"
                },
                {
                  "text": "Ibis Reproductive Health",
                  "url": "https://www.inclusivesrh.org/"
                },
                {
                  "text": "Conoce Tus Derechos",
                  "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
                },
                {
                  "text": "Know Your Rights",
                  "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
                },
                {
                  "text": "Sylvia Rivera Law",
                  "url": "https://srlp.org/"
                },
                {
                  "text": "Transgender Law Center",
                  "url": "https://transgenderlawcenter.org/"
                },
                {
                  "text": "Centro Nacional para la Igualdad Transgénero",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "National Center for Transgender Equality",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "Transgender Legal Defense & Education Fund",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "Trans Life Line",
                  "url": "https://translifeline.org/"
                },
                {
                  "text": "Trans Student Educational Resources",
                  "url": "https://transstudent.org/"
                },
                {
                  "text": "Trans Women of Color Collective",
                  "url": "https://www.twocc.us/"
                },
                {
                  "text": "the Taskforce",
                  "url": "https://www.thetaskforce.org/"
                }
              ],
              "items": [
                {
                  "id": 1,
                  "title": "sexuality_resources_heading_1",
                  "content": "sexuality_resources_content_1",
                  "isExpandable": true
                },
                {
                  "id": 2,
                  "title": "sexuality_resources_heading_2",
                  "content": "sexuality_resources_content_2",
                  "isExpandable": true
                },
                {
                  "id": 3,
                  "title": "sexuality_resources_heading_3",
                  "content": "sexuality_resources_content_3",
                  "isExpandable": true
                }
              ]
            }
          }
        },
        {
          "text": "resources",
          "internalRoute": {
            "route": "/(tabs)/info/[categories]/sexuality/resources",
            "params": {
              "headerTitle": "sexuality_resources",
              "backTitle": "back_button",
              "mainImage": "@/assets/images/sexualityIcon.png",
              "links": [
                {
                  "text": "Pregúntale a Alicia",
                  "url": "https://goaskalice.columbia.edu/"
                },
                {
                  "text": "Go Ask Alice",
                  "url": "https://goaskalice.columbia.edu/"
                },
                {
                  "text": "Scarleteen",
                  "url": "https://www.scarleteen.com"
                },
                {
                  "text": "Sex, etc.",
                  "url": "https://sexetc.org/"
                },
                {
                  "text": "TeenSource",
                  "url": "https://www.teensource.org/"
                },
                {
                  "text": "Gender Spectrum",
                  "url": "https://www.genderspectrum.org/"
                },
                {
                  "text": "YouTube",
                  "url": "https://www.youtube.com/channel/UCNJcf6GSphlzT8xIcNUqcwg"
                },
                {
                  "text": "Ibis Reproductive Health",
                  "url": "https://www.inclusivesrh.org/"
                },
                {
                  "text": "Conoce Tus Derechos",
                  "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
                },
                {
                  "text": "Know Your Rights",
                  "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
                },
                {
                  "text": "Sylvia Rivera Law",
                  "url": "https://srlp.org/"
                },
                {
                  "text": "Transgender Law Center",
                  "url": "https://transgenderlawcenter.org/"
                },
                {
                  "text": "Centro Nacional para la Igualdad Transgénero",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "National Center for Transgender Equality",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "Transgender Legal Defense & Education Fund",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "Trans Life Line",
                  "url": "https://translifeline.org/"
                },
                {
                  "text": "Trans Student Educational Resources",
                  "url": "https://transstudent.org/"
                },
                {
                  "text": "Trans Women of Color Collective",
                  "url": "https://www.twocc.us/"
                },
                {
                  "text": "the Taskforce",
                  "url": "https://www.thetaskforce.org/"
                }
              ],
              "items": [
                {
                  "id": 1,
                  "title": "sexuality_resources_heading_1",
                  "content": "sexuality_resources_content_1",
                  "isExpandable": true
                },
                {
                  "id": 2,
                  "title": "sexuality_resources_heading_2",
                  "content": "sexuality_resources_content_2",
                  "isExpandable": true
                },
                {
                  "id": 3,
                  "title": "sexuality_resources_heading_3",
                  "content": "sexuality_resources_content_3",
                  "isExpandable": true
                }
              ]
            }
          }
        },
        {
          "text": "Scarleteen",
          "url": "https://www.scarleteen.com/read/sex-sexuality/whats-sex"
        },
        {
          "text": "mira esta lista de definiciones",
          "url": "https://www.scarleteen.com/read/sex-sexuality/whats-sex"
        },
        {
          "text": "see this list of definitions",
          "url": "https://www.scarleteen.com/read/sex-sexuality/whats-sex"
        },
        {
          "text": "glosario de Sex Etc",
          "url": "https://sexetc.org/sex-ed/sex-terms/"
        },
        {
          "text": "Check out Sex Etc's glossary",
          "url": "https://sexetc.org/sex-ed/sex-terms/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "sexuality_101_heading_1",
          "content": "sexuality_101_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "sexuality_101_heading_2",
          "content": "sexuality_101_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "sexuality_101_heading_3",
          "content": "sexuality_101_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "sexuality_101_heading_4",
          "content": "sexuality_101_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "sexuality_101_heading_5",
          "content": "sexuality_101_content_5",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "3",
    "timestamp": 1751749027274
  },
  {
    "id": "354",
    "titleKey": "sexuality_101_heading_5",
    "descriptionKey": "sexuality_101_content_5",
    "route": "/(tabs)/info/[categories]/sexuality/sexuality-101?expandedItemId=4",
    "params": {
      "headerTitle": "sexuality_101",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/sexualityIcon.png",
      "description": "sexuality_101_content",
      "links": [
        {
          "text": "recursos",
          "internalRoute": {
              "route": "/(tabs)/info/[categories]/sexuality/resources",
            "params": {
              "headerTitle": "sexuality_resources",
              "backTitle": "back_button",
              "mainImage": "@/assets/images/sexualityIcon.png",
              "links": [
                {
                  "text": "Pregúntale a Alicia",
                  "url": "https://goaskalice.columbia.edu/"
                },
                {
                  "text": "Go Ask Alice",
                  "url": "https://goaskalice.columbia.edu/"
                },
                {
                  "text": "Scarleteen",
                  "url": "https://www.scarleteen.com"
                },
                {
                  "text": "Sex, etc.",
                  "url": "https://sexetc.org/"
                },
                {
                  "text": "TeenSource",
                  "url": "https://www.teensource.org/"
                },
                {
                  "text": "Gender Spectrum",
                  "url": "https://www.genderspectrum.org/"
                },
                {
                  "text": "YouTube",
                  "url": "https://www.youtube.com/channel/UCNJcf6GSphlzT8xIcNUqcwg"
                },
                {
                  "text": "Ibis Reproductive Health",
                  "url": "https://www.inclusivesrh.org/"
                },
                {
                  "text": "Conoce Tus Derechos",
                  "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
                },
                {
                  "text": "Know Your Rights",
                  "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
                },
                {
                  "text": "Sylvia Rivera Law",
                  "url": "https://srlp.org/"
                },
                {
                  "text": "Transgender Law Center",
                  "url": "https://transgenderlawcenter.org/"
                },
                {
                  "text": "Centro Nacional para la Igualdad Transgénero",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "National Center for Transgender Equality",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "Transgender Legal Defense & Education Fund",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "Trans Life Line",
                  "url": "https://translifeline.org/"
                },
                {
                  "text": "Trans Student Educational Resources",
                  "url": "https://transstudent.org/"
                },
                {
                  "text": "Trans Women of Color Collective",
                  "url": "https://www.twocc.us/"
                },
                {
                  "text": "the Taskforce",
                  "url": "https://www.thetaskforce.org/"
                }
              ],
              "items": [
                {
                  "id": 1,
                  "title": "sexuality_resources_heading_1",
                  "content": "sexuality_resources_content_1",
                  "isExpandable": true
                },
                {
                  "id": 2,
                  "title": "sexuality_resources_heading_2",
                  "content": "sexuality_resources_content_2",
                  "isExpandable": true
                },
                {
                  "id": 3,
                  "title": "sexuality_resources_heading_3",
                  "content": "sexuality_resources_content_3",
                  "isExpandable": true
                }
              ]
            }
          }
        },
        {
          "text": "resources",
          "internalRoute": {
            "route": "/(tabs)/info/[categories]/sexuality/resources",
            "params": {
              "headerTitle": "sexuality_resources",
              "backTitle": "back_button",
              "mainImage": "@/assets/images/sexualityIcon.png",
              "links": [
                {
                  "text": "Pregúntale a Alicia",
                  "url": "https://goaskalice.columbia.edu/"
                },
                {
                  "text": "Go Ask Alice",
                  "url": "https://goaskalice.columbia.edu/"
                },
                {
                  "text": "Scarleteen",
                  "url": "https://www.scarleteen.com"
                },
                {
                  "text": "Sex, etc.",
                  "url": "https://sexetc.org/"
                },
                {
                  "text": "TeenSource",
                  "url": "https://www.teensource.org/"
                },
                {
                  "text": "Gender Spectrum",
                  "url": "https://www.genderspectrum.org/"
                },
                {
                  "text": "YouTube",
                  "url": "https://www.youtube.com/channel/UCNJcf6GSphlzT8xIcNUqcwg"
                },
                {
                  "text": "Ibis Reproductive Health",
                  "url": "https://www.inclusivesrh.org/"
                },
                {
                  "text": "Conoce Tus Derechos",
                  "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
                },
                {
                  "text": "Know Your Rights",
                  "url": "https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf"
                },
                {
                  "text": "Sylvia Rivera Law",
                  "url": "https://srlp.org/"
                },
                {
                  "text": "Transgender Law Center",
                  "url": "https://transgenderlawcenter.org/"
                },
                {
                  "text": "Centro Nacional para la Igualdad Transgénero",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "National Center for Transgender Equality",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "Transgender Legal Defense & Education Fund",
                  "url": "https://transequality.org/about-us"
                },
                {
                  "text": "Trans Life Line",
                  "url": "https://translifeline.org/"
                },
                {
                  "text": "Trans Student Educational Resources",
                  "url": "https://transstudent.org/"
                },
                {
                  "text": "Trans Women of Color Collective",
                  "url": "https://www.twocc.us/"
                },
                {
                  "text": "the Taskforce",
                  "url": "https://www.thetaskforce.org/"
                }
              ],
              "items": [
                {
                  "id": 1,
                  "title": "sexuality_resources_heading_1",
                  "content": "sexuality_resources_content_1",
                  "isExpandable": true
                },
                {
                  "id": 2,
                  "title": "sexuality_resources_heading_2",
                  "content": "sexuality_resources_content_2",
                  "isExpandable": true
                },
                {
                  "id": 3,
                  "title": "sexuality_resources_heading_3",
                  "content": "sexuality_resources_content_3",
                  "isExpandable": true
                }
              ]
            }
          }
        },
        {
          "text": "Scarleteen",
          "url": "https://www.scarleteen.com/read/sex-sexuality/whats-sex"
        },
        {
          "text": "mira esta lista de definiciones",
          "url": "https://www.scarleteen.com/read/sex-sexuality/whats-sex"
        },
        {
          "text": "see this list of definitions",
          "url": "https://www.scarleteen.com/read/sex-sexuality/whats-sex"
        },
        {
          "text": "glosario de Sex Etc",
          "url": "https://sexetc.org/sex-ed/sex-terms/"
        },
        {
          "text": "Check out Sex Etc's glossary",
          "url": "https://sexetc.org/sex-ed/sex-terms/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "sexuality_101_heading_1",
          "content": "sexuality_101_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "sexuality_101_heading_2",
          "content": "sexuality_101_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "sexuality_101_heading_3",
          "content": "sexuality_101_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "sexuality_101_heading_4",
          "content": "sexuality_101_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "sexuality_101_heading_5",
          "content": "sexuality_101_content_5",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "4",
    "timestamp": 1751749029250
  },
  {
    "id": "355",
    "titleKey": "sexuality_consent",
    "descriptionKey": "sexuality_consent_content",
    "route": "/(tabs)/info/[categories]/sexuality/consent",
    "params": {
      "headerTitle": "sexuality_consent",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/sexualityIcon.png",
      "description": "sexuality_consent_content",
      "boldTexts": [],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751749034288
  },
  {
    "id": "356",
    "titleKey": "sexuality_practicing_abstinence",
    "descriptionKey": "sexuality_practicing_abstinence_content",
    "route": "/(tabs)/info/[categories]/sexuality/practicing-abstinence",
    "params": {
      "headerTitle": "sexuality_practicing_abstinence",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/sexualityIcon.png",
      "description": "sexuality_practicing_abstinence_content",
      "boldTexts": [],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751749039330
  },
  {
    "id": "357",
    "titleKey": "sexuality_improving_sex_life",
    "descriptionKey": "sexuality_improving_sex_life_content",
    "route": "/(tabs)/info/[categories]/sexuality/sex-life",
    "params": {
      "headerTitle": "sexuality_improving_sex_life",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/sexualityIcon.png",
      "description": "sexuality_improving_sex_life_content",
      "links": [
        {
          "text": "Scarleteen",
          "url": "https://www.scarleteen.com"
        },
        {
          "text": "Sex etc",
          "url": "https://sexetc.org/"
        },
        {
          "text": "Mira este vídeo",
          "url": "https://www.youtube.com/watch?v=xoYxd3E3UXU"
        },
        {
          "text": "Check out this video",
          "url": "https://www.youtube.com/watch?v=xoYxd3E3UXU"
        }
      ],
      "boldTexts": [],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751749051881
  },
  {
    "id": "358",
    "titleKey": "miscarriage",
    "descriptionKey": "miscarriage_content",
    "route": "/(tabs)/info/[categories]/miscarriage",
    "params": {
      "headerTitle": "miscarriage",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/miscarriageIcon.png",
      "description": "miscarriage_content",
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "treatment_options",
          "content": "sexuality_101_content",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/sexuality/sexuality-101",
          "routeParams": {
            "headerTitle": "treatment_options",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/sexualityIcon.png",
            "description": "treatment_options_content",
            "source": "American Family Physician",
            "boldTexts": [
              "Observa y espera",
              "Tratamiento quirúrgico/ procedimiento de succión",
              "Medicación",
              "Watch and wait",
              "Surgical treatment/ suction procedure",
              "Medication"
            ]
          }
        },
        {
          "id": 2,
          "title": "emotional_care",
          "content": "emotional_care_content",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/miscarriage/emotional-care",
          "routeParams": {
            "headerTitle": "emotional_care",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/miscarriageIcon.png",
            "description": "emotional_care_content",
            "source": "Everyday Feminism"
          }
        },
        {
          "id": 3,
          "title": "shared_stories",
          "content": "shared_stories_content",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/miscarriage/shared-stories",
          "routeParams": {
            "headerTitle": "shared_stories",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/miscarriageIcon.png",
            "links": [
              {
                "text": "Sue",
                "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
              },
              {
                "text": "Jennine",
                "url": "https://www.mothermag.com/miscarriage-stories/"
              },
              {
                "text": "Gabrielle",
                "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
              },
              {
                "text": "Lisa",
                "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
              },
              {
                "text": "Irene",
                "url": "https://www.mothermag.com/miscarriage-stories/"
              },
              {
                "text": "Trisha",
                "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
              },
              {
                "text": "Kelli",
                "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
              },
              {
                "text": "Jimasia",
                "url": "https://www.mothermag.com/miscarriage-stories/"
              }
            ],
            "items": [
              {
                "id": 1,
                "title": "shared_stories_heading_1",
                "content": "shared_stories_content_1",
                "isExpandable": true
              },
              {
                "id": 2,
                "title": "shared_stories_heading_2",
                "content": "shared_stories_content_2",
                "isExpandable": true
              },
              {
                "id": 3,
                "title": "shared_stories_heading_3",
                "content": "shared_stories_content_3",
                "isExpandable": true
              },
              {
                "id": 4,
                "title": "shared_stories_heading_4",
                "content": "shared_stories_content_4",
                "isExpandable": true
              },
              {
                "id": 5,
                "title": "shared_stories_heading_5",
                "content": "shared_stories_content_5",
                "isExpandable": true
              },
              {
                "id": 6,
                "title": "shared_stories_heading_6",
                "content": "shared_stories_content_6",
                "isExpandable": true
              },
              {
                "id": 7,
                "title": "shared_stories_heading_7",
                "content": "shared_stories_content_7",
                "isExpandable": true
              },
              {
                "id": 8,
                "title": "shared_stories_heading_8",
                "content": "shared_stories_content_8",
                "isExpandable": true
              }
            ]
          }
        },
        {
          "id": 4,
          "title": "miscarriage_faqs",
          "content": "miscarriage_faqs_content",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/miscarriage/miscarriage-faqs",
          "routeParams": {
            "headerTitle": "miscarriage_faqs",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/miscarriageIcon.png",
            "description": "miscarriage_faqs_content",
            "source": "Parents Magazine, the Miscarriage Association",
            "links": [
              {
                "text": "Miscarriage Association",
                "url": "https://www.miscarriageassociation.org.uk/"
              }
            ],
            "items": [
              {
                "id": 1,
                "title": "miscarriage_faqs_heading_1",
                "content": "miscarriage_faqs_content_1",
                "isExpandable": true
              },
              {
                "id": 2,
                "title": "miscarriage_faqs_heading_2",
                "content": "miscarriage_faqs_content_2",
                "isExpandable": true
              },
              {
                "id": 3,
                "title": "miscarriage_faqs_heading_3",
                "content": "miscarriage_faqs_content_3",
                "isExpandable": true
              },
              {
                "id": 4,
                "title": "miscarriage_faqs_heading_4",
                "content": "miscarriage_faqs_content_4",
                "isExpandable": true
              },
              {
                "id": 5,
                "title": "miscarriage_faqs_heading_6",
                "content": "miscarriage_faqs_content_6",
                "isExpandable": true
              }
            ]
          }
        },
        {
          "id": 5,
          "title": "resources",
          "content": "miscarriage_resources_content",
          "isExpandable": false,
          "route": "/(tabs)/info/[categories]/miscarriage/resources",
          "routeParams": {
            "headerTitle": "resources",
            "backTitle": "back_button",
            "mainImage": "@/assets/images/miscarriageIcon.png",
            "description": "miscarriage_resources_content",
            "links": [
              {
                "text": "All-Options Talkline",
                "url": "https://www.alloptions.org/talkline/"
              },
              {
                "text": "The Miscarriage Association",
                "url": "https://www.miscarriageassociation.org.uk/"
              },
              {
                "text": "@IHadaMiscarriage",
                "url": "https://www.instagram.com/ihadamiscarriage"
              },
              {
                "text": "aquí",
                "url": "http://shop.drjessicazucker.com/"
              }
            ]
          }
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751749088833
  },
  {
    "id": "359",
    "titleKey": "treatment_options",
    "descriptionKey": "treatment_options_content",
    "route": "/(tabs)/info/[categories]/miscarriage/treatment-options",
    "params": {
      "headerTitle": "treatment_options",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/sexualityIcon.png",
      "description": "treatment_options_content",
      "source": "American Family Physician",
      "boldTexts": [
        "Observa y espera",
        "Tratamiento quirúrgico/ procedimiento de succión",
        "Medicación",
        "Watch and wait",
        "Surgical treatment/ suction procedure",
        "Medication"
      ],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751749091737
  },
  {
    "id": "360",
    "titleKey": "emotional_care",
    "descriptionKey": "emotional_care_content",
    "route": "/(tabs)/info/[categories]/miscarriage/emotional-care",
    "params": {
      "headerTitle": "emotional_care",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/miscarriageIcon.png",
      "description": "emotional_care_content",
      "source": "Everyday Feminism",
      "boldTexts": [],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751749096512
  },
  {
    "id": "361",
    "titleKey": "shared_stories",
    "descriptionKey": "",
    "route": "/(tabs)/info/[categories]/miscarriage/shared-stories",
    "params": {
      "headerTitle": "shared_stories",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/miscarriageIcon.png",
      "links": [
        {
          "text": "Sue",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Jennine",
          "url": "https://www.mothermag.com/miscarriage-stories/"
        },
        {
          "text": "Gabrielle",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Lisa",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Irene",
          "url": "https://www.mothermag.com/miscarriage-stories/"
        },
        {
          "text": "Trisha",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Kelli",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Jimasia",
          "url": "https://www.mothermag.com/miscarriage-stories/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "shared_stories_heading_1",
          "content": "shared_stories_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "shared_stories_heading_2",
          "content": "shared_stories_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "shared_stories_heading_3",
          "content": "shared_stories_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "shared_stories_heading_4",
          "content": "shared_stories_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "shared_stories_heading_5",
          "content": "shared_stories_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "shared_stories_heading_6",
          "content": "shared_stories_content_6",
          "isExpandable": true
        },
        {
          "id": 7,
          "title": "shared_stories_heading_7",
          "content": "shared_stories_content_7",
          "isExpandable": true
        },
        {
          "id": 8,
          "title": "shared_stories_heading_8",
          "content": "shared_stories_content_8",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751749109107
  },
  {
    "id": "362",
    "titleKey": "shared_stories_heading_1",
    "descriptionKey": "shared_stories_content_1",
    "route": "/(tabs)/info/[categories]/miscarriage/shared-stories?expandedItemId=0",
    "params": {
      "headerTitle": "shared_stories",
      "backTitle": "back_button",
      "mainImage": "@/src/assets/images/miscarriageIcon.png",
      "links": [
        {
          "text": "Sue",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Jennine",
          "url": "https://www.mothermag.com/miscarriage-stories/"
        },
        {
          "text": "Gabrielle",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Lisa",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Irene",
          "url": "https://www.mothermag.com/miscarriage-stories/"
        },
        {
          "text": "Trisha",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Kelli",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Jimasia",
          "url": "https://www.mothermag.com/miscarriage-stories/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "shared_stories_heading_1",
          "content": "shared_stories_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "shared_stories_heading_2",
          "content": "shared_stories_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "shared_stories_heading_3",
          "content": "shared_stories_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "shared_stories_heading_4",
          "content": "shared_stories_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "shared_stories_heading_5",
          "content": "shared_stories_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "shared_stories_heading_6",
          "content": "shared_stories_content_6",
          "isExpandable": true
        },
        {
          "id": 7,
          "title": "shared_stories_heading_7",
          "content": "shared_stories_content_7",
          "isExpandable": true
        },
        {
          "id": 8,
          "title": "shared_stories_heading_8",
          "content": "shared_stories_content_8",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "0",
    "timestamp": 1751749110621
  },
  {
    "id": "363",
    "titleKey": "shared_stories_heading_2",
    "descriptionKey": "shared_stories_content_2",
    "route": "/(tabs)/info/[categories]/miscarriage/shared-stories?expandedItemId=1",
    "params": {
      "headerTitle": "shared_stories",
      "backTitle": "back_button",
      "mainImage": "@/src/assets/images/miscarriageIcon.png",
      "links": [
        {
          "text": "Sue",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Jennine",
          "url": "https://www.mothermag.com/miscarriage-stories/"
        },
        {
          "text": "Gabrielle",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Lisa",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Irene",
          "url": "https://www.mothermag.com/miscarriage-stories/"
        },
        {
          "text": "Trisha",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Kelli",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Jimasia",
          "url": "https://www.mothermag.com/miscarriage-stories/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "shared_stories_heading_1",
          "content": "shared_stories_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "shared_stories_heading_2",
          "content": "shared_stories_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "shared_stories_heading_3",
          "content": "shared_stories_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "shared_stories_heading_4",
          "content": "shared_stories_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "shared_stories_heading_5",
          "content": "shared_stories_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "shared_stories_heading_6",
          "content": "shared_stories_content_6",
          "isExpandable": true
        },
        {
          "id": 7,
          "title": "shared_stories_heading_7",
          "content": "shared_stories_content_7",
          "isExpandable": true
        },
        {
          "id": 8,
          "title": "shared_stories_heading_8",
          "content": "shared_stories_content_8",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "1",
    "timestamp": 1751749115292
  },
  {
    "id": "364",
    "titleKey": "shared_stories_heading_3",
    "descriptionKey": "shared_stories_content_3",
    "route": "/(tabs)/info/[categories]/miscarriage/shared-stories?expandedItemId=2",
    "params": {
      "headerTitle": "shared_stories",
      "backTitle": "back_button",
      "mainImage": "@/src/assets/images/miscarriageIcon.png",
      "links": [
        {
          "text": "Sue",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Jennine",
          "url": "https://www.mothermag.com/miscarriage-stories/"
        },
        {
          "text": "Gabrielle",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Lisa",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Irene",
          "url": "https://www.mothermag.com/miscarriage-stories/"
        },
        {
          "text": "Trisha",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Kelli",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Jimasia",
          "url": "https://www.mothermag.com/miscarriage-stories/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "shared_stories_heading_1",
          "content": "shared_stories_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "shared_stories_heading_2",
          "content": "shared_stories_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "shared_stories_heading_3",
          "content": "shared_stories_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "shared_stories_heading_4",
          "content": "shared_stories_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "shared_stories_heading_5",
          "content": "shared_stories_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "shared_stories_heading_6",
          "content": "shared_stories_content_6",
          "isExpandable": true
        },
        {
          "id": 7,
          "title": "shared_stories_heading_7",
          "content": "shared_stories_content_7",
          "isExpandable": true
        },
        {
          "id": 8,
          "title": "shared_stories_heading_8",
          "content": "shared_stories_content_8",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "2",
    "timestamp": 1751749117497
  },
  {
    "id": "365",
    "titleKey": "shared_stories_heading_4",
    "descriptionKey": "shared_stories_content_4",
    "route": "/(tabs)/info/[categories]/miscarriage/shared-stories?expandedItemId=3",
    "params": {
      "headerTitle": "shared_stories",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/miscarriageIcon.png",
      "links": [
        {
          "text": "Sue",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Jennine",
          "url": "https://www.mothermag.com/miscarriage-stories/"
        },
        {
          "text": "Gabrielle",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Lisa",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Irene",
          "url": "https://www.mothermag.com/miscarriage-stories/"
        },
        {
          "text": "Trisha",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Kelli",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Jimasia",
          "url": "https://www.mothermag.com/miscarriage-stories/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "shared_stories_heading_1",
          "content": "shared_stories_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "shared_stories_heading_2",
          "content": "shared_stories_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "shared_stories_heading_3",
          "content": "shared_stories_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "shared_stories_heading_4",
          "content": "shared_stories_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "shared_stories_heading_5",
          "content": "shared_stories_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "shared_stories_heading_6",
          "content": "shared_stories_content_6",
          "isExpandable": true
        },
        {
          "id": 7,
          "title": "shared_stories_heading_7",
          "content": "shared_stories_content_7",
          "isExpandable": true
        },
        {
          "id": 8,
          "title": "shared_stories_heading_8",
          "content": "shared_stories_content_8",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "3",
    "timestamp": 1751749122216
  },
  {
    "id": "366",
    "titleKey": "shared_stories_heading_5",
    "descriptionKey": "shared_stories_content_5",
    "route": "/(tabs)/info/[categories]/miscarriage/shared-stories?expandedItemId=4",
    "params": {
      "headerTitle": "shared_stories",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/miscarriageIcon.png",
      "links": [
        {
          "text": "Sue",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Jennine",
          "url": "https://www.mothermag.com/miscarriage-stories/"
        },
        {
          "text": "Gabrielle",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Lisa",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Irene",
          "url": "https://www.mothermag.com/miscarriage-stories/"
        },
        {
          "text": "Trisha",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Kelli",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Jimasia",
          "url": "https://www.mothermag.com/miscarriage-stories/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "shared_stories_heading_1",
          "content": "shared_stories_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "shared_stories_heading_2",
          "content": "shared_stories_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "shared_stories_heading_3",
          "content": "shared_stories_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "shared_stories_heading_4",
          "content": "shared_stories_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "shared_stories_heading_5",
          "content": "shared_stories_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "shared_stories_heading_6",
          "content": "shared_stories_content_6",
          "isExpandable": true
        },
        {
          "id": 7,
          "title": "shared_stories_heading_7",
          "content": "shared_stories_content_7",
          "isExpandable": true
        },
        {
          "id": 8,
          "title": "shared_stories_heading_8",
          "content": "shared_stories_content_8",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "4",
    "timestamp": 1751749125918
  },
  {
    "id": "367",
    "titleKey": "shared_stories_heading_6",
    "descriptionKey": "shared_stories_content_6",
    "route": "/(tabs)/info/[categories]/miscarriage/shared-stories?expandedItemId=5",
    "params": {
      "headerTitle": "shared_stories",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/miscarriageIcon.png",
      "links": [
        {
          "text": "Sue",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Jennine",
          "url": "https://www.mothermag.com/miscarriage-stories/"
        },
        {
          "text": "Gabrielle",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Lisa",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Irene",
          "url": "https://www.mothermag.com/miscarriage-stories/"
        },
        {
          "text": "Trisha",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Kelli",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Jimasia",
          "url": "https://www.mothermag.com/miscarriage-stories/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "shared_stories_heading_1",
          "content": "shared_stories_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "shared_stories_heading_2",
          "content": "shared_stories_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "shared_stories_heading_3",
          "content": "shared_stories_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "shared_stories_heading_4",
          "content": "shared_stories_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "shared_stories_heading_5",
          "content": "shared_stories_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "shared_stories_heading_6",
          "content": "shared_stories_content_6",
          "isExpandable": true
        },
        {
          "id": 7,
          "title": "shared_stories_heading_7",
          "content": "shared_stories_content_7",
          "isExpandable": true
        },
        {
          "id": 8,
          "title": "shared_stories_heading_8",
          "content": "shared_stories_content_8",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "5",
    "timestamp": 1751749231087
  },
  {
    "id": "368",
    "titleKey": "shared_stories_heading_7",
    "descriptionKey": "shared_stories_content_7",
    "route": "/(tabs)/info/[categories]/miscarriage/shared-stories?expandedItemId=6",
    "params": {
      "headerTitle": "shared_stories",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/miscarriageIcon.png",
      "links": [
        {
          "text": "Sue",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Jennine",
          "url": "https://www.mothermag.com/miscarriage-stories/"
        },
        {
          "text": "Gabrielle",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Lisa",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Irene",
          "url": "https://www.mothermag.com/miscarriage-stories/"
        },
        {
          "text": "Trisha",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Kelli",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Jimasia",
          "url": "https://www.mothermag.com/miscarriage-stories/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "shared_stories_heading_1",
          "content": "shared_stories_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "shared_stories_heading_2",
          "content": "shared_stories_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "shared_stories_heading_3",
          "content": "shared_stories_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "shared_stories_heading_4",
          "content": "shared_stories_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "shared_stories_heading_5",
          "content": "shared_stories_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "shared_stories_heading_6",
          "content": "shared_stories_content_6",
          "isExpandable": true
        },
        {
          "id": 7,
          "title": "shared_stories_heading_7",
          "content": "shared_stories_content_7",
          "isExpandable": true
        },
        {
          "id": 8,
          "title": "shared_stories_heading_8",
          "content": "shared_stories_content_8",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "6",
    "timestamp": 1751749233151
  },
  {
    "id": "369",
    "titleKey": "shared_stories_heading_8",
    "descriptionKey": "shared_stories_content_8",
    "route": "/(tabs)/info/[categories]/miscarriage/shared-stories?expandedItemId=7",
    "params": {
      "headerTitle": "shared_stories",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/miscarriageIcon.png",
      "links": [
        {
          "text": "Sue",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Jennine",
          "url": "https://www.mothermag.com/miscarriage-stories/"
        },
        {
          "text": "Gabrielle",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Lisa",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Irene",
          "url": "https://www.mothermag.com/miscarriage-stories/"
        },
        {
          "text": "Trisha",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Kelli",
          "url": "https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html"
        },
        {
          "text": "Jimasia",
          "url": "https://www.mothermag.com/miscarriage-stories/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "shared_stories_heading_1",
          "content": "shared_stories_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "shared_stories_heading_2",
          "content": "shared_stories_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "shared_stories_heading_3",
          "content": "shared_stories_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "shared_stories_heading_4",
          "content": "shared_stories_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "shared_stories_heading_5",
          "content": "shared_stories_content_5",
          "isExpandable": true
        },
        {
          "id": 6,
          "title": "shared_stories_heading_6",
          "content": "shared_stories_content_6",
          "isExpandable": true
        },
        {
          "id": 7,
          "title": "shared_stories_heading_7",
          "content": "shared_stories_content_7",
          "isExpandable": true
        },
        {
          "id": 8,
          "title": "shared_stories_heading_8",
          "content": "shared_stories_content_8",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "7",
    "timestamp": 1751749235959
  },
  {
    "id": "370",
    "titleKey": "miscarriage_faqs",
    "descriptionKey": "miscarriage_faqs_content",
    "route": "/(tabs)/info/[categories]/miscarriage/miscarriage-faqs",
    "params": {
      "headerTitle": "miscarriage_faqs",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/miscarriageIcon.png",
      "description": "miscarriage_faqs_content",
      "source": "Parents Magazine, the Miscarriage Association",
      "links": [
        {
          "text": "Miscarriage Association",
          "url": "https://www.miscarriageassociation.org.uk/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "miscarriage_faqs_heading_1",
          "content": "miscarriage_faqs_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "miscarriage_faqs_heading_2",
          "content": "miscarriage_faqs_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "miscarriage_faqs_heading_3",
          "content": "miscarriage_faqs_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "miscarriage_faqs_heading_4",
          "content": "miscarriage_faqs_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "miscarriage_faqs_heading_6",
          "content": "miscarriage_faqs_content_6",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751749252557
  },
  {
    "id": "371",
    "titleKey": "miscarriage_faqs_heading_1",
    "descriptionKey": "miscarriage_faqs_content_1",
    "route": "/(tabs)/info/[categories]/miscarriage/miscarriage-faqs?expandedItemId=0",
    "params": {
      "headerTitle": "miscarriage_faqs",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/miscarriageIcon.png",
      "description": "miscarriage_faqs_content",
      "source": "Parents Magazine, the Miscarriage Association",
      "links": [
        {
          "text": "Miscarriage Association",
          "url": "https://www.miscarriageassociation.org.uk/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "miscarriage_faqs_heading_1",
          "content": "miscarriage_faqs_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "miscarriage_faqs_heading_2",
          "content": "miscarriage_faqs_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "miscarriage_faqs_heading_3",
          "content": "miscarriage_faqs_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "miscarriage_faqs_heading_4",
          "content": "miscarriage_faqs_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "miscarriage_faqs_heading_6",
          "content": "miscarriage_faqs_content_6",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "0",
    "timestamp": 1751749254169
  },
  {
    "id": "372",
    "titleKey": "miscarriage_faqs_heading_2",
    "descriptionKey": "miscarriage_faqs_content_2",
    "route": "/(tabs)/info/[categories]/miscarriage/miscarriage-faqs?expandedItemId=1",
    "params": {
      "headerTitle": "miscarriage_faqs",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/miscarriageIcon.png",
      "description": "miscarriage_faqs_content",
      "source": "Parents Magazine, the Miscarriage Association",
      "links": [
        {
          "text": "Miscarriage Association",
          "url": "https://www.miscarriageassociation.org.uk/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "miscarriage_faqs_heading_1",
          "content": "miscarriage_faqs_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "miscarriage_faqs_heading_2",
          "content": "miscarriage_faqs_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "miscarriage_faqs_heading_3",
          "content": "miscarriage_faqs_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "miscarriage_faqs_heading_4",
          "content": "miscarriage_faqs_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "miscarriage_faqs_heading_6",
          "content": "miscarriage_faqs_content_6",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "1",
    "timestamp": 1751749257223
  },
  {
    "id": "373",
    "titleKey": "miscarriage_faqs_heading_3",
    "descriptionKey": "miscarriage_faqs_content_3",
    "route": "/(tabs)/info/[categories]/miscarriage/miscarriage-faqs?expandedItemId=2",
    "params": {
      "headerTitle": "miscarriage_faqs",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/miscarriageIcon.png",
      "description": "miscarriage_faqs_content",
      "source": "Parents Magazine, the Miscarriage Association",
      "links": [
        {
          "text": "Miscarriage Association",
          "url": "https://www.miscarriageassociation.org.uk/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "miscarriage_faqs_heading_1",
          "content": "miscarriage_faqs_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "miscarriage_faqs_heading_2",
          "content": "miscarriage_faqs_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "miscarriage_faqs_heading_3",
          "content": "miscarriage_faqs_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "miscarriage_faqs_heading_4",
          "content": "miscarriage_faqs_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "miscarriage_faqs_heading_6",
          "content": "miscarriage_faqs_content_6",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "2",
    "timestamp": 1751749259203
  },
  {
    "id": "374",
    "titleKey": "miscarriage_faqs_heading_4",
    "descriptionKey": "miscarriage_faqs_content_4",
    "route": "/(tabs)/info/[categories]/miscarriage/miscarriage-faqs?expandedItemId=3",
    "params": {
      "headerTitle": "miscarriage_faqs",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/miscarriageIcon.png",
      "description": "miscarriage_faqs_content",
      "source": "Parents Magazine, the Miscarriage Association",
      "links": [
        {
          "text": "Miscarriage Association",
          "url": "https://www.miscarriageassociation.org.uk/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "miscarriage_faqs_heading_1",
          "content": "miscarriage_faqs_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "miscarriage_faqs_heading_2",
          "content": "miscarriage_faqs_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "miscarriage_faqs_heading_3",
          "content": "miscarriage_faqs_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "miscarriage_faqs_heading_4",
          "content": "miscarriage_faqs_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "miscarriage_faqs_heading_6",
          "content": "miscarriage_faqs_content_6",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "3",
    "timestamp": 1751749261220
  },
  {
    "id": "375",
    "titleKey": "miscarriage_faqs_heading_6",
    "descriptionKey": "miscarriage_faqs_content_6",
    "route": "/(tabs)/info/[categories]/miscarriage/miscarriage-faqs?expandedItemId=4",
    "params": {
      "headerTitle": "miscarriage_faqs",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/miscarriageIcon.png",
      "description": "miscarriage_faqs_content",
      "source": "Parents Magazine, the Miscarriage Association",
      "links": [
        {
          "text": "Miscarriage Association",
          "url": "https://www.miscarriageassociation.org.uk/"
        }
      ],
      "boldTexts": [],
      "items": [
        {
          "id": 1,
          "title": "miscarriage_faqs_heading_1",
          "content": "miscarriage_faqs_content_1",
          "isExpandable": true
        },
        {
          "id": 2,
          "title": "miscarriage_faqs_heading_2",
          "content": "miscarriage_faqs_content_2",
          "isExpandable": true
        },
        {
          "id": 3,
          "title": "miscarriage_faqs_heading_3",
          "content": "miscarriage_faqs_content_3",
          "isExpandable": true
        },
        {
          "id": 4,
          "title": "miscarriage_faqs_heading_4",
          "content": "miscarriage_faqs_content_4",
          "isExpandable": true
        },
        {
          "id": 5,
          "title": "miscarriage_faqs_heading_6",
          "content": "miscarriage_faqs_content_6",
          "isExpandable": true
        }
      ],
      "cards": false,
      "cardsTwo": false
    },
    "expandedItemId": "4",
    "timestamp": 1751749263969
  },
  {
    "id": "376",
    "titleKey": "resources",
    "descriptionKey": "miscarriage_resources_content",
    "route": "/(tabs)/info/[categories]/miscarriage/resources",
    "params": {
      "headerTitle": "resources",
      "backTitle": "back_button",
      "mainImage": "@/assets/images/miscarriageIcon.png",
      "description": "miscarriage_resources_content",
      "links": [
        {
          "text": "All-Options Talkline",
          "url": "https://www.alloptions.org/talkline/"
        },
        {
          "text": "The Miscarriage Association",
          "url": "https://www.miscarriageassociation.org.uk/"
        },
        {
          "text": "@IHadaMiscarriage",
          "url": "https://www.instagram.com/ihadamiscarriage"
        },
        {
          "text": "aquí",
          "url": "http://shop.drjessicazucker.com/"
        }
      ],
      "boldTexts": [],
      "cards": false,
      "cardsTwo": false
    },
    "timestamp": 1751749269282
  }
]
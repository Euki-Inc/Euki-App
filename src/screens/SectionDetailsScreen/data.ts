import { menstruationData } from "@/src/data/menstruation-data";

export const sectionDetailsData: Record<string, any> = {
    symptom_management: {
          headerTitle: 'menstruation',
          backTitle: 'symptom_management',
          mainImage: '@/src/assets/images/menstruacionIcon.png',
          description: 'symptom_management_content',
          items: menstruationData.sections[4].details?.subSections?.map(section => ({
            id: section.id,
            title: section.title,
            content: section.content,
            isExpandable: section.isExpandable
          })) || []
        },
        menstruation_related_disorders: {
              headerTitle: 'menstruation',
              backTitle: 'menstruation_related_disorders',
              mainImage: '@/src/assets/images/menstruacionIcon.png',
              description: 'menstruation_related_disorders_content',
              items: menstruationData.sections[5].details?.subSections?.map(section => ({
                id: section.id,
                title: section.title,
                content: section.content,
                isExpandable: section.isExpandable,
                titleKey: section.title,
                contentKey: section.content
              })) || []
            },
            menstruation_faqs: {
                headerTitle: 'menstruation',
                backTitle: 'menstruation_faqs',
                mainImage: '@/src/assets/images/menstruacionIcon.png',
                description: '',
                items: menstruationData.sections[6].details?.subSections?.map(section => ({
                  id: section.id,
                  title: section.title,
                  content: section.content,
                  isExpandable: section.isExpandable,
                  titleKey: section.title,
                  contentKey: section.content
                })) || []
            },
}
import { Text } from '@/src/components/CustomText';
import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
// import { NativeStackNavigationProp } from '@react-navigation/native-stack';
// import { AppRootShema } from '@/schemas/appRouterShemas';
import { HeaderWithBookmark } from '@/src/components/HeaderWithBookmark';
import { Icon } from '@/src/components/Icons';
import { IconPaths } from '@/src/constants/iconPaths';
import { menstruationData } from '@/src/data/menstruation-data';
import * as en from '@/src/lib/lang/en.json';
import * as es from '@/src/lib/lang/es.json';
import { router, useGlobalSearchParams, useLocalSearchParams } from 'expo-router';
import { I18n } from 'i18n-js';

const BACKGROUND_COLOR = '#f3f6f6';

interface BookmarkParams {
    headerTitle?: string;
    backTitle?: string;
    mainImage?: any;
    source?: string;
    description?: string;
    sections?: Array<{
        id: number;
        title: string;
        content?: any;
    }>;
    [key: string]: any;
}

interface BookmarkData {
    title: string;
    description: string;
    route: keyof any;
    params: BookmarkParams;
}

const serializeImage = (img: any) => {
    if (!img) return undefined;
    try {
        if (typeof img === 'string') {
            return img;
        }
        return JSON.stringify(img);
    } catch (e) {
        console.error('Error serializando imagen:', e);
        return undefined;
    }
};

const deserializeImage = (img: any) => {
    if (!img) return undefined;
    try {
        if (typeof img === 'string') {
            return JSON.parse(img);
        }
        return img;
    } catch (e) {
        console.error('Error deserializando imagen:', e);
        return img;
    }
};

const MenstruationPage: React.FC = () => {
    const routeParams = useGlobalSearchParams();
    const routeParamss = useLocalSearchParams();
    console.log('routeParams', routeParams, routeParamss);
    

    const i18n = new I18n({ en, es });

    const handleSectionPress = (sectionId: number) => {
        switch (sectionId) {
            case 1:
              // router.navigate
              router.push('/(tabs)/info/[categories]/menstruation/menstrual-cycle');
                // router.push('/info/[categories]/menstruation/menstrual-cycle');
                console.log('navigate to MenstrualCycle');
                // navigation.navigate('MenstrualCycle');
                break;
            case 2:
                console.log('navigate to MenstruationPeriods');
                // navigation.navigate('MenstruationPeriods');
                break;
            case 3:
                console.log('navigate to MenstruationSurvey');
                // navigation.navigate('MenstruationSurvey');
                break;
            case 4:
                console.log('navigate to MenstrualProducts');
                // navigation.navigate('MenstrualProducts');
                break;
            case 5:
                console.log('navigate to SectionDetail');
                // navigation.navigate('SectionDetail', {
                //   headerTitle: 'menstruation',
                //   backTitle: 'symptom_management',
                //   mainImage: '@/assets/images/menstruacionIcon.png',
                //   description: 'symptom_management_content',
                //   items: menstruationData.sections[4].details?.subSections?.map(section => ({
                //     id: section.id,
                //     title: section.title,
                //     content: section.content,
                //     isExpandable: section.isExpandable
                //   })) || []
                // });
                break;
            case 6:
                console.log('navigate to SectionDetail');
                // navigation.navigate('SectionDetail', {
                //   headerTitle: 'menstruation',
                //   backTitle: 'menstruation_related_disorders',
                //   mainImage: '@/assets/images/menstruacionIcon.png',
                //   description: 'menstruation_related_disorders_content',
                //   items: menstruationData.sections[5].details?.subSections?.map(section => ({
                //     id: section.id,
                //     title: section.title,
                //     content: section.content,
                //     isExpandable: section.isExpandable,
                //     titleKey: section.title,
                //     contentKey: section.content
                //   })) || []
                // });
                break;
            case 7:
                console.log('navigate to SectionDetail');
                // navigation.navigate('SectionDetail', {
                //   headerTitle: 'menstruation',
                //   backTitle: 'menstruation_faqs',
                //   mainImage: '@/assets/images/menstruacionIcon.png',
                //   description: '',
                //   items: menstruationData.sections[6].details?.subSections?.map(section => ({
                //     id: section.id,
                //     title: section.title,
                //     content: section.content,
                //     isExpandable: section.isExpandable,
                //     titleKey: section.title,
                //     contentKey: section.content
                //   })) || []
                // });
                break;
            case 8:
                console.log('navigate to ScreenInfo');
                // navigation.navigate('ScreenInfo', {
                //   headerTitle: 'resources',
                //   backTitle: 'menstruation',
                //   mainImage: '@/assets/images/menstruacionIcon.png',
                //   description: 'menstruation_resources_content',
                //   links: [
                //     {
                //     text: 'Planned Parenthood',
                //     url: 'https://www.plannedparenthood.org/'
                //     },
                //     {
                //     text: 'AMAZE',
                //     url: 'https://www.amaze.com/'
                //     }
                // ]
                // });
                break;
            default:
                console.log('navigate to ComingSoon');
            // navigation.navigate('ComingSoon');
        }
    };

    const getBookmarkData = (): BookmarkData => {
        const title = menstruationData.title;
        const description = menstruationData.introduction.text;

        return {
            title,
            description,
            route: 'Menstruation',
            params: {
                headerTitle: title,
                backTitle: 'nav_info',
                mainImage: serializeImage(menstruationData.introduction.image),
                description,
                sections: menstruationData.sections.map((section) => ({
                    id: section.id,
                    title: section.title,
                    content: section.content,
                    route:
                        section.id === 1
                            ? 'MenstrualCycle'
                            : section.id === 2
                              ? 'MenstruationPeriods'
                              : undefined,
                    titleKey: section.title,
                    contentKey: section.content,
                })),
            },
        };
    };

    return (
        <View style={styles.container}>
            <HeaderWithBookmark title="Back" bookmarkData={getBookmarkData()} />

            <ScrollView
                style={styles.scrollContainer}
                contentContainerStyle={styles.scrollContentContainer}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.contentContainer}>
                    <Text style={styles.title}>{i18n.t(menstruationData.title)}</Text>

                    <View style={styles.imageContainer}>
                        <Image
                            source={deserializeImage(menstruationData.introduction.image)}
                            style={styles.headerImage}
                        />
                    </View>
                    <Text style={styles.introText}>
                        {i18n.t(menstruationData.introduction.text)}
                    </Text>

                    <View style={styles.sectionsContainer}>
                        {menstruationData.sections.map((section, index) => (
                            <Pressable
                                key={section.id}
                                style={[
                                    styles.sectionButton,
                                    index === 0 && styles.firstSectionButton,
                                    index === menstruationData.sections.length - 1 &&
                                        styles.lastSectionButton,
                                ]}
                                onPress={() => handleSectionPress(section.id)}
                            >
                                <Text style={styles.sectionTitle} numberOfLines={3}>
                                    {i18n.t(section.title)}
                                </Text>
                                <Icon path={IconPaths.next} size={20} color="#4A3880" />
                            </Pressable>
                        ))}
                    </View>
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: BACKGROUND_COLOR,
    },

    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 2,
    },
    headerTitle: {
        fontSize: 17,
        fontFamily: 'System',
        color: '#000000',
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    bookmarkContainer: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollContainer: {
        flex: 1,
        backgroundColor: BACKGROUND_COLOR,
    },
    scrollContentContainer: {
        flexGrow: 1,
        paddingBottom: 80,
    },
    contentContainer: {
        backgroundColor: '#f3f6f6',
        padding: 16,
    },
    title: {
        fontSize: 20,
        fontFamily: 'SFProText-Regular',
        fontWeight: '400',
        lineHeight: 30,
        color: '#000000',
    },
    headerImage: {
        width: 166,
        height: 200,
        resizeMode: 'contain',
        marginTop: 20,
        marginBottom: 20,
    },
    introText: {
        fontSize: 16,
        fontFamily: 'SFProText-Regular',
        lineHeight: 24,
        fontWeight: '400',
        color: '#000',
        marginBottom: 16,
    },
    subheader: {
        fontSize: 16,
        fontFamily: 'SFProText-Regular',
        lineHeight: 24,
        fontWeight: '400',
        color: '#000',
        marginBottom: 24,
    },
    sectionsContainer: {
        backgroundColor: 'white',
        borderRadius: 8,
        overflow: 'hidden',
        marginHorizontal: -25,
        borderBottomWidth: 0.4,
        borderBottomColor: '#000000',
    },
    sectionButton: {
        height: 80,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 24,
        backgroundColor: 'white',
        borderBottomWidth: 0.4,
        borderBottomColor: '#000000',
    },
    firstSectionButton: {
        borderTopWidth: 0.4,
        borderTopColor: '#000000',
    },
    lastSectionButton: {
        borderBottomWidth: 0,
    },
    sectionTitle: {
        fontFamily: 'SFProText-Regular',
        fontWeight: '500',
        fontSize: 16,
        lineHeight: 24,
        color: '#45369d',
        flex: 1,
        marginRight: 16,
        textAlignVertical: 'center',
    },
    imageContainer: {
        alignItems: 'center',
    },
});

export default MenstruationPage;

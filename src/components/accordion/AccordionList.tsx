import { MenstruationKeys } from '@/src/data/menstruation-data';
import * as en from '@/src/lib/lang/en.json';
import * as es from '@/src/lib/lang/es.json';
import { getLocales } from 'expo-localization';
import { I18n } from 'i18n-js';
import React, { useEffect, useRef, useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, View } from 'react-native';
import ExpandableItem from './Accordion';
// import { AppRootShema } from '@/schemas/appRouterShemas';

interface ExpandableSection {
    id: number;
    title: MenstruationKeys;
    content: string | string[];
}

interface AccordionListProps {
    sections: ExpandableSection[];
    formatContent?: (text: string | string[]) => React.ReactNode;
    onItemLayout?: (event: any) => void;
    bookmarkData?: {
        title: string;
        description: string;
        route: keyof any;
        params?: Record<string, any>;
        fromBookmark?: boolean;
        expandedItemId?: string;
    };
    name?: string;
}

const AccordionList = ({
    sections,
    formatContent,
    onItemLayout,
    bookmarkData,
    name,
}: AccordionListProps) => {
    const [expandedIndex, setExpandedIndex] = useState<{ isExpanded: boolean; id: string }>({
        isExpanded: false,
        id: '',
    });
    const scrollRef = useRef<ScrollView>(null);
    const expandedRef = useRef<number | null>(null);
    const i18n = new I18n({ en, es });
    i18n.locale = getLocales()[0].languageCode || 'en';     
    const handleItemPress = (itemId: string) => {
        if (expandedIndex?.id === itemId) {
            setExpandedIndex({ isExpanded: false, id: '' });
            return;
        }

        setExpandedIndex({ isExpanded: true, id: itemId.toString() });
    };

    const handleItemLayout = (event: any) => {
        if (onItemLayout) {
            onItemLayout(event);
        } else {
            const { pageY } = event.nativeEvent.layout;
            const offsetY = Math.max(0, pageY - 120);

            requestAnimationFrame(() => {
                if (scrollRef.current) {
                    scrollRef.current.scrollTo({
                        y: offsetY,
                        animated: true,
                    });
                }
            });
        }
    };

    const defaultFormatContent = (text: string | string[]) => {
        if (Array.isArray(text)) {
            return text.join('\n\n');
        }
        return text;
    };

    const screenWidth = Dimensions.get('window').width;

    useEffect(() => {
        if (bookmarkData?.fromBookmark) {
            setExpandedIndex({ isExpanded: true, id: bookmarkData?.expandedItemId || '' });
        }
    }, [bookmarkData?.fromBookmark]);

    return (
        <View style={[styles.outerContainer, { width: screenWidth }]}>
            <ScrollView
                ref={scrollRef}
                contentContainerStyle={styles.scrollContainer}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.container}>
                    {sections.map((section, index) => (
                        <ExpandableItem
                            key={section.id}
                            title={i18n.t(section.title)}
                            content={i18n.t(section.content)}
                            isExpanded={
                                expandedIndex.isExpanded && expandedIndex?.id === index.toString()
                            }
                            onPress={() => handleItemPress(index.toString())}
                            formatContent={formatContent || defaultFormatContent}
                            onLayout={(event: any) => {
                                if (expandedIndex?.id === section.id.toString()) {
                                    handleItemLayout(event);
                                }
                            }}
                            bookmarkData={bookmarkData}
                            id={index.toString()}
                            isFirst={index === 0}
                            isLast={index === sections.length - 1}
                        />
                    ))}
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    outerContainer: {
        marginHorizontal: -16,
        alignSelf: 'center',
    },
    scrollContainer: {
        paddingBottom: 32,
    },
    container: {
        borderTopWidth: 0.4,
        borderBottomWidth: 0.4,
        borderTopColor: '#000000',
        borderBottomColor: '#000000',
        backgroundColor: '#fff',
    },
});

export default AccordionList;

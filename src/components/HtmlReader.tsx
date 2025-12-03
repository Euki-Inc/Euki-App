import { InfoPopup } from '@/src/components/InfoPopup';
import { findInfoTextForContext } from '@/src/constants/infoSymbols';
import { INTERNAL_LINKS } from '@/src/constants/internalLinks';
import { useNavigation } from '@react-navigation/native';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import HTMLView from 'react-native-htmlview';
//TODO:consider usingreact-native-render-html instead of react-native-htmlview

interface HtmlRenderProps {
    htmlText: string;
    style?: any;
}

export const HtmlRender: React.FC<HtmlRenderProps> = ({ htmlText, style }) => {
    const navigation = useNavigation();
    const [popupVisible, setPopupVisible] = useState(false);
    const [popupText, setPopupText] = useState('');

    const normalizeText = (text: string): string => {
        return text
            .toLowerCase()
            .trim()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^\w\s-]/g, '')
            .replace(/\s+/g, ' ');
    };

    const findLinkForText = (
        text: string,
        context?: string
    ): { path: string; params?: any } | null => {
        if (!text || typeof text !== 'string') {
            return null;
        }

        const normalizedText = normalizeText(text);
        const normalizedContext = context ? normalizeText(context) : '';

        const phraseLink = INTERNAL_LINKS.find((link: any) => {
            if (!link || !link.text || typeof link.text !== 'string') return false;

            if (link.isPhrase) {
                const linkNormalized = normalizeText(link.text);

                if (normalizedContext) {
                    const isContained = normalizedContext.includes(linkNormalized);
                    return isContained;
                }

                return linkNormalized.includes(normalizedText);
            }
            return false;
        });

        if (phraseLink) {
            return { path: phraseLink.path, params: phraseLink.params };
        }

        const wordLink = INTERNAL_LINKS.find((link: any) => {
            if (!link || !link.text || typeof link.text !== 'string') return false;
            return !link.isPhrase && normalizeText(link.text) === normalizedText;
        });

        if (wordLink) {
            return { path: wordLink.path, params: wordLink.params };
        }

        return null;
    };

    const handleInfoSymbol = (context: string) => {
        console.log('🔍 [HtmlReader] Searching for info for context:', context);

        const infoText = findInfoTextForContext(context);

        if (infoText) {
            console.log('✅ [HtmlReader] Info text found');
            setPopupText(infoText);
            setPopupVisible(true);
        } else {
            console.log('❌ [HtmlReader] No info text found for context');
            // Fallback: show generic message
            setPopupText('Additional information not available at this time.');
            setPopupVisible(true);
        }
    };

    const processHtmlWithBullets = (htmlText: string) => {
        if (!htmlText) return '';

        let processedText = htmlText;

        const beforeReplace = processedText;

        processedText = processedText.replace(
            /<u>\(510\)\s*674<\/u>\s*1414/g,
            '<u>(510) 674-1414</u>'
        );
        processedText = processedText.replace(
            /<u>\(510\)\s*674<\/u>1414/g,
            '<u>(510) 674-1414</u>'
        );
        processedText = processedText.replace(/\(510\)\s*674\s*1414/g, '<u>(510) 674-1414</u>');
        processedText = processedText.replace(/\(510\)\s*674.*?1414/g, '<u>(510) 674-1414</u>');
        processedText = processedText.replace(
            /1[\s\-]?800[\s\-]?772[\s\-]?9100/g,
            '<u>1-800-772-9100</u>'
        );
        processedText = processedText.replace(
            /<u>1[\s\-]?800[\s\-]?772<\/u>[\s\-]?9100/g,
            '<u>1-800-772-9100</u>'
        );
        processedText = processedText.replace(
            /1[\s\-](\d{3})[\s\-](\d{3})[\s\-](\d{4})/g,
            '<u>1-$1-$2-$3</u>'
        );
        processedText = processedText.replace(/ⓘ/g, '<span class="info-symbol">ⓘ</span>');
        processedText = processedText.replace(/\n\n/g, '\n<br><br>\n'); // Convertir \n\n en \n<br>\n

        const beforeMarkersReplace = processedText;
        processedText = processedText.replace(/\s-([^-\n\s]{1,30})-\s/g, (match, content) => {
            return ` <u>${content}</u> `;
        });

        if (beforeMarkersReplace !== processedText) {
        }

        const lines = processedText.split('\n');

        const processedLines = lines
            .map((line, index) => {
                const trimmedLine = line.trim();
                if (!trimmedLine) return null;

                if (trimmedLine.startsWith('-')) {
                    const content = trimmedLine.substring(1).trim();
                    return `<li>${content}</li>`;
                } else if (
                    trimmedLine &&
                    !trimmedLine.includes('<li>') &&
                    !trimmedLine.includes('<p>') &&
                    !trimmedLine.includes('<br>')
                ) {
                    return `<p>${trimmedLine}</p>`;
                }
                return trimmedLine;
            })
            .filter((line) => line !== null);

        return processedLines.join('');
    };

    const renderHtmlAsText = (
        node: any,
        index: number,
        siblings: any,
        parent: any,
        defaultRenderer: any
    ) => {
        if (node.name === 'p') {
            return (
                <Text style={styles.paragraphText} key={index}>
                    {defaultRenderer(node.children, parent)}
                </Text>
            );
        }
        if (node.name === 'b') {
            return (
                <Text style={[styles.paragraphText, { fontWeight: 'bold' }]} key={index}>
                    {defaultRenderer(node.children, parent)}
                </Text>
            );
        }
        if (node.name === 'u') {
            let textContent = '';
            if (node.children && node.children.length > 0) {
                textContent = node.children
                    .map((child: any) => {
                        if (typeof child === 'string') return child;
                        if (child.data) return child.data;
                        return '';
                    })
                    .join('');
            }

            // 🚨 DETECT NUMBERS FIRST
            if (/\d/.test(textContent)) {
                // If it seems incomplete, search for the rest in the context
                let fullNumber = textContent;
                if (textContent.length < 12) {
                    // Number too short, search for more

                    // Get all text from the paragraph
                    const extractAllText = (node: any): string => {
                        if (!node) return '';
                        if (typeof node === 'string') return node;
                        if (node.data) return node.data;
                        if (node.children && Array.isArray(node.children)) {
                            return node.children.map(extractAllText).join('');
                        }
                        return '';
                    };

                    let contextText = '';
                    if (parent) {
                        contextText = extractAllText(parent);
                    } else if (siblings) {
                        contextText = siblings.map(extractAllText).join(' ');
                    }

                    // Search for complete numbers in context
                    if (
                        contextText.includes('510') &&
                        contextText.includes('674') &&
                        contextText.includes('1414')
                    ) {
                        fullNumber = '(510) 674-1414';
                    } else if (contextText.includes('1-800') || contextText.includes('1 800')) {
                        // Search for pattern 1-800-XXX-XXXX
                        const match = contextText.match(/1[\s\-]?800[\s\-]?\d{3}[\s\-]?\d{4}/);
                        if (match) {
                            fullNumber = match[0].replace(/[\s]/g, '-').replace(/--+/g, '-');
                        }
                    }
                }

                return (
                    <Text
                        key={index}
                        style={[styles.paragraphText, styles.link]}
                        onPress={() => {
                            const cleanPhone = fullNumber.replace(/[^\d]/g, '');
                            const Linking = require('react-native').Linking;
                            Linking.openURL(`tel:${cleanPhone}`);
                        }}
                    >
                        {fullNumber}
                    </Text>
                );
            }

            // Get context from parent paragraph to match with phrases
            let contextText = '';

            // Recursive function to extract all text from a node
            const extractAllText = (node: any): string => {
                if (!node) return '';

                if (typeof node === 'string') return node;
                if (node.data) return node.data;

                if (node.children && Array.isArray(node.children)) {
                    return node.children.map(extractAllText).join('');
                }

                return '';
            };

            // Search for context in parent or its siblings
            if (parent) {
                contextText = extractAllText(parent);
            }

            // If there's no context from parent, search in siblings
            if (!contextText && siblings && Array.isArray(siblings)) {
                contextText = siblings.map(extractAllText).join(' ');
            }

            // Search for the corresponding route to the text with context
            const foundLink = findLinkForText(textContent, contextText);

            return (
                <Text
                    onPress={() => {
                        if (foundLink) {
                            try {
                                if (foundLink.params) {
                                    router.push('/(tabs)/info/[categories]/abortion/provider/browse?url=${foundLink.url}');

                                    // (navigation as any).navigate(foundLink.path, foundLink.params);
                                } else {
                                    router.push('/(tabs)/info/[categories]/abortion/provider/browse?url=${foundLink.url}');
                                    // (navigation as any).navigate(foundLink.path);
                                }
                            } catch (error) {
                                console.error('❌ Navigation error:', error);
                            }
                        } else {
                        }
                    }}
                    style={[styles.paragraphText, styles.link]}
                    key={index}
                >
                    {defaultRenderer(node.children, parent)}
                </Text>
            );
        }
        if (node.name === 'a') {
            const href = node.attribs.href;

            return (
                <Text
                    onPress={() => router.push(`/(tabs)/info/[categories]/abortion/provider/browse?url=${href}`)}
                    style={[styles.paragraphText, styles.link]}
                    key={index}
                >
                    {defaultRenderer(node.children, parent)}
                </Text>
            );
        }
        if (node.name === 'li') {
            return (
                <View key={index} style={styles.bulletItem}>
                    <Text style={styles.bullet}>•</Text>
                    <Text style={styles.bulletText}>{defaultRenderer(node.children, parent)}</Text>
                </View>
            );
        }
        if (node.name === 'ul') {
            return (
                <View key={index} style={styles.bulletContainer}>
                    {defaultRenderer(node.children, parent)}
                </View>
            );
        }
        if (node.name === 'br') {
            return <View key={index} style={{ height: 16 }} />;
        }
        // ✅ Handle information symbols
        if (node.name === 'span' && node.attribs && node.attribs.class === 'info-symbol') {
            // Get context from parent paragraph
            let contextText = '';

            // Improved recursive function to extract all text from a node
            const extractAllText = (node: any): string => {
                if (!node) return '';

                // If it's a direct string
                if (typeof node === 'string') return node;

                // If it has data property (text nodes)
                if (node.data && typeof node.data === 'string') return node.data;

                // If it has children, process them recursively
                if (node.children && Array.isArray(node.children)) {
                    return node.children.map(extractAllText).join('');
                }

                // If it's a node with type='text'
                if (node.type === 'text' && node.data) return node.data;

                return '';
            };

            // 🔍 Search for context at multiple levels
            console.log('🧪 [HtmlReader] Analyzing node:', {
                parentName: parent?.name,
                siblingsLength: siblings?.length,
                nodeInfo: node,
            });

            // Try to extract context from parent
            if (parent) {
                contextText = extractAllText(parent);
                console.log('👨‍👩‍👧‍👦 [HtmlReader] Context from parent:', contextText);
            }

            // If there's no context, try with siblings
            if (!contextText && siblings && Array.isArray(siblings)) {
                contextText = siblings.map(extractAllText).join(' ');
                console.log('👫 [HtmlReader] Context from siblings:', contextText);
            }

            // If still no context, use a broader context
            if (!contextText) {
                // Try to search in the root node of the entire structure
                console.log('🌐 [HtmlReader] No context found, searching more broadly...');
                contextText = 'telesalud'; // Temporary fallback for debugging
            }

            console.log('✅ [HtmlReader] Final context for ⓘ:', `"${contextText}"`);

            return (
                <Text
                    key={index}
                    style={[styles.paragraphText, styles.infoSymbol]}
                    onPress={() => {
                        console.log(
                            '👆 [HtmlReader] Símbolo ⓘ presionado, contexto:',
                            `"${contextText}"`
                        );
                        handleInfoSymbol(contextText);
                    }}
                >
                    ⓘ
                </Text>
            );
        }
    };

    return (
        <>
            <HTMLView
                style={[styles.container, style]}
                value={processHtmlWithBullets(htmlText)}
                renderNode={renderHtmlAsText}
            />
            <InfoPopup
                visible={popupVisible}
                infoText={popupText}
                onClose={() => setPopupVisible(false)}
            />
        </>
    );
};

const styles = StyleSheet.create({
    container: {
        marginHorizontal: 0,
    },
    bulletItem: {
        flexDirection: 'row',
        paddingLeft: 0,
        marginBottom: 8,
        marginLeft: 0,
        alignItems: 'flex-start',
    },
    bulletContainer: {
        marginVertical: 12,
    },
    bullet: {
        marginTop: Platform.OS === 'android' ? 4 : 8,
        fontSize: Platform.OS === 'android' ? 30 : 35,
        color: '#333333',
        marginRight: 8,
        lineHeight: 24,
    },
    bulletText: {
        fontFamily: 'SFProText-Regular',
        flex: 1,
        fontSize: 16,
        color: '#333333',
        lineHeight: 24,
    },
    paragraphContainer: {
        marginBottom: 4,
    },
    paragraphText: {
        fontFamily: 'SFProText-Regular',
        fontWeight: '400',
        fontSize: 16,
        lineHeight: 24,
        letterSpacing: 0,
        color: '#000000',
        flexWrap: 'wrap',
    },
    link: {
        fontFamily: 'SFProText-Regular',
        color: '#f18285',
        fontSize: 16,
        lineHeight: 24,
    },
    infoSymbol: {
        fontFamily: 'SFProText-Regular',
        fontWeight: 'bold',
        fontSize: 16,
        lineHeight: 24,
        letterSpacing: 0,
        color: '#f18285',
    },
});
